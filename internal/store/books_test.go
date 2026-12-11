package store

import (
	"context"
	"errors"
	"path/filepath"
	"strings"
	"testing"

	"github.com/hyhdsl/nekolibrary/internal/contenthash"
)

func openMigratedStore(t *testing.T) *Store {
	t.Helper()

	s, err := Open(context.Background(), Config{
		Driver: "sqlite",
		Path:   filepath.Join(t.TempDir(), "nekolibrary.db"),
	})
	if err != nil {
		t.Fatalf("Open sqlite: %v", err)
	}
	t.Cleanup(func() { _ = s.Close() })

	if _, err := s.Migrate(context.Background()); err != nil {
		t.Fatalf("Migrate: %v", err)
	}
	return s
}

func mustHash(t *testing.T, content string) contenthash.Hash {
	t.Helper()
	h, err := contenthash.SumReader(strings.NewReader(content))
	if err != nil {
		t.Fatalf("SumReader: %v", err)
	}
	return h
}

func TestBooksCRUD(t *testing.T) {
	ctx := context.Background()
	s := openMigratedStore(t)

	id, err := s.CreateBook(ctx, Book{
		Title:      "夜の図書館",
		Author:     "大食懒",
		Language:   "ja",
		Identifier: "isbn:9780000000001",
	})
	if err != nil {
		t.Fatalf("CreateBook: %v", err)
	}
	if id <= 0 {
		t.Fatalf("CreateBook 返回 id = %d", id)
	}

	got, err := s.GetBook(ctx, id)
	if err != nil {
		t.Fatalf("GetBook: %v", err)
	}
	if got.Title != "夜の図書館" || got.Author != "大食懒" {
		t.Fatalf("GetBook = %+v", got)
	}

	books, err := s.ListBooks(ctx, 10, 0)
	if err != nil {
		t.Fatalf("ListBooks: %v", err)
	}
	if len(books) != 1 {
		t.Fatalf("ListBooks 数量 = %d，期望 1", len(books))
	}

	got.Title = "夜之图书馆"
	got.Description = "改过的简介"
	if err := s.UpdateBook(ctx, got); err != nil {
		t.Fatalf("UpdateBook: %v", err)
	}
	updated, err := s.GetBook(ctx, id)
	if err != nil {
		t.Fatalf("UpdateBook 后 GetBook: %v", err)
	}
	if updated.Title != "夜之图书馆" || updated.Description != "改过的简介" {
		t.Fatalf("UpdateBook 未生效: %+v", updated)
	}

	ok, err := s.DeleteBook(ctx, id)
	if err != nil {
		t.Fatalf("DeleteBook: %v", err)
	}
	if !ok {
		t.Fatal("DeleteBook 应返回 true")
	}
	if _, err := s.GetBook(ctx, id); !errors.Is(err, ErrBookNotFound) {
		t.Fatalf("删除后 GetBook 错误 = %v，期望 ErrBookNotFound", err)
	}
}

func TestBookFilesAndDuplicateHash(t *testing.T) {
	ctx := context.Background()
	s := openMigratedStore(t)

	bookID, err := s.CreateBook(ctx, Book{Title: "测试书"})
	if err != nil {
		t.Fatalf("CreateBook: %v", err)
	}

	h := mustHash(t, "epub-bytes-v1")
	fileID, err := s.AddBookFile(ctx, BookFile{
		BookID:       bookID,
		ContentHash:  h,
		Format:       "epub",
		SizeBytes:    12,
		Path:         "books/" + h.String() + ".epub",
		OriginalName: "测试.epub",
	})
	if err != nil {
		t.Fatalf("AddBookFile: %v", err)
	}

	found, err := s.FindBookFileByHash(ctx, h)
	if err != nil {
		t.Fatalf("FindBookFileByHash: %v", err)
	}
	if found.ID != fileID || found.ContentHash != h {
		t.Fatalf("按摘要查到的文件不匹配: %+v", found)
	}

	// 同一份内容再登记一次必须被唯一约束拦下
	_, err = s.AddBookFile(ctx, BookFile{
		BookID:      bookID,
		ContentHash: h,
		Format:      "epub",
		Path:        "dup.epub",
	})
	if !errors.Is(err, ErrDuplicateFile) {
		t.Fatalf("重复摘要错误 = %v，期望 ErrDuplicateFile", err)
	}

	// 同一本书换格式：摘要不同即不同文件
	h2 := mustHash(t, "mobi-bytes-v1")
	if _, err := s.AddBookFile(ctx, BookFile{
		BookID:      bookID,
		ContentHash: h2,
		Format:      "mobi",
		Path:        "books/" + h2.String() + ".mobi",
	}); err != nil {
		t.Fatalf("AddBookFile mobi: %v", err)
	}

	files, err := s.ListBookFiles(ctx, bookID)
	if err != nil {
		t.Fatalf("ListBookFiles: %v", err)
	}
	if len(files) != 2 {
		t.Fatalf("ListBookFiles 数量 = %d，期望 2", len(files))
	}

	ok, err := s.DeleteBookFile(ctx, fileID)
	if err != nil || !ok {
		t.Fatalf("DeleteBookFile = %v, %v", ok, err)
	}

	// 删书应级联删文件
	if _, err := s.DeleteBook(ctx, bookID); err != nil {
		t.Fatalf("DeleteBook: %v", err)
	}
	files, err = s.ListBookFiles(ctx, bookID)
	if err != nil {
		t.Fatalf("级联删除后 ListBookFiles: %v", err)
	}
	if len(files) != 0 {
		t.Fatalf("删书后仍剩 %d 个文件，外键级联未生效", len(files))
	}
}

func TestFindBookFileByHashMissing(t *testing.T) {
	ctx := context.Background()
	s := openMigratedStore(t)

	_, err := s.FindBookFileByHash(ctx, mustHash(t, "nothing-here"))
	if !errors.Is(err, ErrBookFileNotFound) {
		t.Fatalf("错误 = %v，期望 ErrBookFileNotFound", err)
	}
}
