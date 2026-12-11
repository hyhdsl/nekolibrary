// Package core 是 CLI 与 Web 面板共用的用例层。
//
// 它负责编排 store（数据）与 library（解析），让上层只关心「做什么」。
package core

import (
	"context"
	"errors"
	"fmt"
	"path/filepath"
	"strings"
	"time"

	"github.com/hyhdsl/nekolibrary/internal/auth"
	"github.com/hyhdsl/nekolibrary/internal/library"
	"github.com/hyhdsl/nekolibrary/internal/store"
	"github.com/hyhdsl/nekolibrary/internal/uuidv7"
)

// 用例层的错误：只携带 code，文案由表现层（CLI/Web）按语言决定。
var (
	// ErrBadCredentials 表示用户名或密码不对。
	ErrBadCredentials = &CodedError{Code: CodeBadCredentials, Msg: "core: bad credentials"}
	// ErrUserDisabled 表示账号被停用。
	ErrUserDisabled = &CodedError{Code: CodeUserDisabled, Msg: "core: user disabled"}
	// ErrSessionInvalid 表示令牌无效或已过期。
	ErrSessionInvalid = &CodedError{Code: CodeSessionInvalid, Msg: "core: session invalid"}
	// ErrNoReadableFile 表示这本书没有可读正文的文件。
	ErrNoReadableFile = &CodedError{Code: CodeNoReadableFile, Msg: "core: no readable file"}
)

// Options 是构造 Service 所需的外部参数。
type Options struct {
	// LibraryRoot 是用户提供的书库根目录。
	LibraryRoot string
	// DataDir 存应用数据（封面等派生文件）。
	DataDir string
}

// Service 聚合阅读与账号用例。
type Service struct {
	store   *store.Store
	root    string
	dataDir string
}

// New 创建用例层。
func New(st *store.Store, opts Options) *Service {
	dataDir := opts.DataDir
	if strings.TrimSpace(dataDir) == "" {
		dataDir = "var"
	}
	return &Service{store: st, root: opts.LibraryRoot, dataDir: dataDir}
}

// Store 暴露底层仓储，便于 CLI 做管理类操作。
func (s *Service) Store() *store.Store { return s.store }

// LibraryRoot 返回当前书库根目录。
func (s *Service) LibraryRoot() string { return s.root }

// Scan 索引书库；未指定根目录时使用 Service 配置的根目录。
func (s *Service) Scan(ctx context.Context, actor Actor, root string, dryRun bool) (ScanReport, error) {
	if err := requireAdmin(actor); err != nil {
		return ScanReport{}, err
	}
	if root == "" {
		root = s.root
	}
	if strings.TrimSpace(root) == "" {
		return ScanReport{}, codeError(CodeNoLibraryRoot, "core: library root is not configured")
	}
	return scanLibrary(ctx, s.store, ScanOptions{Root: root, DryRun: dryRun})
}

// BookDetail 是书目详情：书 + 文件 + 章节 + 用户覆盖值。
type BookDetail struct {
	Book      store.Book
	Files     []store.BookFile
	Chapters  []store.Chapter
	Overrides map[string]string
}

// BookDetail 读取一本书的完整结构。
func (s *Service) BookDetail(ctx context.Context, bookID int64) (BookDetail, error) {
	book, err := s.store.GetBook(ctx, bookID)
	if err != nil {
		return BookDetail{}, err
	}
	files, err := s.store.ListBookFiles(ctx, bookID)
	if err != nil {
		return BookDetail{}, err
	}
	chapters, err := s.store.ListChapters(ctx, bookID)
	if err != nil {
		return BookDetail{}, err
	}
	overrides, err := s.store.ListBookOverrides(ctx, bookID)
	if err != nil {
		return BookDetail{}, err
	}

	return BookDetail{
		Book:      applyOverride(book, overrides),
		Files:     files,
		Chapters:  chapters,
		Overrides: overrides,
	}, nil
}

// ChapterContent 读取一章正文。
//
// 优先选择非 PDF 的文件（EPUB/TXT 才有正文）；TXT 用下一章的偏移确定本章范围。
func (s *Service) ChapterContent(ctx context.Context, bookID, chapterID int64) (library.Content, error) {
	detail, err := s.BookDetail(ctx, bookID)
	if err != nil {
		return library.Content{}, err
	}

	var (
		chapter *store.Chapter
		next    *store.Chapter
	)
	for i := range detail.Chapters {
		if detail.Chapters[i].ID == chapterID {
			chapter = &detail.Chapters[i]
			if i+1 < len(detail.Chapters) {
				next = &detail.Chapters[i+1]
			}
			break
		}
	}
	if chapter == nil {
		return library.Content{}, fmt.Errorf("%w: %d", store.ErrChapterNotFound, chapterID)
	}

	file, ok := pickReadableFile(detail.Files)
	if !ok {
		return library.Content{}, ErrNoReadableFile
	}

	nextHref := ""
	if next != nil {
		nextHref = next.Href
	}

	fullPath := filepath.Join(s.root, filepath.FromSlash(file.Path))
	return library.ReadChapter(fullPath, file.Format, chapter.Href, nextHref)
}

