package store

import (
	"context"
	"os"
	"strings"
	"testing"
	"time"

	"github.com/hyhdsl/nekolibrary/internal/auth"
	"github.com/hyhdsl/nekolibrary/internal/contenthash"
)

func mysqlDSN(t *testing.T) string {
	t.Helper()
	dsn := os.Getenv("NEKOLIBRARY_TEST_MYSQL_DSN")
	if dsn == "" {
		t.Skip("未设置 NEKOLIBRARY_TEST_MYSQL_DSN，跳过 MySQL 集成测试")
	}
	return dsn
}

// TestMySQLSettings 验证备用后端的设置项读写。
func TestMySQLSettings(t *testing.T) {
	ctx := context.Background()
	s, err := Open(ctx, Config{Driver: "mysql", DSN: mysqlDSN(t)})
	if err != nil {
		t.Fatalf("Open mysql: %v", err)
	}
	t.Cleanup(func() { _ = s.Close() })

	if _, err := s.Migrate(ctx); err != nil {
		t.Fatalf("Migrate: %v", err)
	}

	key := "integration.test." + time.Now().Format("20060102150405")
	defer func() { _, _ = s.DeleteSetting(context.Background(), key) }()

	if err := s.SetSetting(ctx, key, "v1"); err != nil {
		t.Fatalf("SetSetting: %v", err)
	}
	if err := s.SetSetting(ctx, key, "v2"); err != nil {
		t.Fatalf("覆盖 SetSetting: %v", err)
	}

	got, err := s.GetSetting(ctx, key)
	if err != nil {
		t.Fatalf("GetSetting: %v", err)
	}
	if got.Value != "v2" {
		t.Fatalf("GetSetting = %q，期望 v2", got.Value)
	}
}

// TestMySQLBooks 验证 BINARY(32) 唯一索引、自增主键与外键级联。
func TestMySQLBooks(t *testing.T) {
	ctx := context.Background()
	s, err := Open(ctx, Config{Driver: "mysql", DSN: mysqlDSN(t)})
	if err != nil {
		t.Fatalf("Open mysql: %v", err)
	}
	t.Cleanup(func() { _ = s.Close() })

	if _, err := s.Migrate(ctx); err != nil {
		t.Fatalf("Migrate: %v", err)
	}

	bookID, err := s.CreateBook(ctx, Book{Title: "mysql 集成测试 " + time.Now().Format("150405")})
	if err != nil {
		t.Fatalf("CreateBook: %v", err)
	}
	t.Cleanup(func() { _, _ = s.DeleteBook(context.Background(), bookID) })

	h, err := contenthash.SumReader(strings.NewReader("mysql-" + time.Now().Format("20060102150405.000")))
	if err != nil {
		t.Fatalf("SumReader: %v", err)
	}

	fileID, err := s.AddBookFile(ctx, BookFile{
		BookID:      bookID,
		ContentHash: h,
		Format:      "epub",
		SizeBytes:   42,
		Path:        "books/" + h.String() + ".epub",
	})
	if err != nil {
		t.Fatalf("AddBookFile: %v", err)
	}

	if _, err := s.AddBookFile(ctx, BookFile{
		BookID:      bookID,
		ContentHash: h,
		Format:      "epub",
		Path:        "dup.epub",
	}); err == nil {
		t.Fatal("MySQL 重复摘要应被唯一索引拦下")
	}

	got, err := s.FindBookFileByHash(ctx, h)
	if err != nil {
		t.Fatalf("FindBookFileByHash: %v", err)
	}
	if got.ID != fileID || got.ContentHash != h {
		t.Fatalf("按摘要查到的文件不匹配: %+v", got)
	}

	if _, err := s.DeleteBook(ctx, bookID); err != nil {
		t.Fatalf("DeleteBook: %v", err)
	}
	files, err := s.ListBookFiles(ctx, bookID)
	if err != nil {
		t.Fatalf("级联后 ListBookFiles: %v", err)
	}
	if len(files) != 0 {
		t.Fatalf("删书后仍剩 %d 个文件，外键级联未生效", len(files))
	}
}

