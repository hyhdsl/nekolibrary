package store

import (
	"context"
	"database/sql"
	"errors"
	"fmt"
	"time"
)

// ErrSettingNotFound 表示查询的设置项不存在。
var ErrSettingNotFound = errors.New("store: setting not found")

// Setting 是每套部署自己的键值配置，避免把运行时参数写死在代码里。
type Setting struct {
	Name      string
	Value     string
	UpdatedAt time.Time
}

// SetSetting 写入或覆盖一个设置项。
func (s *Store) SetSetting(ctx context.Context, name, value string) error {
	if name == "" {
		return errors.New("store: setting name is required")
	}
	if _, err := s.db.ExecContext(ctx, s.dialect.SettingUpsertSQL(), name, value); err != nil {
		return fmt.Errorf("store: write setting %q: %w", name, err)
	}
	return nil
}

// GetSetting 读取一个设置项，不存在时返回 ErrSettingNotFound。
func (s *Store) GetSetting(ctx context.Context, name string) (Setting, error) {
	row := s.db.QueryRowContext(ctx,
		"SELECT name, value, updated_at FROM settings WHERE name = "+s.dialect.Placeholder(1), name)

	var (
		out Setting
		ts  int64
	)
	err := row.Scan(&out.Name, &out.Value, &ts)
	if errors.Is(err, sql.ErrNoRows) {
		return Setting{}, fmt.Errorf("%w: %s", ErrSettingNotFound, name)
	}
	if err != nil {
		return Setting{}, fmt.Errorf("store: read setting %q: %w", name, err)
	}
	out.UpdatedAt = time.Unix(ts, 0)
	return out, nil
}

// ListSettings 返回全部设置项，按名称排序。
func (s *Store) ListSettings(ctx context.Context) ([]Setting, error) {
	rows, err := s.db.QueryContext(ctx, "SELECT name, value, updated_at FROM settings ORDER BY name")
	if err != nil {
		return nil, fmt.Errorf("store: list settings: %w", err)
	}
	defer rows.Close()

	var out []Setting
	for rows.Next() {
		var (
			item Setting
			ts   int64
		)
		if err := rows.Scan(&item.Name, &item.Value, &ts); err != nil {
			return nil, fmt.Errorf("store: scan setting: %w", err)
		}
		item.UpdatedAt = time.Unix(ts, 0)
		out = append(out, item)
	}
	return out, rows.Err()
}

// DeleteSetting 删除一个设置项，返回是否真的删掉了。
func (s *Store) DeleteSetting(ctx context.Context, name string) (bool, error) {
	res, err := s.db.ExecContext(ctx,
		"DELETE FROM settings WHERE name = "+s.dialect.Placeholder(1), name)
	if err != nil {
		return false, fmt.Errorf("store: delete setting %q: %w", name, err)
	}
	n, err := res.RowsAffected()
	if err != nil {
		return false, fmt.Errorf("store: delete setting %q: rows affected unavailable: %w", name, err)
	}
	return n > 0, nil
}
