package core

import (
	"archive/zip"
	"context"
	"errors"
	"os"
	"path/filepath"
	"strings"
	"testing"
	"time"

	"github.com/hyhdsl/nekolibrary/internal/auth"
	"github.com/hyhdsl/nekolibrary/internal/contenthash"
	"github.com/hyhdsl/nekolibrary/internal/library"
	"github.com/hyhdsl/nekolibrary/internal/store"
)

func testAdmin() Actor { return Actor{Username: "test-admin", Role: RoleAdmin} }

func newTestService(t *testing.T) (*Service, string) {
	t.Helper()

	st, err := store.Open(context.Background(), store.Config{
		Driver: "sqlite",
		Path:   filepath.Join(t.TempDir(), "core.db"),
	})
	if err != nil {
		t.Fatalf("打开 store: %v", err)
	}
	t.Cleanup(func() { _ = st.Close() })

	if _, err := st.Migrate(context.Background()); err != nil {
		t.Fatalf("迁移: %v", err)
	}

	root := t.TempDir()
	dataDir := filepath.Join(t.TempDir(), "data")
	return New(st, Options{LibraryRoot: root, DataDir: dataDir}), root
}

func writeTXTBook(t *testing.T, root, name, body string) {
	t.Helper()
	if err := os.WriteFile(filepath.Join(root, name), []byte(body), 0o644); err != nil {
		t.Fatalf("写入 TXT: %v", err)
	}
}

func writeEPUBBook(t *testing.T, root, name string) {
	t.Helper()

	container := `<?xml version="1.0"?>
<container version="1.0" xmlns="urn:oasis:names:tc:opendocument:xmlns:container">
  <rootfiles><rootfile full-path="OEBPS/content.opf" media-type="application/oebps-package+xml"/></rootfiles>
</container>
`

	opf := `<?xml version="1.0" encoding="utf-8"?>
<package xmlns="http://www.idpf.org/2007/opf" version="3.0">
  <metadata xmlns:dc="http://purl.org/dc/elements/1.1/">
    <dc:title>EPUB 测试书</dc:title>
    <dc:creator>作者甲</dc:creator>
  </metadata>
  <manifest>
    <item id="c1" href="c1.xhtml" media-type="application/xhtml+xml"/>
  </manifest>
  <spine><itemref idref="c1"/></spine>
</package>
`

	chapter := `<?xml version="1.0" encoding="utf-8"?>
<html xmlns="http://www.w3.org/1999/xhtml"><body><p>你好，EPUB。</p></body></html>
`

	f, err := os.Create(filepath.Join(root, name))
	if err != nil {
		t.Fatalf("创建 EPUB: %v", err)
	}
	defer func() { _ = f.Close() }()

	zw := zip.NewWriter(f)
	for entry, body := range map[string]string{
		"META-INF/container.xml": container,
		"OEBPS/content.opf":      opf,
		"OEBPS/c1.xhtml":         chapter,
	} {
		w, err := zw.Create(entry)
		if err != nil {
			t.Fatalf("写入 %s: %v", entry, err)
		}
		if _, err := w.Write([]byte(body)); err != nil {
			t.Fatalf("写入 %s 内容: %v", entry, err)
		}
	}
	if err := zw.Close(); err != nil {
		t.Fatalf("关闭 zip: %v", err)
	}
}

func findBookByTitle(t *testing.T, svc *Service, title string) store.Book {
	t.Helper()

	books, err := svc.Store().ListBooks(context.Background(), 50, 0)
	if err != nil {
		t.Fatalf("ListBooks: %v", err)
	}
	for _, b := range books {
		if b.Title == title {
			return b
		}
	}
	t.Fatalf("找不到书 %q（现有 %d 本）", title, len(books))
	return store.Book{}
}

