package store

import (
	"context"
	"os"
	"strings"
	"testing"
	"time"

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
