package core

import (
	"context"
	"errors"
	"fmt"
	"os"
	"strings"

	"github.com/hyhdsl/nekolibrary/internal/store"
)

// SettingLibraryRoot 是书库根目录的全局设置项。
const SettingLibraryRoot = "library.root"

// LibraryRootPath 返回生效的书库根目录：优先全局设置，否则回退启动配置。
func (s *Service) LibraryRootPath(ctx context.Context) (string, error) {
	item, err := s.store.GetSetting(ctx, SettingLibraryRoot)
	if err == nil {
		if v := strings.TrimSpace(item.Value); v != "" {
			return v, nil
		}
	} else if !errors.Is(err, store.ErrSettingNotFound) {
		return "", err
	}
	return s.root, nil
}

// ConfigRoot 返回启动配置里的书库根目录（未含全局覆盖）。
func (s *Service) ConfigRoot() string { return s.root }

// SetLibraryRootPath 保存书库根目录（管理员）；空串表示恢复默认。
func (s *Service) SetLibraryRootPath(ctx context.Context, actor Actor, path string) (string, error) {
	if err := requireAdmin(actor); err != nil {
		return "", err
	}
	path = strings.TrimSpace(path)
	if path == "" {
		if _, err := s.store.DeleteSetting(ctx, SettingLibraryRoot); err != nil {
			return "", err
		}
		return s.root, nil
	}
	info, err := os.Stat(path)
	if err != nil {
		return "", fmt.Errorf("core: library root unavailable: %w", err)
	}
	if !info.IsDir() {
		return "", fmt.Errorf("core: library root is not a directory: %s", path)
	}
	if err := s.store.SetSetting(ctx, SettingLibraryRoot, path); err != nil {
		return "", err
	}
	return path, nil
}
