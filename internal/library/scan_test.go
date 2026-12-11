package library

import (
	"context"
	"os"
	"path/filepath"
	"testing"

	"github.com/hyhdsl/nekolibrary/internal/store"
)

func openLibraryStore(t *testing.T) *store.Store {
	t.Helper()

	st, err := store.Open(context.Background(), store.Config{
		Driver: "sqlite",
		Path:   filepath.Join(t.TempDir(), "library.db"),
	})
	if err != nil {
		t.Fatalf("打开 store: %v", err)
	}
	t.Cleanup(func() { _ = st.Close() })

	if _, err := st.Migrate(context.Background()); err != nil {
		t.Fatalf("迁移: %v", err)
	}
	return st
}

func TestScanIndexesLibrary(t *testing.T) {
	ctx := context.Background()
	root := t.TempDir()

	writeTestEPUB(t, filepath.Join(root, "novel.epub"))

	sub := filepath.Join(root, "text")
	if err := os.MkdirAll(sub, 0o755); err != nil {
		t.Fatalf("建目录: %v", err)
	}
	txtBody := "第一章 扫描测试\n正文内容。\n第二章 继续\n更多内容。\n"
	if err := os.WriteFile(filepath.Join(sub, "plain.txt"), []byte(txtBody), 0o644); err != nil {
		t.Fatalf("写 txt: %v", err)
	}
	// 不支持的格式应被忽略
	if err := os.WriteFile(filepath.Join(root, "cover.jpg"), []byte("img"), 0o644); err != nil {
		t.Fatalf("写 jpg: %v", err)
	}

	st := openLibraryStore(t)

	report, err := Scan(ctx, st, ScanOptions{Root: root})
	if err != nil {
		t.Fatalf("Scan: %v", err)
	}
	if report.Scanned != 2 {
		t.Fatalf("扫描文件数 = %d，期望 2", report.Scanned)
	}
	if report.Imported != 2 || report.Failed != 0 {
		t.Fatalf("导入 = %d 失败 = %d，期望 2/0（%v）", report.Imported, report.Failed, report.Errors)
	}

	books, err := st.ListBooks(ctx, 10, 0)
	if err != nil {
		t.Fatalf("ListBooks: %v", err)
	}
	if len(books) != 2 {
		t.Fatalf("书数 = %d，期望 2", len(books))
	}

	for _, b := range books {
		files, err := st.ListBookFiles(ctx, b.ID)
		if err != nil {
			t.Fatalf("ListBookFiles: %v", err)
		}
		if len(files) != 1 {
			t.Fatalf("书 %d 的文件数 = %d，期望 1", b.ID, len(files))
		}
		chapters, err := st.ListChapters(ctx, b.ID)
		if err != nil {
			t.Fatalf("ListChapters: %v", err)
		}
		if len(chapters) == 0 {
			t.Fatalf("书 %d 没有章节", b.ID)
		}
	}

	// 第二次扫描：都不应再变化
	second, err := Scan(ctx, st, ScanOptions{Root: root})
	if err != nil {
		t.Fatalf("第二次 Scan: %v", err)
	}
	if second.SkippedUnchanged != 2 {
		t.Fatalf("未变跳过 = %d，期望 2", second.SkippedUnchanged)
	}
	if second.Imported != 0 || second.Updated != 0 {
		t.Fatalf("第二次扫描不应导入/更新: %+v", second)
	}

	// 同内容不同路径：应被识别为重复
	src, err := os.ReadFile(filepath.Join(sub, "plain.txt"))
	if err != nil {
		t.Fatalf("读 txt: %v", err)
	}
	if err := os.WriteFile(filepath.Join(root, "plain-copy.txt"), src, 0o644); err != nil {
		t.Fatalf("写副本: %v", err)
	}

	third, err := Scan(ctx, st, ScanOptions{Root: root})
	if err != nil {
		t.Fatalf("第三次 Scan: %v", err)
	}
	if third.SkippedDuplicate != 1 {
		t.Fatalf("重复跳过 = %d，期望 1（%+v）", third.SkippedDuplicate, third)
	}

	books, err = st.ListBooks(ctx, 10, 0)
	if err != nil {
		t.Fatalf("第三次后 ListBooks: %v", err)
	}
	if len(books) != 2 {
		t.Fatalf("重复文件不应新增书，实际 %d 本", len(books))
	}
}

func TestScanDryRunDoesNotWrite(t *testing.T) {
	ctx := context.Background()
	root := t.TempDir()
	writeTestEPUB(t, filepath.Join(root, "dry.epub"))

	st := openLibraryStore(t)
	report, err := Scan(ctx, st, ScanOptions{Root: root, DryRun: true})
	if err != nil {
		t.Fatalf("Scan dry-run: %v", err)
	}
	if report.Imported != 1 {
		t.Fatalf("dry-run 统计 = %+v", report)
	}

	books, err := st.ListBooks(ctx, 10, 0)
	if err != nil {
		t.Fatalf("ListBooks: %v", err)
	}
	if len(books) != 0 {
		t.Fatalf("dry-run 不应写库，实际 %d 本书", len(books))
	}
}

func TestScanRejectsMissingRoot(t *testing.T) {
	st := openLibraryStore(t)
	if _, err := Scan(context.Background(), st, ScanOptions{Root: filepath.Join(t.TempDir(), "nope")}); err == nil {
		t.Fatal("不存在的根目录应报错")
	}
}
