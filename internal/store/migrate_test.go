package store

import (
	"fmt"
	"io/fs"
	"testing"
)

func TestMigrationDirsParity(t *testing.T) {
	sqlite, err := migrationVersions("sqlite")
	if err != nil {
		t.Fatalf("读取 sqlite 迁移: %v", err)
	}
	mysql, err := migrationVersions("mysql")
	if err != nil {
		t.Fatalf("读取 mysql 迁移: %v", err)
	}

	if len(sqlite) == 0 {
		t.Fatal("迁移目录为空")
	}
	if len(sqlite) != len(mysql) {
		t.Fatalf("两侧迁移数量不一致: sqlite=%d mysql=%d", len(sqlite), len(mysql))
	}
	for v, name := range sqlite {
		if _, ok := mysql[v]; !ok {
			t.Fatalf("mysql 缺少版本 %d（sqlite 文件 %s）", v, name)
		}
	}
}

func migrationVersions(dialect string) (map[int]string, error) {
	dir := "migrations/" + dialect
	entries, err := fs.ReadDir(migrationsFS, dir)
	if err != nil {
		return nil, err
	}
	out := make(map[int]string, len(entries))
	for _, e := range entries {
		if e.IsDir() {
			continue
		}
		v, err := parseVersion(e.Name())
		if err != nil {
			return nil, err
		}
		if _, dup := out[v]; dup {
			return nil, fmt.Errorf("版本 %d 重复", v)
		}
		out[v] = e.Name()
	}
	return out, nil
}

func TestParseVersion(t *testing.T) {
	cases := []struct {
		name    string
		want    int
		wantErr bool
	}{
		{"0001_settings.sql", 1, false},
		{"0012_books.sql", 12, false},
		{"settings.sql", 0, true},
		{"0000_zero.sql", 0, true},
		{"abc_x.sql", 0, true},
	}
	for _, c := range cases {
		got, err := parseVersion(c.name)
		if c.wantErr {
			if err == nil {
				t.Fatalf("parseVersion(%q) 应报错", c.name)
			}
			continue
		}
		if err != nil || got != c.want {
			t.Fatalf("parseVersion(%q) = %d, %v；期望 %d", c.name, got, err, c.want)
		}
	}
}
