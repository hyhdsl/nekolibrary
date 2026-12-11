package store

import (
	"context"
	"fmt"
)

// statsTables 是体检时统计行数的表。
var statsTables = []string{
	"books", "book_files", "chapters", "reading_progress",
	"users", "sessions", "settings", "user_settings", "schema_migrations",
}

// Stats 返回各业务表的行数。
func (s *Store) Stats(ctx context.Context) (map[string]int, error) {
	out := make(map[string]int, len(statsTables))
	for _, table := range statsTables {
		var n int
		// 表名来自固定清单，不接受外部输入
		if err := s.db.QueryRowContext(ctx, "SELECT COUNT(*) FROM "+table).Scan(&n); err != nil {
			return nil, fmt.Errorf("store: count %s: %w", table, err)
		}
		out[table] = n
	}
	return out, nil
}

// DataFile 返回 SQLite 数据文件路径；其他后端返回 false。
func (s *Store) DataFile() (string, bool) {
	d, ok := s.dialect.(interface{ DataFile() (string, bool) })
	if !ok {
		return "", false
	}
	return d.DataFile()
}
