// Package boundary 用测试守住分层规则，防止依赖方向被无意破坏。
package boundary

import (
	"go/parser"
	"go/token"
	"os"
	"path/filepath"
	"strings"
	"testing"
)

// importsOf 返回目录下非测试文件的 import 路径。
func importsOf(t *testing.T, dir string) []string {
	t.Helper()

	entries, err := os.ReadDir(dir)
	if err != nil {
		t.Fatalf("读取目录 %s: %v", dir, err)
	}

	var out []string
	fset := token.NewFileSet()
	for _, e := range entries {
		name := e.Name()
		if e.IsDir() || !strings.HasSuffix(name, ".go") || strings.HasSuffix(name, "_test.go") {
			continue
		}
		f, err := parser.ParseFile(fset, filepath.Join(dir, name), nil, parser.ImportsOnly)
		if err != nil {
			t.Fatalf("解析 %s: %v", name, err)
		}
		for _, imp := range f.Imports {
			out = append(out, strings.Trim(imp.Path.Value, "\""))
		}
	}
	return out
}

func TestDependencyDirection(t *testing.T) {
	cases := []struct {
		dir       string
		forbidden []string
	}{
		// 解析层保持纯粹，不碰数据库，也不反向依赖用例层
		{"../library", []string{"internal/store", "internal/core"}},
		// 数据层只管数据，不依赖解析与编排
		{"../store", []string{"internal/library", "internal/core"}},
		// CLI 只经 core，不直接摸 store 与 library
		{"../../cmd/nekolibrary", []string{"internal/store", "internal/library"}},
		// 命令行实现层同样只经 core
		{"../cli", []string{"internal/store", "internal/library"}},
		// helper 也只编排 core
		{"../helper", []string{"internal/store", "internal/library"}},
		// Web 面板只通过 helper 的 HTTP 接口取数，不碰 core/store/library
		{"../web", []string{"internal/store", "internal/library", "internal/core"}},
	}

	for _, c := range cases {
		imports := importsOf(t, c.dir)
		for _, imp := range imports {
			for _, bad := range c.forbidden {
				if strings.Contains(imp, bad) {
					t.Errorf("%s 不应 import %s（路径 %s）", c.dir, bad, imp)
				}
			}
		}
	}
}

func TestCoreMayUseBoth(t *testing.T) {
	imports := importsOf(t, "../core")
	found := map[string]bool{}
	for _, imp := range imports {
		if strings.Contains(imp, "internal/store") {
			found["store"] = true
		}
		if strings.Contains(imp, "internal/library") {
			found["library"] = true
		}
	}
	if !found["store"] || !found["library"] {
		t.Fatalf("core 应同时编排 store 与 library，实际 %+v", found)
	}
}