func TestScanAndChapterContent(t *testing.T) {
	ctx := context.Background()
	svc, root := newTestService(t)

	writeTXTBook(t, root, "山与海.txt", "第一章 海\n海的正文。\n第二章 山\n山的正文。\n")
	writeEPUBBook(t, root, "epub.epub")

	report, err := svc.Scan(ctx, testAdmin(), "", false)
	if err != nil {
		t.Fatalf("Scan: %v", err)
	}
	if report.Imported != 2 {
		t.Fatalf("导入数 = %d，期望 2（%v）", report.Imported, report.Errors)
	}

	txtBook := findBookByTitle(t, svc, "山与海")
	detail, err := svc.BookDetail(ctx, txtBook.ID)
	if err != nil {
		t.Fatalf("BookDetail: %v", err)
	}
	if len(detail.Chapters) != 2 {
		t.Fatalf("TXT 章节数 = %d，期望 2", len(detail.Chapters))
	}

	content, err := svc.ChapterContent(ctx, txtBook.ID, detail.Chapters[0].ID)
	if err != nil {
		t.Fatalf("ChapterContent txt: %v", err)
	}
	if content.MIME != "text/plain; charset=utf-8" {
		t.Fatalf("TXT MIME = %q", content.MIME)
	}
	if !strings.Contains(content.Text, "海的正文") {
		t.Fatalf("TXT 首章正文 = %q", content.Text)
	}
	if strings.Contains(content.Text, "山的正文") {
		t.Fatalf("TXT 首章不应包含第二章内容: %q", content.Text)
	}

	epubBook := findBookByTitle(t, svc, "EPUB 测试书")
	epubDetail, err := svc.BookDetail(ctx, epubBook.ID)
	if err != nil {
		t.Fatalf("BookDetail epub: %v", err)
	}
	epubContent, err := svc.ChapterContent(ctx, epubBook.ID, epubDetail.Chapters[0].ID)
	if err != nil {
		t.Fatalf("ChapterContent epub: %v", err)
	}
	if epubContent.MIME != "application/xhtml+xml" {
		t.Fatalf("EPUB MIME = %q", epubContent.MIME)
	}
	if !strings.Contains(epubContent.Text, "你好，EPUB") {
		t.Fatalf("EPUB 正文 = %q", epubContent.Text)
	}
	if len(epubContent.Raw) == 0 {
		t.Fatal("EPUB 原始片段不应为空")
	}
}

func TestChapterContentErrors(t *testing.T) {
	ctx := context.Background()
	svc, root := newTestService(t)

	writeTXTBook(t, root, "a.txt", "第一章 A\n正文。\n")
	if _, err := svc.Scan(ctx, testAdmin(), "", false); err != nil {
		t.Fatalf("Scan: %v", err)
	}
	book := findBookByTitle(t, svc, "a")

	if _, err := svc.ChapterContent(ctx, book.ID, 99999); !errors.Is(err, store.ErrChapterNotFound) {
		t.Fatalf("不存在的章节错误 = %v，期望 ErrChapterNotFound", err)
	}

	// 只有 PDF 文件的书应报 ErrNoReadableFile
	pdfBookID, err := svc.Store().CreateBook(ctx, store.Book{Title: "PDF 书"})
	if err != nil {
		t.Fatalf("CreateBook: %v", err)
	}
	sum, err := contenthash.SumReader(strings.NewReader("fake-pdf"))
	if err != nil {
		t.Fatalf("SumReader: %v", err)
	}
	if _, err := svc.Store().AddBookFile(ctx, store.BookFile{
		BookID: pdfBookID, ContentHash: sum, Format: library.FormatPDF,
		SizeBytes: 8, Path: "pdf.pdf",
	}); err != nil {
		t.Fatalf("AddBookFile: %v", err)
	}
	if _, err := svc.Store().ReplaceChapters(ctx, pdfBookID, []store.Chapter{{Ordinal: 0, Title: "全文"}}); err != nil {
		t.Fatalf("ReplaceChapters: %v", err)
	}
	chapters, err := svc.Store().ListChapters(ctx, pdfBookID)
	if err != nil {
		t.Fatalf("ListChapters: %v", err)
	}
	if _, err := svc.ChapterContent(ctx, pdfBookID, chapters[0].ID); !errors.Is(err, ErrNoReadableFile) {
		t.Fatalf("PDF 正文错误 = %v，期望 ErrNoReadableFile", err)
	}
}

func newTestUser(t *testing.T, svc *Service, username, password string) store.User {
	t.Helper()

	hashed, err := auth.HashPasswordWith(password, auth.Params{
		Memory: 8 * 1024, Iterations: 1, Parallelism: 1, SaltLength: 16, KeyLength: 32,
	})
	if err != nil {
		t.Fatalf("HashPasswordWith: %v", err)
	}
	id, err := svc.Store().CreateUser(context.Background(), store.User{
		Username: username, PasswordHash: hashed, Role: store.RoleUser,
	})
	if err != nil {
		t.Fatalf("CreateUser: %v", err)
	}
	user, err := svc.Store().GetUserByID(context.Background(), id)
	if err != nil {
		t.Fatalf("GetUserByID: %v", err)
	}
	return user
}

