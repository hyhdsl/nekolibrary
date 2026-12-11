
package library

import (
	"path/filepath"
	"strings"
	"testing"
)

func TestParseEPUBResources(t *testing.T) {
	dir := t.TempDir()
	path := filepath.Join(dir, "book.epub")
	writeTestEPUB(t, path)

	parsed, err := ParseFile(path, FormatEPUB)
	if err != nil {
		t.Fatalf("ParseFile: %v", err)
	}
	if len(parsed.Resources) != 4 {
		t.Fatalf("资源数 = %d，期望 4: %+v", len(parsed.Resources), parsed.Resources)
	}

	byHref := map[string]Resource{}
	for _, r := range parsed.Resources {
		byHref[r.Href] = r
	}
	ch1, ok := byHref["OEBPS/ch1.xhtml"]
	if !ok {
		t.Fatalf("缺少 ch1 资源: %+v", parsed.Resources)
	}
	if ch1.MediaType != "application/xhtml+xml" {
		t.Fatalf("ch1 media type = %q", ch1.MediaType)
	}
	cover, ok := byHref["OEBPS/images/cover.jpg"]
	if !ok {
		t.Fatalf("缺少封面资源: %+v", parsed.Resources)
	}
	if cover.MediaType != "image/jpeg" {
		t.Fatalf("cover media type = %q", cover.MediaType)
	}
}

func TestReadEPUBEntry(t *testing.T) {
	dir := t.TempDir()
	path := filepath.Join(dir, "book.epub")
	writeTestEPUB(t, path)

	raw, err := ReadEPUBEntry(path, "OEBPS/ch1.xhtml")
	if err != nil {
		t.Fatalf("ReadEPUBEntry: %v", err)
	}
	if !strings.Contains(string(raw), "你好，世界") {
		t.Fatalf("第一章内容 = %q", string(raw))
	}

	if _, err := ReadEPUBEntry(path, "OEBPS/missing.xhtml"); err == nil {
		t.Fatal("缺失资源应报错")
	}
	// 目录穿越不应越出 zip 根
	if _, err := ReadEPUBEntry(path, "../../etc/passwd"); err == nil {
		t.Fatal("越界路径应报错")
	}
}

