package store

import (
	"context"
	"fmt"
	"strings"
	"time"

	"github.com/hyhdsl/nekolibrary/internal/uuidv7"
)

// RenameUser 修改用户名（内置账号迁移等场景）。
func (s *Store) RenameUser(ctx context.Context, id uuidv7.UUID, username string) error {
	username = strings.TrimSpace(username)
	if username == "" {
		return fmt.Errorf("store: username is required")
	}
	_, err := s.db.ExecContext(ctx,
		"UPDATE users SET username = ?, updated_at = ? WHERE id = ?",
		username, time.Now().Unix(), id.Bytes())
	if err != nil {
		return fmt.Errorf("store: rename user: %w", err)
	}
	return nil
}
