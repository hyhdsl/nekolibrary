package core

import (
	"context"
	"errors"
	"fmt"
	"os"
	"path/filepath"
	"strings"

	"github.com/hyhdsl/nekolibrary/internal/library"
)

// ErrCoverUnavailable 表示这本书没有可用封面。
var ErrCoverUnavailable = &CodedError{Code: CodeCoverMissing, Msg: "core: no cover available"}

const coversDir = "covers"

// applyOverride 返回叠加了用户覆盖的书。
func applyOverride(book Book, overrides map[string]string) Book {
	if len(overrides) == 0 {
		return book
	}
	for field, value := range overrides {
		switch field {
		case "title":
			book.Title = value
		case "author":
			book.Author = value
		case "language":
			book.Language = value
		case "identifier":
			book.Identifier = value
		case "description":
			book.Description = value
		}
	}
	return book
}

// SetBookOverride 写入用户对某字段的覆盖（管理员）。
func (s *Service) SetBookOverride(ctx context.Context, actor Actor, bookID int64, field, value string) (Book, error) {
	if err := requireAdmin(actor); err != nil {
		return Book{}, err
	}
	if err := s.store.SetBookOverride(ctx, bookID, field, value); err != nil {
		return Book{}, err
	}
	return s.GetEffectiveBook(ctx, bookID)
}

// ClearBookOverride 清除某字段的覆盖，回退到解析值（管理员）。
func (s *Service) ClearBookOverride(ctx context.Context, actor Actor, bookID int64, field string) (Book, error) {
	if err := requireAdmin(actor); err != nil {
		return Book{}, err
	}
	if _, err := s.store.DeleteBookOverride(ctx, bookID, field); err != nil {
		return Book{}, err
	}
	return s.GetEffectiveBook(ctx, bookID)
}

// GetEffectiveBook 返回叠加覆盖后的书。
func (s *Service) GetEffectiveBook(ctx context.Context, bookID int64) (Book, error) {
	book, err := s.store.GetBook(ctx, bookID)
	if err != nil {
		return Book{}, err
	}
	overrides, err := s.store.ListBookOverrides(ctx, bookID)
	if err != nil {
		return Book{}, err
	}
	return applyOverride(book, overrides), nil
}

// SetBookCover 用本地图片设置书封面（管理员）。
//
// 文件会被复制进数据目录 covers/<bookID>.<ext>，books.cover_path 记为相对数据目录的路径。
func (s *Service) SetBookCover(ctx context.Context, actor Actor, bookID int64, srcPath string) (string, error) {
	if err := requireAdmin(actor); err != nil {
		return "", err
	}
	if bookID <= 0 {
		return "", errors.New("core: cover requires a valid book id")
	}

	ext := strings.ToLower(filepath.Ext(srcPath))
	if !allowedCoverExt(ext) {
		return "", fmt.Errorf("core: unsupported cover extension %q", ext)
	}

	raw, err := os.ReadFile(srcPath)
	if err != nil {
		return "", fmt.Errorf("core: read cover source: %w", err)
	}
	return s.writeCover(ctx, bookID, raw, ext)
}

// SetBookCoverBytes 用原始图片字节设置封面（PDF 首页渲染、客户端上传等）。
func (s *Service) SetBookCoverBytes(ctx context.Context, bookID int64, raw []byte, ext string) (string, error) {
	if bookID <= 0 {
		return "", errors.New("core: cover requires a valid book id")
	}
	ext = strings.ToLower(ext)
	if !allowedCoverExt(ext) {
		return "", fmt.Errorf("core: unsupported cover extension %q", ext)
	}
	if len(raw) == 0 {
		return "", errors.New("core: empty cover data")
	}
	if len(raw) > 8<<20 {
		return "", errors.New("core: cover data too large")
	}
	return s.writeCover(ctx, bookID, raw, ext)
}

// ExtractBookCover 从 EPUB 内嵌封面导出到数据目录并设为封面（管理员）。
func (s *Service) ExtractBookCover(ctx context.Context, actor Actor, bookID int64) (string, error) {
	if err := requireAdmin(actor); err != nil {
		return "", err
	}

	detail, err := s.BookDetail(ctx, bookID)
	if err != nil {
		return "", err
	}

	for _, f := range detail.Files {
		if f.Format != library.FormatEPUB || f.CoverHref == "" {
			continue
		}
		raw, mime, err := library.ReadEPUBCover(
			filepath.Join(s.root, filepath.FromSlash(f.Path)), f.CoverHref)
		if err != nil {
			return "", err
		}
		return s.writeCover(ctx, bookID, raw, extByMime(mime))
	}
	return "", ErrCoverUnavailable
}

// ClearBookCover 删除用户设置的封面，并删除数据目录里的文件（管理员）。
func (s *Service) ClearBookCover(ctx context.Context, actor Actor, bookID int64) error {
	if err := requireAdmin(actor); err != nil {
		return err
	}

	book, err := s.store.GetBook(ctx, bookID)
	if err != nil {
		return err
	}
	if book.CoverPath != "" {
		_ = os.Remove(filepath.Join(s.dataDir, filepath.FromSlash(book.CoverPath)))
		book.CoverPath = ""
		if err := s.store.UpdateBook(ctx, book); err != nil {
			return err
		}
	}
	return nil
}

// CoverFile 返回封面文件的绝对路径与 MIME；没有封面时 ok=false。
func (s *Service) CoverFile(ctx context.Context, bookID int64) (string, string, bool) {
	book, err := s.store.GetBook(ctx, bookID)
	if err != nil || book.CoverPath == "" {
		return "", "", false
	}
	full := filepath.Join(s.dataDir, filepath.FromSlash(book.CoverPath))
	if _, statErr := os.Stat(full); statErr != nil {
		return "", "", false
	}
	return full, mimeByExt(book.CoverPath), true
}

func (s *Service) writeCover(ctx context.Context, bookID int64, raw []byte, ext string) (string, error) {
	dir := filepath.Join(s.dataDir, coversDir)
	if err := os.MkdirAll(dir, 0o755); err != nil {
		return "", fmt.Errorf("core: create covers dir: %w", err)
	}

	name := fmt.Sprintf("%d%s", bookID, ext)
	full := filepath.Join(dir, name)
	if err := os.WriteFile(full, raw, 0o644); err != nil {
		return "", fmt.Errorf("core: write cover: %w", err)
	}

	book, err := s.store.GetBook(ctx, bookID)
	if err != nil {
		return "", err
	}
	book.CoverPath = coversDir + "/" + name
	if err := s.store.UpdateBook(ctx, book); err != nil {
		return "", err
	}
	return book.CoverPath, nil
}

func allowedCoverExt(ext string) bool {
	switch ext {
	case ".jpg", ".jpeg", ".png", ".webp", ".gif":
		return true
	}
	return false
}

func extByMime(mime string) string {
	switch mime {
	case "image/png":
		return ".png"
	case "image/webp":
		return ".webp"
	case "image/gif":
		return ".gif"
	default:
		return ".jpg"
	}
}

func mimeByExt(name string) string {
	switch strings.ToLower(filepath.Ext(name)) {
	case ".png":
		return "image/png"
	case ".webp":
		return "image/webp"
	case ".gif":
		return "image/gif"
	case ".jpg", ".jpeg":
		return "image/jpeg"
	default:
		return "application/octet-stream"
	}
}
