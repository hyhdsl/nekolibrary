package core

import (
	"context"
	"os"
	"path/filepath"
	"testing"
)

func TestScanIndexesLibrary(t *testing.T) {
	ctx := context.Background()
	svc, root := newTestService(t)

	writeEPUBBook(t, root, "novel.epub")

	sub := filepath.Join(root, "text")
	if err := os.MkdirAll(sub, 0o755); err != nil {
		t.Fatalf("建目录: %v", err)
	}
	txtBody := "第一章 扫描测试\n正文内容。\n第二章 继续\n更多内容。\n"
	if err := os.WriteFile(filepath.Join(sub, "plain.txt"), []byte(txtBody), 0o644); err != nil {
		t.Fatalf("写 txt: %v", err)
	}
	if err := os.WriteFile(filepath.Join(root, "cover.jpg"), []byte("img"), 0o644); err != nil {
		t.Fatalf("写 jpg: %v", err)
	}

	report, err := svc.Scan(ctx, testAdmin(), "", false)
	if err != nil {
		t.Fatalf("Scan: %v", err)
	}
	if report.Scanned != 2 || report.Imported != 2 || report.Failed != 0 {
		t.Fatalf("扫描结果 = %+v（%v）", report, report.Errors)
	}

	books, err := svc.ListBooks(ctx, 10, 0)
	if err != nil {
		t.Fatalf("ListBooks: %v", err)
	}
	if len(books) != 2 {
		t.Fatalf("书数 = %d，期望 2", len(books))
	}
	for _, b := range books {
		detail, err := svc.BookDetail(ctx, b.ID)
		if err != nil {
			t.Fatalf("BookDetail: %v", err)
		}
		if len(detail.Chapters) == 0 {
			t.Fatalf("书 %d 没有章节", b.ID)
		}
	}

	second, err := svc.Scan(ctx, testAdmin(), "", false)
	if err != nil {
		t.Fatalf("第二次 Scan: %v", err)
	}
	if second.SkippedUnchanged != 2 || second.Imported != 0 || second.Updated != 0 {
		t.Fatalf("第二次扫描结果 = %+v", second)
	}

	src, err := os.ReadFile(filepath.Join(sub, "plain.txt"))
	if err != nil {
		t.Fatalf("读 txt: %v", err)
	}
	if err := os.WriteFile(filepath.Join(root, "plain-copy.txt"), src, 0o644); err != nil {
		t.Fatalf("写副本: %v", err)
	}
	third, err := svc.Scan(ctx, testAdmin(), "", false)
	if err != nil {
		t.Fatalf("第三次 Scan: %v", err)
	}
	if third.SkippedDuplicate != 1 {
		t.Fatalf("重复跳过 = %d，期望 1（%+v）", third.SkippedDuplicate, third)
	}
}

func TestScanDryRunDoesNotWrite(t *testing.T) {
	ctx := context.Background()
	svc, root := newTestService(t)
	writeEPUBBook(t, root, "dry.epub")

	report, err := svc.Scan(ctx, testAdmin(), "", true)
	if err != nil {
		t.Fatalf("dry-run Scan: %v", err)
	}
	if report.Imported != 1 {
		t.Fatalf("dry-run 统计 = %+v", report)
	}
	books, err := svc.ListBooks(ctx, 10, 0)
	if err != nil {
		t.Fatalf("ListBooks: %v", err)
	}
	if len(books) != 0 {
		t.Fatalf("dry-run 不应写库，实际 %d 本", len(books))
	}
}

func TestScanRejectsMissingRoot(t *testing.T) {
	ctx := context.Background()
	svc, _ := newTestService(t)
	if _, err := svc.Scan(ctx, testAdmin(), filepath.Join(t.TempDir(), "nope"), false); err == nil {
		t.Fatal("不存在的根目录应报错")
	}
}
