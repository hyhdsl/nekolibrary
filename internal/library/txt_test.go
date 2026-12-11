package library

import (
	"os"
	"path/filepath"
	"strings"
	"testing"

	"golang.org/x/text/encoding/simplifiedchinese"
)

func writeTempTXT(t *testing.T, body []byte) string {
	t.Helper()
	path := filepath.Join(t.TempDir(), "book.txt")
	if err := os.WriteFile(path, body, 0o644); err != nil {
		t.Fatalf("写入 txt: %v", err)
	}
	return path
}

func TestParseTXTChapters(t *testing.T) {
	text := "第一章 开端\n这是第一章的正文。\n\n第二章 发展\n这是第二章的正文，长一些。\n"
	path := writeTempTXT(t, []byte(text))

	parsed, err := ParseFile(path, FormatTXT)
	if err != nil {
		t.Fatalf("ParseFile: %v", err)
	}

	if len(parsed.Chapters) != 2 {
		t.Fatalf("章节数 = %d，期望 2", len(parsed.Chapters))
	}
	if parsed.Chapters[0].Title != "第一章 开端" {
		t.Fatalf("首章标题 = %q", parsed.Chapters[0].Title)
	}
	if parsed.Chapters[0].CharCount == 0 {
		t.Fatal("首章字数应大于 0")
	}
	if !strings.HasPrefix(parsed.Chapters[0].Href, "char:") {
		t.Fatalf("章节定位 = %q，期望 char: 前缀", parsed.Chapters[0].Href)
	}
}

func TestParseTXTPrefixSplits(t *testing.T) {
	text := "版权声明：本书仅供测试。\n\n第一章 开始\n正文。\n"
	path := writeTempTXT(t, []byte(text))

	parsed, err := ParseFile(path, FormatTXT)
	if err != nil {
		t.Fatalf("ParseFile: %v", err)
	}
	if len(parsed.Chapters) != 2 {
		t.Fatalf("章节数 = %d，期望 2（开篇 + 第一章）", len(parsed.Chapters))
	}
	if parsed.Chapters[0].Title != "开篇" {
		t.Fatalf("首章标题 = %q，期望 开篇", parsed.Chapters[0].Title)
	}
}

func TestParseTXTGB18030(t *testing.T) {
	text := "第一章 编码测试\n这是 GB18030 编码的正文。\n"
	encoded, err := simplifiedchinese.GB18030.NewEncoder().String(text)
	if err != nil {
		t.Fatalf("编码 GB18030: %v", err)
	}

	path := writeTempTXT(t, []byte(encoded))
	parsed, err := ParseFile(path, FormatTXT)
	if err != nil {
		t.Fatalf("ParseFile: %v", err)
	}
	if len(parsed.Chapters) != 1 {
		t.Fatalf("章节数 = %d，期望 1", len(parsed.Chapters))
	}
	if parsed.Chapters[0].Title != "第一章 编码测试" {
		t.Fatalf("解码后标题 = %q", parsed.Chapters[0].Title)
	}
}

func TestParseTXTWithoutHeadingsFallsBack(t *testing.T) {
	body := strings.Repeat("这是一段没有章节标题的正文。\n", 30000) // 约 48 万字
	path := writeTempTXT(t, []byte(body))

	parsed, err := ParseFile(path, FormatTXT)
	if err != nil {
		t.Fatalf("ParseFile: %v", err)
	}
	if len(parsed.Chapters) < 2 {
		t.Fatalf("无标题时应兜底切分，实际 %d 章", len(parsed.Chapters))
	}
	if !strings.HasPrefix(parsed.Chapters[0].Title, "第 ") {
		t.Fatalf("兜底章节标题 = %q", parsed.Chapters[0].Title)
	}
}
