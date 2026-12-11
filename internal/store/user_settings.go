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
var ErrUserSettingNotFound = errors.New("store: 个人设置项不存在")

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
		return errors.New("store: 个人设置必须归属用户")
	}
	if strings.TrimSpace(name) == "" {
		return errors.New("store: 设置项名称不能为空")
	}

	_, err := s.db.ExecContext(ctx, s.dialect.UserSettingUpsertSQL(), userID.Bytes(), name, value)
	if err != nil {
		return fmt.Errorf("store: 写入个人设置 %q 失败: %w", name, err)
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
		return UserSetting{}, fmt.Errorf("store: 读取个人设置 %q 失败: %w", name, err)
	}

	out.UserID, err = uuidv7.FromBytes(rawUID)
	if err != nil {
		return UserSetting{}, fmt.Errorf("store: 个人设置用户 id 损坏: %w", err)
	}
	out.UpdatedAt = time.Unix(updated, 0)
	return out, nil
}

// ListUserSettings 列出某个用户的全部设置项，按名称排序。
func (s *Store) ListUserSettings(ctx context.Context, userID uuidv7.UUID) ([]UserSetting, error) {
	rows, err := s.db.QueryContext(ctx,
		"SELECT user_id, name, value, updated_at FROM user_settings WHERE user_id = ? ORDER BY name", userID.Bytes())
	if err != nil {
		return nil, fmt.Errorf("store: 列出个人设置失败: %w", err)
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
			return nil, fmt.Errorf("store: 解析个人设置失败: %w", err)
		}
		item.UserID, err = uuidv7.FromBytes(rawUID)
		if err != nil {
			return nil, fmt.Errorf("store: 个人设置用户 id 损坏: %w", err)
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
		return false, fmt.Errorf("store: 删除个人设置 %q 失败: %w", name, err)
	}
	n, err := res.RowsAffected()
	if err != nil {
		return false, fmt.Errorf("store: 删除个人设置后无法读取影响行数: %w", err)
	}
	return n > 0, nil
}
