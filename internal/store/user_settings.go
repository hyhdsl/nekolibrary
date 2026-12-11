package store

import (
	"context"
	"database/sql"
	"errors"
	"fmt"
	"strings"
	"time"

	"github.com/hyhdsl/nekolibrary/internal/uuidv7"
)

// ErrUserSettingNotFound 表示个人设置项不存在。
var ErrUserSettingNotFound = errors.New("store: user setting not found")

// UserSetting 是某个用户的个人偏好，与全局 settings 分开。
type UserSetting struct {
	UserID    uuidv7.UUID
	Name      string
	Value     string
	UpdatedAt time.Time
}

// SetUserSetting 写入或覆盖某个用户的设置项。
func (s *Store) SetUserSetting(ctx context.Context, userID uuidv7.UUID, name, value string) error {
	if userID.IsZero() {
		return errors.New("store: user setting must belong to a user")
	}
	if strings.TrimSpace(name) == "" {
		return errors.New("store: setting name is required")
	}

	_, err := s.db.ExecContext(ctx, s.dialect.UserSettingUpsertSQL(), userID.Bytes(), name, value)
	if err != nil {
		return fmt.Errorf("store: write user setting %q: %w", name, err)
	}
	return nil
}

// GetUserSetting 读取某个用户的设置项。
func (s *Store) GetUserSetting(ctx context.Context, userID uuidv7.UUID, name string) (UserSetting, error) {
	row := s.db.QueryRowContext(ctx,
		"SELECT user_id, name, value, updated_at FROM user_settings WHERE user_id = ? AND name = ?",
		userID.Bytes(), name)

	var (
		out     UserSetting
		rawUID  []byte
		updated int64
	)
	err := row.Scan(&rawUID, &out.Name, &out.Value, &updated)
	if errors.Is(err, sql.ErrNoRows) {
		return UserSetting{}, fmt.Errorf("%w: %s", ErrUserSettingNotFound, name)
	}
	if err != nil {
		return UserSetting{}, fmt.Errorf("store: read user setting %q: %w", name, err)
	}

	out.UserID, err = uuidv7.FromBytes(rawUID)
	if err != nil {
		return UserSetting{}, fmt.Errorf("store: corrupt user setting user id: %w", err)
	}
	out.UpdatedAt = time.Unix(updated, 0)
	return out, nil
}

// ListUserSettings 列出某个用户的全部设置项，按名称排序。
func (s *Store) ListUserSettings(ctx context.Context, userID uuidv7.UUID) ([]UserSetting, error) {
	rows, err := s.db.QueryContext(ctx,
		"SELECT user_id, name, value, updated_at FROM user_settings WHERE user_id = ? ORDER BY name", userID.Bytes())
	if err != nil {
		return nil, fmt.Errorf("store: list user settings: %w", err)
	}
	defer rows.Close()

	var out []UserSetting
	for rows.Next() {
		var (
			item    UserSetting
			rawUID  []byte
			updated int64
		)
		if err := rows.Scan(&rawUID, &item.Name, &item.Value, &updated); err != nil {
			return nil, fmt.Errorf("store: scan user setting: %w", err)
		}
		item.UserID, err = uuidv7.FromBytes(rawUID)
		if err != nil {
			return nil, fmt.Errorf("store: corrupt user setting user id: %w", err)
		}
		item.UpdatedAt = time.Unix(updated, 0)
		out = append(out, item)
	}
	return out, rows.Err()
}

// DeleteUserSetting 删除某个用户的设置项。
func (s *Store) DeleteUserSetting(ctx context.Context, userID uuidv7.UUID, name string) (bool, error) {
	res, err := s.db.ExecContext(ctx,
		"DELETE FROM user_settings WHERE user_id = ? AND name = ?", userID.Bytes(), name)
	if err != nil {
		return false, fmt.Errorf("store: delete user setting %q: %w", name, err)
	}
	n, err := res.RowsAffected()
	if err != nil {
		return false, fmt.Errorf("store: delete user setting: rows affected unavailable: %w", err)
	}
	return n > 0, nil
}
