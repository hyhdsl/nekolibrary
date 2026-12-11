package store

import (
	"context"
	"os"
	"testing"
	"time"
)

// TestMySQLSettings 只在设置了 NEKOLIBRARY_TEST_MYSQL_DSN 时执行，用于验证备用后端。
func TestMySQLSettings(t *testing.T) {
	dsn := os.Getenv("NEKOLIBRARY_TEST_MYSQL_DSN")
	if dsn == "" {
		t.Skip("未设置 NEKOLIBRARY_TEST_MYSQL_DSN，跳过 MySQL 集成测试")
	}

	ctx := context.Background()
	s, err := Open(ctx, Config{Driver: "mysql", DSN: dsn})
	if err != nil {
		t.Fatalf("Open mysql: %v", err)
	}
	t.Cleanup(func() { _ = s.Close() })

	if _, err := s.Migrate(ctx); err != nil {
		t.Fatalf("Migrate: %v", err)
	}

	key := "integration.test." + time.Now().Format("20060102150405")
	defer func() { _, _ = s.DeleteSetting(context.Background(), key) }()

	if err := s.SetSetting(ctx, key, "v1"); err != nil {
		t.Fatalf("SetSetting: %v", err)
	}
	if err := s.SetSetting(ctx, key, "v2"); err != nil {
		t.Fatalf("覆盖 SetSetting: %v", err)
	}

	got, err := s.GetSetting(ctx, key)
	if err != nil {
		t.Fatalf("GetSetting: %v", err)
	}
	if got.Value != "v2" {
		t.Fatalf("GetSetting = %q, 期望 v2", got.Value)
	}
}
