package core

import (
	"context"
	"errors"
	"os"
	"path/filepath"
	"testing"
)

func assertForbidden(t *testing.T, err error) {
	t.Helper()
	code, ok := CodeOf(err)
	if !ok || code != CodeForbidden {
		t.Fatalf("错误 = %v，期望 forbidden 码（%v）", err, code)
	}
}

func TestActorEnforcement(t *testing.T) {
	ctx := context.Background()
	svc, root := newTestService(t)
	reader := Actor{Username: "reader", Role: RoleUser}
	admin := testAdmin()

	assertForbidden(t, func() error { _, err := svc.Scan(ctx, reader, root, false); return err }())
	assertForbidden(t, func() error { _, err := svc.ListUsers(ctx, reader, 10, 0); return err }())
	assertForbidden(t, func() error {
		_, err := svc.CreateUser(ctx, reader, NewUser{Username: "x", Password: "pw"})
		return err
	}())
	assertForbidden(t, func() error { _, err := svc.SetUserRole(ctx, reader, "x", RoleAdmin); return err }())
	assertForbidden(t, func() error { return svc.DeleteUser(ctx, reader, "x") }())
	assertForbidden(t, func() error { _, err := svc.PruneLibrary(ctx, reader, root); return err }())
	assertForbidden(t, func() error { return svc.Backup(ctx, reader, filepath.Join(t.TempDir(), "x.db")) }())

	if _, err := svc.ListUsers(ctx, admin, 10, 0); err != nil {
		t.Fatalf("管理员 ListUsers 错误 = %v", err)
	}
}

func TestUpdateAndDeleteBook(t *testing.T) {
	ctx := context.Background()
	svc, root := newTestService(t)
	writeTXTBook(t, root, "编辑测试.txt", "第一章 A\n正文。\n")

	if _, err := svc.Scan(ctx, testAdmin(), "", false); err != nil {
		t.Fatalf("Scan: %v", err)
	}
	books, err := svc.ListBooks(ctx, 10, 0)
	if err != nil || len(books) != 1 {
		t.Fatalf("ListBooks = %v, %v", books, err)
	}

	book := books[0]
	book.Title = "改过的书名"
	updated, err := svc.UpdateBook(ctx, testAdmin(), book)
	if err != nil {
		t.Fatalf("UpdateBook: %v", err)
	}
	if updated.Title != "改过的书名" {
		t.Fatalf("书名 = %q", updated.Title)
	}

	if err := svc.DeleteBook(ctx, testAdmin(), book.ID); err != nil {
		t.Fatalf("DeleteBook: %v", err)
	}
	if _, err := svc.BookDetail(ctx, book.ID); !errors.Is(err, ErrBookNotFound) {
		t.Fatalf("删除后 BookDetail = %v", err)
	}
}

func TestPruneLibrary(t *testing.T) {
	ctx := context.Background()
	svc, root := newTestService(t)
	writeTXTBook(t, root, "会被删除.txt", "第一章\n正文。\n")

	if _, err := svc.Scan(ctx, testAdmin(), "", false); err != nil {
		t.Fatalf("Scan: %v", err)
	}
	if err := os.Remove(filepath.Join(root, "会被删除.txt")); err != nil {
		t.Fatalf("删除文件: %v", err)
	}

	report, err := svc.PruneLibrary(ctx, testAdmin(), root)
	if err != nil {
		t.Fatalf("PruneLibrary: %v", err)
	}
	if report.Checked != 1 || report.Missing != 1 || report.RemovedFiles != 1 || report.RemovedBooks != 1 {
		t.Fatalf("清理报告 = %+v", report)
	}

	books, err := svc.ListBooks(ctx, 10, 0)
	if err != nil || len(books) != 0 {
		t.Fatalf("清理后书数 = %d，错误 %v", len(books), err)
	}

	// 文件还在时不应删除
	writeTXTBook(t, root, "保留.txt", "第一章\n正文。\n")
	if _, err := svc.Scan(ctx, testAdmin(), "", false); err != nil {
		t.Fatalf("再次 Scan: %v", err)
	}
	second, err := svc.PruneLibrary(ctx, testAdmin(), root)
	if err != nil {
		t.Fatalf("再次 PruneLibrary: %v", err)
	}
	if second.RemovedFiles != 0 || second.RemovedBooks != 0 {
		t.Fatalf("不该删除任何东西: %+v", second)
	}
}

func TestBackupAndInfo(t *testing.T) {
	ctx := context.Background()
	svc, root := newTestService(t)
	writeTXTBook(t, root, "备份测试.txt", "第一章\n正文。\n")
	if _, err := svc.Scan(ctx, testAdmin(), "", false); err != nil {
		t.Fatalf("Scan: %v", err)
	}

	info, err := svc.Info(ctx, testAdmin())
	if err != nil {
		t.Fatalf("Info: %v", err)
	}
	if info.SchemaVersion == 0 || info.Counts["books"] != 1 {
		t.Fatalf("Info = %+v", info)
	}
	if info.DataFile == "" || info.DataFileBytes == 0 {
		t.Fatalf("SQLite 数据文件信息缺失: %+v", info)
	}

	dest := filepath.Join(t.TempDir(), "backup.db")
	if err := svc.Backup(ctx, testAdmin(), dest); err != nil {
		t.Fatalf("Backup: %v", err)
	}
	st, err := os.Stat(dest)
	if err != nil || st.Size() == 0 {
		t.Fatalf("备份文件 = %v, %v", st, err)
	}
}
