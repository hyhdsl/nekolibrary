package web

import (
	"io/fs"
	"regexp"
	"testing"

	"github.com/hyhdsl/nekolibrary/internal/i18n"
)

// TestTemplateKeysExist 保证模板里出现的 t "key" 在两种语言目录里都存在。
func TestTemplateKeysExist(t *testing.T) {
	re := regexp.MustCompile(`t\s+"([^"]+)"`)
	seen := map[string]bool{}
	err := fs.WalkDir(assets, "templates", func(path string, d fs.DirEntry, err error) error {
		if err != nil || d.IsDir() {
			return err
		}
		raw, readErr := fs.ReadFile(assets, path)
		if readErr != nil {
			return readErr
		}
		for _, m := range re.FindAllStringSubmatch(string(raw), -1) {
			seen[m[1]] = true
		}
		return nil
	})
	if err != nil {
		t.Fatalf("walk templates: %v", err)
	}
	if len(seen) == 0 {
		t.Fatal("没有找到任何 t 调用，正则可能失效")
	}

	for key := range seen {
		for _, lang := range []i18n.Lang{i18n.ZH, i18n.EN} {
			if _, ok := i18n.Lookup(lang, key); !ok {
				t.Errorf("模板 key %q 在 %s 目录缺失", key, lang)
			}
		}
	}
}
