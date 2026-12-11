// Package store 提供数据库连接、方言适配与迁移能力。
//
// SQLite 是默认后端，MySQL 作为备用；两者共用同一套仓储代码。
package store

import (
	"context"
	"database/sql"
	"errors"
	"fmt"

	// 注册驱动：SQLite 用纯 Go 实现，无需 cgo。
	_ "github.com/go-sql-driver/mysql"
	_ "modernc.org/sqlite"
)

// ErrUnsupportedDialect 表示配置了未实现的数据库方言。
var ErrUnsupportedDialect = errors.New("store: unsupported dialect")

// Store 持有连接池与方言。
type Store struct {
	db      *sql.DB
	dialect Dialect
}

// Open 建立连接并做一次 Ping。
func Open(ctx context.Context, cfg Config) (*Store, error) {
	cfg, err := cfg.normalized()
	if err != nil {
		return nil, err
	}

	d, err := newDialect(cfg)
	if err != nil {
		return nil, err
	}

	db, err := sql.Open(d.DriverName(), d.DSN())
	if err != nil {
		return nil, fmt.Errorf("store: open %s: %w", d.Name(), err)
	}

	if cfg.MaxOpenConns > 0 {
		db.SetMaxOpenConns(cfg.MaxOpenConns)
	}
	// SQLite 单文件写入，连接数收紧可减少锁竞争。
	if d.Name() == "sqlite" && cfg.MaxOpenConns == 0 {
		db.SetMaxOpenConns(1)
	}

	if err := db.PingContext(ctx); err != nil {
		_ = db.Close()
		return nil, fmt.Errorf("store: connect %s: %w", d.Name(), err)
	}

	return &Store{db: db, dialect: d}, nil
}

// Dialect 返回当前方言，便于上层判断或调试。
func (s *Store) Dialect() Dialect { return s.dialect }

// DB 暴露底层连接池，供事务与自定义查询使用。
func (s *Store) DB() *sql.DB { return s.db }

// Close 关闭连接池。
func (s *Store) Close() error { return s.db.Close() }
