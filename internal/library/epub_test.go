package library

import (
	"archive/zip"
	"os"
	"path/filepath"
	"testing"
)

const testContainerXML = `<?xml version="1.0"?>
<container version="1.0" xmlns="urn:oasis:names:tc:opendocument:xmlns:container">
  <rootfiles>
    <rootfile full-path="OEBPS/content.opf" media-type="application/oebps-package+xml"/>
  </rootfiles>
</container>
`

const testOPFXML = `<?xml version="1.0" encoding="utf-8"?>
<package xmlns="http://www.idpf.org/2007/opf" version="3.0" unique-identifier="bookid">
  <metadata xmlns:dc="http://purl.org/dc/elements/1.1/">
    <dc:title>测试之书</dc:title>
    <dc:creator>大食懒</dc:creator>
    <dc:language>zh-CN</dc:language>
    <dc:identifier id="bookid">urn:isbn:9780000000002</dc:identifier>
    <dc:description>一本用于测试的书</dc:description>
    <meta name="cover" content="cover-img"/>
  </metadata>
  <manifest>
    <item id="ch1" href="ch1.xhtml" media-type="application/xhtml+xml"/>
    <item id="ch2" href="ch2.xhtml" media-type="application/xhtml+xml"/>
    <item id="nav" href="nav.xhtml" media-type="application/xhtml+xml" properties="nav"/>
    <item id="cover-img" href="images/cover.jpg" media-type="image/jpeg" properties="cover-image"/>
  </manifest>
  <spine>
    <itemref idref="ch1"/>
    <itemref idref="ch2"/>
  </spine>
</package>
`

const testNavXHTML = `<?xml version="1.0" encoding="utf-8"?>
<html xmlns="http://www.w3.org/1999/xhtml" xmlns:epub="http://www.idpf.org/2007/ops">
<body>
<nav epub:type="toc">
  <ol>
    <li><a href="ch1.xhtml">第一章 起点</a></li>
    <li><a href="ch2.xhtml">第二章 终点</a></li>
  </ol>
</nav>
</body>
</html>
`

const testCh1XHTML = `<?xml version="1.0" encoding="utf-8"?>
<html xmlns="http://www.w3.org/1999/xhtml"><body><p>你好，世界。</p><p>这是第一章的正文。</p></body></html>
`

const testCh2XHTML = `<?xml version="1.0" encoding="utf-8"?>
<html xmlns="http://www.w3.org/1999/xhtml"><body><p>第二章开始了。</p><script>var hidden = 1;</script></body></html>
`

func writeTestEPUB(t *testing.T, path string) {
	t.Helper()

	f, err := os.Create(path)
	if err != nil {
		t.Fatalf("创建 epub: %v", err)
	}
	defer func() { _ = f.Close() }()

	zw := zip.NewWriter(f)
	entries := map[string]string{
		"mimetype":               "application/epub+zip",
		"META-INF/container.xml": testContainerXML,
		"OEBPS/content.opf":      testOPFXML,
		"OEBPS/nav.xhtml":        testNavXHTML,
		"OEBPS/ch1.xhtml":        testCh1XHTML,
		"OEBPS/ch2.xhtml":        testCh2XHTML,
		"OEBPS/images/cover.jpg": "fake-image-bytes",
	}
	for name, body := range entries {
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

func TestParseEPUB(t *testing.T) {
	dir := t.TempDir()
	path := filepath.Join(dir, "book.epub")
	writeTestEPUB(t, path)

	parsed, err := ParseFile(path, FormatEPUB)
	if err != nil {
		t.Fatalf("ParseFile: %v", err)
	}

	if parsed.Meta.Title != "测试之书" {
		t.Fatalf("标题 = %q", parsed.Meta.Title)
	}
	if parsed.Meta.Author != "大食懒" {
		t.Fatalf("作者 = %q", parsed.Meta.Author)
	}
	if parsed.Meta.Language != "zh-CN" {
		t.Fatalf("语言 = %q", parsed.Meta.Language)
	}
	if parsed.Meta.CoverHref != "OEBPS/images/cover.jpg" {
		t.Fatalf("封面路径 = %q", parsed.Meta.CoverHref)
	}

	if len(parsed.Chapters) != 2 {
		t.Fatalf("章节数 = %d，期望 2", len(parsed.Chapters))
	}
	if parsed.Chapters[0].Title != "第一章 起点" || parsed.Chapters[1].Title != "第二章 终点" {
		t.Fatalf("章节标题未从 nav 补全: %+v", parsed.Chapters)
	}
	if parsed.Chapters[0].Ordinal != 0 || parsed.Chapters[1].Ordinal != 1 {
		t.Fatalf("章节序号不对: %+v", parsed.Chapters)
	}
	if parsed.Chapters[0].Href != "OEBPS/ch1.xhtml" {
		t.Fatalf("章节 href = %q", parsed.Chapters[0].Href)
	}
	if parsed.Chapters[0].CharCount == 0 {
		t.Fatal("第一章字数应大于 0")
	}
	// script 内容不应计入
	if parsed.Chapters[1].CharCount > 20 {
		t.Fatalf("第二章字数 = %d，script 可能被计入", parsed.Chapters[1].CharCount)
	}
}

func TestParseEPUBRejectsGarbage(t *testing.T) {
	dir := t.TempDir()
	path := filepath.Join(dir, "bad.epub")
	if err := os.WriteFile(path, []byte("not a zip"), 0o644); err != nil {
		t.Fatalf("写入: %v", err)
	}
	if _, err := ParseFile(path, FormatEPUB); err == nil {
		t.Fatal("非 zip 文件应报错")
	}
}
