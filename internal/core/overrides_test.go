package core

import (
	"archive/zip"
	"context"
	"os"
	"path/filepath"
	"testing"
	"time"
)

func TestBookOverrideSurvivesRescan(t *testing.T) {
	ctx := context.Background()
	svc, root := newTestService(t)

	writeTXTBook(t, root, "原名.txt", "第一章\n正文。\n")
	if _, err := svc.Scan(ctx, testAdmin(), "", false); err != nil {
		t.Fatalf("Scan: %v", err)
	}
	books, err := svc.ListBooks(ctx, 10, 0)
	if err != nil || len(books) != 1 {
		t.Fatalf("ListBooks = %v, %v", books, err)
	}
	id := books[0].ID

	if _, err := svc.SetBookOverride(ctx, testAdmin(), id, "title", "自定义书名"); err != nil {
		t.Fatalf("SetBookOverride: %v", err)
	}
	if _, err := svc.SetBookOverride(ctx, testAdmin(), id, "author", "某人"); err != nil {
		t.Fatalf("SetBookOverride author: %v", err)
	}

	// 文件内容变化 + mtime 推进 -> 触发重新解析
	writeTXTBook(t, root, "原名.txt", "第一章\n改过的正文。\n")
	future := time.Now().Add(3 * time.Second)
	if err := os.Chtimes(filepath.Join(root, "原名.txt"), future, future); err != nil {
		t.Fatalf("Chtimes: %v", err)
	}
	if _, err := svc.Scan(ctx, testAdmin(), "", false); err != nil {
		t.Fatalf("再次 Scan: %v", err)
	}

	eff, err := svc.GetEffectiveBook(ctx, id)
	if err != nil {
		t.Fatalf("GetEffectiveBook: %v", err)
	}
	if eff.Title != "自定义书名" || eff.Author != "某人" {
		t.Fatalf("重新扫描后覆盖丢失: %+v", eff)
	}

	list, err := svc.ListBooks(ctx, 10, 0)
	if err != nil || list[0].Title != "自定义书名" {
		t.Fatalf("列表未应用覆盖: %+v, %v", list, err)
	}

	if _, err := svc.ClearBookOverride(ctx, testAdmin(), id, "title"); err != nil {
		t.Fatalf("ClearBookOverride: %v", err)
	}
	fallback, err := svc.GetEffectiveBook(ctx, id)
	if err != nil {
		t.Fatalf("清理后 GetEffectiveBook: %v", err)
	}
	if fallback.Title != "原名" {
		t.Fatalf("清理后应回退到解析值，实际 %q", fallback.Title)
	}
}

func TestCoverSetAndClear(t *testing.T) {
	ctx := context.Background()
	svc, root := newTestService(t)
	writeTXTBook(t, root, "封面书.txt", "第一章\n正文。\n")
	if _, err := svc.Scan(ctx, testAdmin(), "", false); err != nil {
		t.Fatalf("Scan: %v", err)
	}
	books, _ := svc.ListBooks(ctx, 10, 0)
	id := books[0].ID

	// 1x1 PNG
	png := []byte("\x89PNG\r\n\x1a\n")
	src := filepath.Join(t.TempDir(), "cover.png")
	if err := os.WriteFile(src, png, 0o644); err != nil {
		t.Fatalf("写测试封面: %v", err)
	}

	path, err := svc.SetBookCover(ctx, testAdmin(), id, src)
	if err != nil {
		t.Fatalf("SetBookCover: %v", err)
	}
	if path == "" {
		t.Fatal("封面路径为空")
	}

	full, mime, ok := svc.CoverFile(ctx, id)
	if !ok || mime != "image/png" {
		t.Fatalf("CoverFile = %q, %q, %v", full, mime, ok)
	}
	if _, err := os.Stat(full); err != nil {
		t.Fatalf("封面文件不存在: %v", err)
	}

	if err := svc.ClearBookCover(ctx, testAdmin(), id); err != nil {
		t.Fatalf("ClearBookCover: %v", err)
	}
	if _, _, ok := svc.CoverFile(ctx, id); ok {
		t.Fatal("清除后不应再有封面")
	}

	// 非法扩展名
	bad := filepath.Join(t.TempDir(), "cover.txt")
	_ = os.WriteFile(bad, []byte("x"), 0o644)
	if _, err := svc.SetBookCover(ctx, testAdmin(), id, bad); err == nil {
		t.Fatal("非法扩展名应被拒绝")
	}
}

func writeEPUBWithCover(t *testing.T, path string) {
	t.Helper()

	container := "<?xml version=\"1.0\"?><container version=\"1.0\" xmlns=\"urn:oasis:names:tc:opendocument:xmlns:container\">" +
		"<rootfiles><rootfile full-path=\"OEBPS/content.opf\"/></rootfiles></container>"
	opf := "<?xml version=\"1.0\"?><package xmlns=\"http://www.idpf.org/2007/opf\" version=\"3.0\">" +
		"<metadata xmlns:dc=\"http://purl.org/dc/elements/1.1/\"><dc:title>有封面</dc:title></metadata>" +
		"<manifest><item id=\"c1\" href=\"c1.xhtml\" media-type=\"application/xhtml+xml\"/>" +
		"<item id=\"cover\" href=\"cover.png\" media-type=\"image/png\" properties=\"cover-image\"/></manifest>" +
		"<spine><itemref idref=\"c1\"/></spine></package>"
	chapter := "<?xml version=\"1.0\"?><html xmlns=\"http://www.w3.org/1999/xhtml\"><body><p>正文</p></body></html>"
	cover := "\x89PNG\r\n\x1a\nfakepng"

	f, err := os.Create(path)
	if err != nil {
		t.Fatalf("创建 epub: %v", err)
	}
	defer func() { _ = f.Close() }()

	zw := zip.NewWriter(f)
	for name, body := range map[string]string{
		"META-INF/container.xml": container,
		"OEBPS/content.opf":      opf,
		"OEBPS/c1.xhtml":         chapter,
		"OEBPS/cover.png":        cover,
	} {
		w, err := zw.Create(name)
		if err != nil {
			t.Fatalf("写入 %s: %v", name, err)
		}
		if _, err := w.Write([]byte(body)); err != nil {
			t.Fatalf("写入 %s 内容: %v", name, err)
		}
	}
	if err := zw.Close(); err != nil {
		t.Fatalf("关闭 zip: %v", err)
	}
}

func TestExtractCoverFromEPUB(t *testing.T) {
	ctx := context.Background()
	svc, root := newTestService(t)
	writeEPUBWithCover(t, filepath.Join(root, "封面.epub"))

	if _, err := svc.Scan(ctx, testAdmin(), "", false); err != nil {
		t.Fatalf("Scan: %v", err)
	}
	books, _ := svc.ListBooks(ctx, 10, 0)
	if len(books) != 1 {
		t.Fatalf("书数 = %d", len(books))
	}

	path, err := svc.ExtractBookCover(ctx, testAdmin(), books[0].ID)
	if err != nil {
		t.Fatalf("ExtractBookCover: %v", err)
	}
	if path == "" {
		t.Fatal("导出路径为空")
	}
	if _, _, ok := svc.CoverFile(ctx, books[0].ID); !ok {
		t.Fatal("导出后应能读到封面")
	}
}