// TestMySQLUsers 验证 BINARY(16) 主键、CHECK 约束、唯一用户名与级联删除。
func TestMySQLUsers(t *testing.T) {
	ctx := context.Background()
	s, err := Open(ctx, Config{Driver: "mysql", DSN: mysqlDSN(t)})
	if err != nil {
		t.Fatalf("Open mysql: %v", err)
	}
	t.Cleanup(func() { _ = s.Close() })

	if _, err := s.Migrate(ctx); err != nil {
		t.Fatalf("Migrate: %v", err)
	}

	suffix := time.Now().Format("150405")
	username := "mysql_" + suffix

	hashed, err := auth.HashPasswordWith("pw", auth.Params{
		Memory: 8 * 1024, Iterations: 1, Parallelism: 1, SaltLength: 16, KeyLength: 32,
	})
	if err != nil {
		t.Fatalf("HashPasswordWith: %v", err)
	}

	id, err := s.CreateUser(ctx, User{Username: username, Role: RoleAdmin, PasswordHash: hashed})
	if err != nil {
		t.Fatalf("CreateUser: %v", err)
	}
	t.Cleanup(func() { _, _ = s.DeleteUser(context.Background(), id) })

	if _, err := s.CreateUser(ctx, User{Username: username, PasswordHash: hashed}); err == nil {
		t.Fatal("MySQL 重复用户名应被唯一索引拦下")
	}

	tokenHash := auth.HashToken("token-" + suffix)
	sess, err := s.CreateSession(ctx, id, tokenHash, "mysql-test", time.Hour)
	if err != nil {
		t.Fatalf("CreateSession: %v", err)
	}

	got, err := s.GetSessionByTokenHash(ctx, tokenHash)
	if err != nil {
		t.Fatalf("GetSessionByTokenHash: %v", err)
	}
	if got.ID != sess.ID || got.UserID != id {
		t.Fatalf("会话内容不一致: %+v", got)
	}

	if err := s.SetUserSetting(ctx, id, "reader.theme", "dark"); err != nil {
		t.Fatalf("SetUserSetting: %v", err)
	}
	setting, err := s.GetUserSetting(ctx, id, "reader.theme")
	if err != nil {
		t.Fatalf("GetUserSetting: %v", err)
	}
	if setting.Value != "dark" {
		t.Fatalf("个人设置 = %q，期望 dark", setting.Value)
	}

	if _, err := s.DeleteUser(ctx, id); err != nil {
		t.Fatalf("DeleteUser: %v", err)
	}
	if _, err := s.GetSessionByTokenHash(ctx, tokenHash); err == nil {
		t.Fatal("删用户后会话应被级联删除")
	}
	if _, err := s.GetUserSetting(ctx, id, "reader.theme"); err == nil {
		t.Fatal("删用户后个人设置应被级联删除")
	}
}

// TestMySQLProgress 验证章节整体替换、进度覆盖写与 (user, book) 复合主键。
func TestMySQLProgress(t *testing.T) {
	ctx := context.Background()
	s, err := Open(ctx, Config{Driver: "mysql", DSN: mysqlDSN(t)})
	if err != nil {
		t.Fatalf("Open mysql: %v", err)
	}
	t.Cleanup(func() { _ = s.Close() })

	if _, err := s.Migrate(ctx); err != nil {
		t.Fatalf("Migrate: %v", err)
	}

	suffix := time.Now().Format("150405")
	userID, err := s.CreateUser(ctx, User{Username: "mprogress_" + suffix, PasswordHash: "x"})
	if err != nil {
		t.Fatalf("CreateUser: %v", err)
	}
	t.Cleanup(func() { _, _ = s.DeleteUser(context.Background(), userID) })

	bookID, err := s.CreateBook(ctx, Book{Title: "mysql 进度 " + suffix})
	if err != nil {
		t.Fatalf("CreateBook: %v", err)
	}
	t.Cleanup(func() { _, _ = s.DeleteBook(context.Background(), bookID) })

	if _, err := s.ReplaceChapters(ctx, bookID, []Chapter{
		{Ordinal: 0, Title: "第一章", Href: "1.xhtml"},
		{Ordinal: 1, Title: "第二章", Href: "2.xhtml"},
	}); err != nil {
		t.Fatalf("ReplaceChapters: %v", err)
	}

	chapters, err := s.ListChapters(ctx, bookID)
	if err != nil {
		t.Fatalf("ListChapters: %v", err)
	}
	if len(chapters) != 2 {
		t.Fatalf("章节数 = %d，期望 2", len(chapters))
	}

	chapterID := chapters[1].ID
	if err := s.SetProgress(ctx, Progress{
		UserID: userID, BookID: bookID, ChapterID: &chapterID,
		CharOffset: 256, PercentPermille: 618,
	}); err != nil {
		t.Fatalf("SetProgress: %v", err)
	}

	if err := s.SetProgress(ctx, Progress{
		UserID: userID, BookID: bookID, ChapterID: &chapterID,
		CharOffset: 300, PercentPermille: 640,
	}); err != nil {
		t.Fatalf("覆盖 SetProgress: %v", err)
	}

	got, err := s.GetProgress(ctx, userID, bookID)
	if err != nil {
		t.Fatalf("GetProgress: %v", err)
	}
	if got.CharOffset != 300 || got.PercentPermille != 640 {
		t.Fatalf("覆盖写未生效: %+v", got)
	}

	// (user, book) 复合主键：只应有一行
	var count int
	if err := s.DB().QueryRowContext(ctx,
		"SELECT COUNT(*) FROM reading_progress WHERE user_id = ? AND book_id = ?",
		userID.Bytes(), bookID).Scan(&count); err != nil {
		t.Fatalf("统计进度行数: %v", err)
	}
	if count != 1 {
		t.Fatalf("进度行数 = %d，期望 1", count)
	}
}
