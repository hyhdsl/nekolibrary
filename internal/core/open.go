package core

import (
	"context"

	"github.com/hyhdsl/nekolibrary/internal/store"
)

// OpenOptions 是打开 Service 所需的配置，全部为基本类型，避免上层依赖 store。
type OpenOptions struct {
	Driver       string
	DSN          string
	Path         string
	MaxOpenConns int
	// LibraryRoot 是用户提供的书库根目录。
	LibraryRoot string
	// DataDir 存应用数据（封面等派生文件）。
	DataDir string
}

// Open 建立数据库连接并返回 Service；上层因此不必直接依赖 store。
func Open(ctx context.Context, opts OpenOptions) (*Service, error) {
	st, err := store.Open(ctx, store.Config{
		Driver:       opts.Driver,
		DSN:          opts.DSN,
		Path:         opts.Path,
		MaxOpenConns: opts.MaxOpenConns,
	})
	if err != nil {
		return nil, err
	}
	return New(st, Options{LibraryRoot: opts.LibraryRoot, DataDir: opts.DataDir}), nil
}

// Close 关闭底层连接。
func (s *Service) Close() error {
	if s.store == nil {
		return nil
	}
	return s.store.Close()
}
