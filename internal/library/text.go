package library

import (
	"html"
	"strings"
	"unicode"
)

// countVisibleChars 粗略统计可见字符数：去掉标签、脚本、样式与空白。
//
// 只用于给章节估算长度与偏移，不追求与浏览器排版完全一致。
func countVisibleChars(raw []byte) int {
	return countNonSpace(stripMarkup(string(raw)))
}

func countNonSpace(s string) int {
	n := 0
	for _, r := range s {
		if !unicode.IsSpace(r) {
			n++
		}
	}
	return n
}

// stripMarkup 去掉 HTML/XHTML 标签，保留文本并解码实体。
func stripMarkup(s string) string {
	var out strings.Builder
	out.Grow(len(s))

	i := 0
	for i < len(s) {
		if s[i] != '<' {
			j := strings.IndexByte(s[i:], '<')
			if j < 0 {
				out.WriteString(s[i:])
				break
			}
			out.WriteString(s[i : i+j])
			i += j
			continue
		}

		if strings.HasPrefix(s[i:], "<!--") {
			end := strings.Index(s[i:], "-->")
			if end < 0 {
				break
			}
			i += end + 3
			continue
		}

		end := strings.IndexByte(s[i:], '>')
		if end < 0 {
			break
		}
		tag := s[i : i+end+1]
		lower := strings.ToLower(tag)

		// 跳过 script/style 的内容
		if strings.HasPrefix(lower, "<script") || strings.HasPrefix(lower, "<style") {
			closer := "</script"
			if strings.HasPrefix(lower, "<style") {
				closer = "</style"
			}
			rest := strings.ToLower(s[i:])
			if idx := strings.Index(rest, closer); idx >= 0 {
				if gt := strings.IndexByte(s[i+idx:], '>'); gt >= 0 {
					i += idx + gt + 1
					continue
				}
			}
			break
		}

		// 块级标签之间补一个空格，避免词粘连
		if isBlockTag(lower) {
			out.WriteByte(' ')
		}
		i += end + 1
	}

	return html.UnescapeString(out.String())
}

func isBlockTag(tag string) bool {
	for _, name := range []string{"<p", "</p", "<div", "</div", "<br", "<li", "</li", "<h1", "<h2", "<h3", "<h4", "<h5", "<h6"} {
		if strings.HasPrefix(tag, name) {
			return true
		}
	}
	return false
}
