package core

import (
	"context"
	"crypto/rand"
	"encoding/base64"
	"errors"
	"strings"

	"github.com/hyhdsl/nekolibrary/internal/auth"
	"github.com/hyhdsl/nekolibrary/internal/store"
)

// EnsureBuiltinAdmin 保证存在内置 admin 账号。
//
// 规则：已有 admin 则什么都不做；有历史 alice 则改名为 admin（保留 id 与密码）；
// 否则生成随机密码创建 admin。返回随机密码（仅创建时非空）与动作说明。
func (s *Service) EnsureBuiltinAdmin(ctx context.Context) (password, action string, err error) {
	if _, err := s.store.GetUserByUsername(ctx, "admin"); err == nil {
		return "", "", nil
	}

	if legacy, err := s.store.GetUserByUsername(ctx, "alice"); err == nil {
		if renameErr := s.store.RenameUser(ctx, legacy.ID, "admin"); renameErr != nil {
			return "", "", renameErr
		}
		return "", "renamed alice -> admin", nil
	}

	raw := make([]byte, 12)
	if _, err := rand.Read(raw); err != nil {
		return "", "", err
	}
	pw := base64.RawURLEncoding.EncodeToString(raw)
	hashed, err := auth.HashPassword(pw)
	if err != nil {
		return "", "", err
	}
	if _, err := s.store.CreateUser(ctx, store.User{
		Username:     "admin",
		DisplayName:  "Administrator",
		Role:         RoleAdmin,
		PasswordHash: hashed,
	}); err != nil {
		return "", "", err
	}
	return pw, "created admin", nil
}

var _ = errors.Is
var _ = strings.TrimSpace
