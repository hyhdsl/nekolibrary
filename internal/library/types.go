// Package library 负责从书籍文件里解析书目信息与章节结构。
//
// 只读取用户书库根目录下的文件，不复制、不移动原始文件。
package library

import (
	"fmt"
	"path/filepath"
	"strings"
)

// 支持的格式。
const (
	FormatEPUB = "epub"
	FormatPDF  = "pdf"
	FormatTXT  = "txt"
)

// Meta 是从文件里解析出的书目信息。
type Meta struct {
	Title       string
	Author      string
	Language    string
	Identifier  string
	Description string
	CoverHref   string // EPUB 内部相对路径；其他格式为空
	PageCount   int    // 仅 PDF
}

// Chapter 是一个阅读单元。
type Chapter struct {
	Ordinal   int
	Title     string
	Href      string
	Depth     int
	CharCount int
}

// Resource 是 EPUB 清单里的一项（正文片段、图片、样式等）。
type Resource struct {
	Href       string
	MediaType  string
	Properties string
}

// Parsed 是一次解析的结果。
type Parsed struct {
	Format    string
	Meta      Meta
	Chapters  []Chapter
	Resources []Resource
	Warnings  []string
}

// DetectFormat 按扩展名判断格式，返回空串表示不支持。
func DetectFormat(path string) string {
	switch strings.ToLower(filepath.Ext(path)) {
	case ".epub":
		return FormatEPUB
	case ".pdf":
		return FormatPDF
	case ".txt":
		return FormatTXT
	default:
		return ""
	}
}

// ParseFile 解析一个书籍文件。
func ParseFile(path, format string) (Parsed, error) {
	switch format {
	case FormatEPUB:
		return parseEPUB(path)
	case FormatTXT:
		return parseTXT(path)
	case FormatPDF:
		return parsePDF(path)
	default:
		return Parsed{}, fmt.Errorf("library: unsupported format %q", format)
	}
}