func TestProgressAndContinueReading(t *testing.T) {
	ctx := context.Background()
	svc, root := newTestService(t)

	writeTXTBook(t, root, "进度书.txt", "第一章 P\n正文。\n")
	if _, err := svc.Scan(ctx, testAdmin(), "", false); err != nil {
		t.Fatalf("Scan: %v", err)
	}
	book := findBookByTitle(t, svc, "进度书")
	detail, err := svc.BookDetail(ctx, book.ID)
	if err != nil {
		t.Fatalf("BookDetail: %v", err)
	}

	user := newTestUser(t, svc, "reader", "pw")

	chapterID := detail.Chapters[0].ID
	if err := svc.SetProgress(ctx, store.Progress{
		UserID: user.ID, BookID: book.ID, ChapterID: &chapterID,
		CharOffset: 10, PercentPermille: 500,
	}); err != nil {
		t.Fatalf("SetProgress: %v", err)
	}

	got, err := svc.GetProgress(ctx, user.ID, book.ID)
	if err != nil {
		t.Fatalf("GetProgress: %v", err)
	}
	if got.PercentPermille != 500 {
		t.Fatalf("进度 = %+v", got)
	}

	items, err := svc.ContinueReading(ctx, user.ID, 5)
	if err != nil {
		t.Fatalf("ContinueReading: %v", err)
	}
	if len(items) != 1 || items[0].Book.ID != book.ID {
		t.Fatalf("继续阅读 = %+v", items)
	}
}

func TestLoginFlow(t *testing.T) {
	ctx := context.Background()
	svc, _ := newTestService(t)
	user := newTestUser(t, svc, "alice", "s3cret")

	res, err := svc.Login(ctx, "alice", "s3cret", "test-agent", time.Hour)
	if err != nil {
		t.Fatalf("Login: %v", err)
	}
	if res.Token == "" || res.Session.ID.IsZero() {
		t.Fatalf("登录结果不完整: %+v", res)
	}

	authed, err := svc.Authenticate(ctx, res.Token)
	if err != nil {
		t.Fatalf("Authenticate: %v", err)
	}
	if authed.ID != user.ID {
		t.Fatalf("认证返回的用户 = %s，期望 %s", authed.ID, user.ID)
	}

	if _, err := svc.Login(ctx, "alice", "wrong", "test-agent", time.Hour); !errors.Is(err, ErrBadCredentials) {
		t.Fatalf("错误密码 = %v，期望 ErrBadCredentials", err)
	}
	if _, err := svc.Login(ctx, "nobody", "x", "test-agent", time.Hour); !errors.Is(err, ErrBadCredentials) {
		t.Fatalf("不存在用户 = %v，期望 ErrBadCredentials", err)
	}

	if err := svc.Logout(ctx, res.Token); err != nil {
		t.Fatalf("Logout: %v", err)
	}
	if _, err := svc.Authenticate(ctx, res.Token); !errors.Is(err, ErrSessionInvalid) {
		t.Fatalf("登出后认证 = %v，期望 ErrSessionInvalid", err)
	}
}

func TestLoginDisabledUser(t *testing.T) {
	ctx := context.Background()
	svc, _ := newTestService(t)
	user := newTestUser(t, svc, "bob", "pw")

	if err := svc.Store().SetUserActive(ctx, user.ID, false); err != nil {
		t.Fatalf("SetUserActive: %v", err)
	}

	if _, err := svc.Login(ctx, "bob", "pw", "test", time.Hour); !errors.Is(err, ErrUserDisabled) {
		t.Fatalf("停用用户登录 = %v，期望 ErrUserDisabled", err)
	}
}

func TestAuthenticateExpiredSession(t *testing.T) {
	ctx := context.Background()
	svc, _ := newTestService(t)
	user := newTestUser(t, svc, "carol", "pw")

	res, err := svc.Login(ctx, "carol", "pw", "test", time.Hour)
	if err != nil {
		t.Fatalf("Login: %v", err)
	}

	// 直接把会话改成已过期
	if _, err := svc.Store().DB().ExecContext(ctx,
		"UPDATE sessions SET expires_at = ? WHERE user_id = ?",
		time.Now().Add(-time.Hour).Unix(), user.ID.Bytes()); err != nil {
		t.Fatalf("修改会话过期时间: %v", err)
	}

	if _, err := svc.Authenticate(ctx, res.Token); !errors.Is(err, ErrSessionInvalid) {
		t.Fatalf("过期会话认证 = %v，期望 ErrSessionInvalid", err)
	}
}
