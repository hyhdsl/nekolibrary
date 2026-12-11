package store

import (
	"context"
	"errors"
	"path/filepath"
	"testing"
)

func openTestStore(t *testing.T) *Store {
	t.Helper()

	s, err := Open(context.Background(), Config{
		Driver: "sqlite",
		Path:   filepath.Join(t.TempDir(), "nekolibrary.db"),
	})
	if err != nil {
		t.Fatalf("Open sqlite: %v", err)
	}
	t.Cleanup(func() { _ = s.Close() })
	return s
}

func TestMigrateIsIdempotent(t *testing.T) {
	ctx := context.Background()
	s := openTestStore(t)

	applied, err := s.Migrate(ctx)
	if err != nil {
		t.Fatalf("首次 Migrate: %v", err)
	}
	if applied == 0 {
		t.Fatal("首次迁移应至少应用一条")
	}

	again, err := s.Migrate(ctx)
	if err != nil {
		t.Fatalf("重复 Migrate: %v", err)
	}
	if again != 0 {
		t.Fatalf("重复迁移不应再应用，实际 %d", again)
	}

	version, err := s.SchemaVersion(ctx)
	if err != nil {
		t.Fatalf("SchemaVersion: %v", err)
	}
	if version == 0 {
		t.Fatal("迁移后版本号应大于 0")
	}
}

func TestSettingsCRUD(t *testing.T) {
	ctx := context.Background()
	s := openTestStore(t)
	if _, err := s.Migrate(ctx); err != nil {
		t.Fatalf("Migrate: %v", err)
	}

	const key = "library.name"
	if err := s.SetSetting(ctx, key, "Neko Library"); err != nil {
		t.Fatalf("SetSetting: %v", err)
	}

	got, err := s.GetSetting(ctx, key)
	if err != nil {
		t.Fatalf("GetSetting: %v", err)
	}
	if got.Value != "Neko Library" {
		t.Fatalf("GetSetting 值 = %q, 期望 %q", got.Value, "Neko Library")
	}

	if err := s.SetSetting(ctx, key, "Neko Library 2"); err != nil {
		t.Fatalf("覆盖 SetSetting: %v", err)
	}
	all, err := s.ListSettings(ctx)
	if err != nil {
		t.Fatalf("ListSettings: %v", err)
	}
	if len(all) != 1 || all[0].Value != "Neko Library 2" {
		t.Fatalf("ListSettings = %+v, 期望单条且为新值", all)
	}

	ok, err := s.DeleteSetting(ctx, key)
	if err != nil {
		t.Fatalf("DeleteSetting: %v", err)
	}
	if !ok {
		t.Fatal("DeleteSetting 应返回 true")
	}

	_, err = s.GetSetting(ctx, key)
	if !errors.Is(err, ErrSettingNotFound) {
		t.Fatalf("删除后 GetSetting 错误 = %v, 期望 ErrSettingNotFound", err)
	}
}

func TestOpenRejectsBadConfig(t *testing.T) {
	ctx := context.Background()

	if _, err := Open(ctx, Config{Driver: "sqlite"}); err == nil {
		t.Fatal("sqlite 缺少 Path 时应报错")
	}
	if _, err := Open(ctx, Config{Driver: "mysql"}); err == nil {
		t.Fatal("mysql 缺少 DSN 时应报错")
	}
	if _, err := Open(ctx, Config{Driver: "postgres", DSN: "x"}); err == nil {
		t.Fatal("未知方言应报错")
	}
}
