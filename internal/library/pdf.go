package library

import (
	"fmt"

	"rsc.io/pdf"
)

// parsePDF 只取页数与基础元信息：PDF 的章节体系与 EPUB 不同，本轮不做正文解析。
func parsePDF(filePath string) (Parsed, error) {
	doc, err := pdf.Open(filePath)
	if err != nil {
		return Parsed{}, fmt.Errorf("library: parse pdf: %w", err)
	}

	out := Parsed{Format: FormatPDF}
	out.Meta.PageCount = doc.NumPage()
	out.Chapters = []Chapter{{
		Ordinal:   0,
		Title:     "全文",
		Href:      "",
		Depth:     0,
		CharCount: 0,
	}}
	return out, nil
}
