package boundary

import (
	"go/ast"
	"go/parser"
	"go/token"
	"io/fs"
	"path/filepath"
	"strconv"
	"strings"
	"testing"
	"unicode"
)

// allowedCJKLiterals 是功能性 CJK 字面量白名单：
// TXT 标题识别用的「第/章/卷…」、生成的中文标题、语言别名。
// 它们属于内容数据而不是界面文案；界面文案必须走 internal/i18n。
var allowedCJKLiterals = map[string]bool{
	"第": true,
	"章": true,
	"节": true,
	"卷": true,
	"回": true,
	"篇": true,
	"部": true,
	"集": true,
	"零一二三四五六七八九十百千万两": true,
	"第 %d 节": true,
	"开篇":     true,
	"全文":     true,
	"中文":     true,
}

func hasHan(s string) bool {
	for _, r := range s {
		if unicode.Is(unicode.Han, r) {
			return true
		}
	}
	return false
}

// TestNoChineseLiterals 防止源码里出现中文硬编码。
//
// 规则：界面文案走 internal/i18n（catalog_zh.go 是唯一允许中文的地方），
// 内部错误信息一律英文，避免终端/日志/容器 locale 差异带来的兼容问题。
func TestNoChineseLiterals(t *testing.T) {
	roots := []string{"../../cmd", ".."}

	for _, root := range roots {
		err := filepath.WalkDir(root, func(path string, d fs.DirEntry, err error) error {
			if err != nil {
				return nil
			}
			if d.IsDir() {
				if strings.HasPrefix(d.Name(), ".") {
					return filepath.SkipDir
				}
				return nil
			}
			if !strings.HasSuffix(path, ".go") || strings.HasSuffix(path, "_test.go") {
				return nil
			}
			// 中文文案目录本身就是中文，跳过
			if strings.HasSuffix(path, "catalog_zh.go") {
				return nil
			}

			fset := token.NewFileSet()
			f, parseErr := parser.ParseFile(fset, path, nil, 0)
			if parseErr != nil {
				t.Errorf("%s: 解析失败: %v", path, parseErr)
				return nil
			}

			ast.Inspect(f, func(n ast.Node) bool {
				lit, ok := n.(*ast.BasicLit)
				if !ok || lit.Kind != token.STRING {
					return true
				}
				val, unquoteErr := strconv.Unquote(lit.Value)
				if unquoteErr != nil {
					return true
				}
				if hasHan(val) && !allowedCJKLiterals[val] {
					t.Errorf("%s: 中文字面量 %q —— 界面文案请走 internal/i18n，错误信息请用英文", path, val)
				}
				return true
			})
			return nil
		})
		if err != nil {
			t.Fatalf("遍历 %s: %v", root, err)
		}
	}
}
