package library

import (
	"fmt"
	"os"
	"strings"
	"unicode"
	"unicode/utf8"

	"golang.org/x/text/encoding/simplifiedchinese"
)

// txtFallbackChunk 是没有章节标题时的兜底切分长度（字符数）。
const txtFallbackChunk = 100 * 1024

// parseTXT 解析纯文本：先按 UTF-8 校验，失败回退 GB18030。
func parseTXT(filePath string) (Parsed, error) {
	raw, err := os.ReadFile(filePath)
	if err != nil {
		return Parsed{}, fmt.Errorf("library: read txt: %w", err)
	}

	text, err := decodeText(raw)
	if err != nil {
		return Parsed{}, err
	}
	text = strings.ReplaceAll(text, "\r\n", "\n")
	text = strings.ReplaceAll(text, "\r", "\n")

	out := Parsed{Format: FormatTXT}
	out.Chapters = splitTXT(text)
	if len(out.Chapters) == 0 {
		return Parsed{}, fmt.Errorf("library: txt is empty")
	}
	return out, nil
}

func decodeText(raw []byte) (string, error) {
	raw = trimBOM(raw)
	if utf8.Valid(raw) {
		return string(raw), nil
	}

	decoded, err := simplifiedchinese.GB18030.NewDecoder().String(string(raw))
	if err != nil {
		return "", fmt.Errorf("library: txt is neither utf-8 nor gb18030: %w", err)
	}
	return decoded, nil
}

func trimBOM(raw []byte) []byte {
	if len(raw) >= 3 && raw[0] == 0xEF && raw[1] == 0xBB && raw[2] == 0xBF {
		return raw[3:]
	}
	return raw
}

type txtPoint struct {
	offset int
	title  string
	line   string
}

// splitTXT 按「第X章」等标题切分；没有标题时按固定大小兜底切。
func splitTXT(text string) []Chapter {
	var points []txtPoint

	offset := 0
	for _, line := range strings.SplitAfter(text, "\n") {
		if trimmed := strings.TrimSpace(line); isHeadingLine(trimmed) {
			points = append(points, txtPoint{offset: offset, title: trimmed, line: line})
		}
		offset += len(line)
	}

	if len(points) == 0 {
		return chunkTXT(text)
	}

	var out []Chapter

	// 第一个标题前的正文（序章/版权页）单独成章
	if first := points[0].offset; strings.TrimSpace(text[:first]) != "" {
		out = append(out, Chapter{
			Ordinal:   0,
			Title:     "开篇",
			Href:      "char:0",
			CharCount: countNonSpace(text[:first]),
		})
	}

	for i, p := range points {
		end := len(text)
		if i+1 < len(points) {
			end = points[i+1].offset
		}
		out = append(out, Chapter{
			Ordinal:   len(out),
			Title:     p.title,
			Href:      fmt.Sprintf("char:%d", utf8.RuneCountInString(text[:p.offset])),
			CharCount: countNonSpace(text[p.offset:end]),
		})
	}
	return out
}

// isHeadingLine 判断一行是否像章节标题，避免正则转义带来的兼容问题。
func isHeadingLine(line string) bool {
	if line == "" || utf8.RuneCountInString(line) > 40 {
		return false
	}

	if strings.HasPrefix(line, "第") {
		for _, marker := range []string{"章", "节", "卷", "回", "篇", "部", "集"} {
			idx := strings.Index(line, marker)
			if idx <= len("第") {
				continue
			}
			if isCJKNumber(line[len("第"):idx]) {
				return true
			}
		}
	}

	lower := strings.ToLower(line)
	for _, prefix := range []string{"chapter ", "chapter\t", "part "} {
		if !strings.HasPrefix(lower, prefix) {
			continue
		}
		rest := strings.TrimSpace(line[len(prefix):])
		if rest == "" {
			continue
		}
		first, _ := utf8.DecodeRuneInString(rest)
		if unicode.IsDigit(first) {
			return true
		}
	}
	return false
}

func isCJKNumber(s string) bool {
	seen := false
	for _, r := range s {
		if unicode.IsSpace(r) {
			continue
		}
		seen = true
		if unicode.IsDigit(r) || strings.ContainsRune("零一二三四五六七八九十百千万两", r) {
			continue
		}
		return false
	}
	return seen
}

func chunkTXT(text string) []Chapter {
	runes := []rune(text)
	total := len(runes)
	if total == 0 {
		return nil
	}

	var out []Chapter
	for start := 0; start < total; start += txtFallbackChunk {
		end := start + txtFallbackChunk
		if end > total {
			end = total
		}
		out = append(out, Chapter{
			Ordinal:   len(out),
			Title:     fmt.Sprintf("第 %d 节", len(out)+1),
			Href:      fmt.Sprintf("char:%d", start),
			CharCount: countNonSpace(string(runes[start:end])),
		})
	}
	return out
}
