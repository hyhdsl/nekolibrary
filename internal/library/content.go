package library

import (
	"archive/zip"
	"errors"
	"fmt"
	"os"
	"path"
	"strconv"
	"strings"
)

// ErrContentUnavailable 表示该格式暂时无法提供正文。
var ErrContentUnavailable = errors.New("library: content not available for this format")

// Content 是一章正文的两种视图：原始片段与纯文本。
type Content struct {
	Format string
	MIME   string
	Raw    []byte
	Text   string
}

// ReadChapter 读取一章正文。nextHref 用于 TXT 确定本章结束位置，其他格式忽略。
func ReadChapter(filePath, format, href, nextHref string) (Content, error) {
	switch format {
	case FormatEPUB:
		return readEPUBChapter(filePath, href)
	case FormatTXT:
		return readTXTChapter(filePath, href, nextHref)
	case FormatPDF:
		return Content{}, ErrContentUnavailable
	default:
		return Content{}, fmt.Errorf("library: unsupported format %q", format)
	}
}

func readEPUBChapter(filePath, href string) (Content, error) {
	if href == "" {
		return Content{}, fmt.Errorf("library: chapter has no href")
	}

	zr, err := zip.OpenReader(filePath)
	if err != nil {
		return Content{}, fmt.Errorf("library: open epub: %w", err)
	}
	defer func() { _ = zr.Close() }()

	raw, err := readZipEntry(&zr.Reader, href)
	if err != nil {
		return Content{}, fmt.Errorf("library: read chapter %s: %w", href, err)
	}

	return Content{
		Format: FormatEPUB,
		MIME:   "application/xhtml+xml",
		Raw:    raw,
		Text:   strings.TrimSpace(stripMarkup(string(raw))),
	}, nil
}

func readTXTChapter(filePath, href, nextHref string) (Content, error) {
	start, ok := parseCharOffset(href)
	if !ok {
		start = 0
	}

	raw, err := os.ReadFile(filePath)
	if err != nil {
		return Content{}, fmt.Errorf("library: read txt: %w", err)
	}
	text, err := decodeText(raw)
	if err != nil {
		return Content{}, err
	}
	text = strings.ReplaceAll(text, "\r\n", "\n")
	text = strings.ReplaceAll(text, "\r", "\n")

	runes := []rune(text)
	if start > len(runes) {
		start = len(runes)
	}
	end := len(runes)
	if nextHref != "" {
		if next, ok := parseCharOffset(nextHref); ok && next > start && next <= len(runes) {
			end = next
		}
	}

	body := strings.TrimSpace(string(runes[start:end]))
	return Content{
		Format: FormatTXT,
		MIME:   "text/plain; charset=utf-8",
		Raw:    []byte(body),
		Text:   body,
	}, nil
}

// parseCharOffset 解析 "char:1234" 形式的字符偏移。
func parseCharOffset(href string) (int, bool) {
	if !strings.HasPrefix(href, "char:") {
		return 0, false
	}
	n, err := strconv.Atoi(strings.TrimPrefix(href, "char:"))
	if err != nil || n < 0 {
		return 0, false
	}
	return n, true
}

// ReadEPUBCover 读取 EPUB 内封面图片的原始字节与 MIME 类型。
func ReadEPUBCover(filePath, coverHref string) ([]byte, string, error) {
	if coverHref == "" {
		return nil, "", fmt.Errorf("library: epub has no cover")
	}

	zr, err := zip.OpenReader(filePath)
	if err != nil {
		return nil, "", fmt.Errorf("library: open epub: %w", err)
	}
	defer func() { _ = zr.Close() }()

	raw, err := readZipEntry(&zr.Reader, coverHref)
	if err != nil {
		return nil, "", fmt.Errorf("library: read cover %s: %w", coverHref, err)
	}
	return raw, mimeByExt(coverHref), nil
}

// mimeByExt 按扩展名猜封面 MIME；未知类型按二进制处理。
func mimeByExt(name string) string {
	switch strings.ToLower(path.Ext(name)) {
	case ".jpg", ".jpeg":
		return "image/jpeg"
	case ".png":
		return "image/png"
	case ".webp":
		return "image/webp"
	case ".gif":
		return "image/gif"
	case ".svg":
		return "image/svg+xml"
	default:
		return "application/octet-stream"
	}
}