// pickReadableFile 选出能提供正文的文件：EPUB 优先，其次 TXT。
func pickReadableFile(files []store.BookFile) (store.BookFile, bool) {
	for _, want := range []string{library.FormatEPUB, library.FormatTXT} {
		for _, f := range files {
			if f.Format == want {
				return f, true
			}
		}
	}
	return store.BookFile{}, false
}

// SetProgress 记录阅读进度。
func (s *Service) SetProgress(ctx context.Context, p store.Progress) error {
	return s.store.SetProgress(ctx, p)
}

// GetProgress 读取某用户在某本书上的进度。
func (s *Service) GetProgress(ctx context.Context, userID uuidv7.UUID, bookID int64) (store.Progress, error) {
	return s.store.GetProgress(ctx, userID, bookID)
}

// ContinueReading 返回某用户最近阅读的书与进度，按时间倒序。
type ContinueItem struct {
	Book     store.Book
	Progress store.Progress
}

// ContinueReading 组装「继续阅读」列表。
func (s *Service) ContinueReading(ctx context.Context, userID uuidv7.UUID, limit int) ([]ContinueItem, error) {
	items, err := s.store.ListProgressByUser(ctx, userID)
	if err != nil {
		return nil, err
	}
	if limit > 0 && len(items) > limit {
		items = items[:limit]
	}

	out := make([]ContinueItem, 0, len(items))
	for _, p := range items {
		book, err := s.store.GetBook(ctx, p.BookID)
		if err != nil {
			// 书被删掉的进度行不应让整个列表失败
			continue
		}
		out = append(out, ContinueItem{Book: book, Progress: p})
	}
	return out, nil
}

// LoginResult 是登录成功后的结果；Token 明文只返回一次。
type LoginResult struct {
	User    store.User
	Session store.Session
	Token   string
}

// Login 校验密码并创建会话。
func (s *Service) Login(ctx context.Context, username, password, userAgent string, ttl time.Duration) (LoginResult, error) {
	user, err := s.store.GetUserByUsername(ctx, username)
	if err != nil {
		if errors.Is(err, store.ErrUserNotFound) {
			return LoginResult{}, ErrBadCredentials
		}
		return LoginResult{}, err
	}

	ok, err := auth.VerifyPassword(user.PasswordHash, password)
	if err != nil {
		return LoginResult{}, fmt.Errorf("core: verify password: %w", err)
	}
	if !ok {
		return LoginResult{}, ErrBadCredentials
	}
	if !user.IsActive {
		return LoginResult{}, ErrUserDisabled
	}

	token, tokenHash, err := auth.NewSessionToken()
	if err != nil {
		return LoginResult{}, err
	}

	session, err := s.store.CreateSession(ctx, user.ID, tokenHash, userAgent, ttl)
	if err != nil {
		return LoginResult{}, err
	}
	if err := s.store.TouchLastLogin(ctx, user.ID); err != nil {
		return LoginResult{}, err
	}

	return LoginResult{User: user, Session: session, Token: token}, nil
}

// Authenticate 用令牌换回用户；过期会话视为无效。
func (s *Service) Authenticate(ctx context.Context, token string) (store.User, error) {
	if strings.TrimSpace(token) == "" {
		return store.User{}, ErrSessionInvalid
	}

	session, err := s.store.GetSessionByTokenHash(ctx, auth.HashToken(token))
	if err != nil {
		if errors.Is(err, store.ErrSessionNotFound) {
			return store.User{}, ErrSessionInvalid
		}
		return store.User{}, err
	}

	if session.IsExpired(time.Now()) {
		_, _ = s.store.DeleteSession(ctx, session.ID)
		return store.User{}, ErrSessionInvalid
	}

	user, err := s.store.GetUserByID(ctx, session.UserID)
	if err != nil {
		if errors.Is(err, store.ErrUserNotFound) {
			return store.User{}, ErrSessionInvalid
		}
		return store.User{}, err
	}
	if !user.IsActive {
		return store.User{}, ErrUserDisabled
	}
	return user, nil
}

// Logout 注销当前令牌对应的会话。
func (s *Service) Logout(ctx context.Context, token string) error {
	if strings.TrimSpace(token) == "" {
		return ErrSessionInvalid
	}
	session, err := s.store.GetSessionByTokenHash(ctx, auth.HashToken(token))
	if err != nil {
		if errors.Is(err, store.ErrSessionNotFound) {
			return ErrSessionInvalid
		}
		return err
	}
	_, err = s.store.DeleteSession(ctx, session.ID)
	return err
}
