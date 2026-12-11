package core

import (
	"context"
	"errors"
	"strings"

	"github.com/hyhdsl/nekolibrary/internal/auth"
	"github.com/hyhdsl/nekolibrary/internal/uuidv7"
)

// ErrPasswordMismatch 表示原密码不正确。
var ErrPasswordMismatch = &CodedError{Code: CodePasswordMismatch, Msg: "core: password mismatch"}

// UpdateOwnProfile 让用户修改自己的昵称与邮箱。
func (s *Service) UpdateOwnProfile(ctx context.Context, userID uuidv7.UUID, displayName, email string) (User, error) {
	if userID.IsZero() {
		return User{}, errors.New("core: user required")
	}
	if err := s.store.UpdateUserProfile(ctx, userID, displayName, email); err != nil {
		return User{}, err
	}
	return s.store.GetUserByID(ctx, userID)
}

// ChangeOwnPassword 校验旧密码后更新密码，并注销该用户全部会话。
func (s *Service) ChangeOwnPassword(ctx context.Context, userID uuidv7.UUID, oldPassword, newPassword string) error {
	if userID.IsZero() {
		return errors.New("core: user required")
	}
	if strings.TrimSpace(newPassword) == "" {
		return errors.New("core: new password is required")
	}

	user, err := s.store.GetUserByID(ctx, userID)
	if err != nil {
		return err
	}

	ok, err := auth.VerifyPassword(user.PasswordHash, oldPassword)
	if err != nil {
		return err
	}
	if !ok {
		return ErrPasswordMismatch
	}

	hashed, err := auth.HashPassword(newPassword)
	if err != nil {
		return err
	}
	if err := s.store.UpdateUserPassword(ctx, userID, hashed); err != nil {
		return err
	}
	_, err = s.store.DeleteUserSessions(ctx, userID)
	return err
}

// GetMySetting 读取当前用户的个人设置。
func (s *Service) GetMySetting(ctx context.Context, userID uuidv7.UUID, name string) (UserSetting, error) {
	return s.store.GetUserSetting(ctx, userID, name)
}

// SetMySetting 写入当前用户的个人设置。
func (s *Service) SetMySetting(ctx context.Context, userID uuidv7.UUID, name, value string) error {
	return s.store.SetUserSetting(ctx, userID, name, value)
}

// ListMySettings 列出当前用户的全部个人设置。
func (s *Service) ListMySettings(ctx context.Context, userID uuidv7.UUID) ([]UserSetting, error) {
	return s.store.ListUserSettings(ctx, userID)
}

// DeleteMySetting 删除当前用户的一条个人设置。
func (s *Service) DeleteMySetting(ctx context.Context, userID uuidv7.UUID, name string) (bool, error) {
	return s.store.DeleteUserSetting(ctx, userID, name)
}

// ListMySessions 列出当前用户的会话。
func (s *Service) ListMySessions(ctx context.Context, userID uuidv7.UUID) ([]Session, error) {
	return s.store.ListSessionsByUser(ctx, userID)
}

// RevokeMySession 注销当前用户名下的一个会话。
func (s *Service) RevokeMySession(ctx context.Context, userID, sessionID uuidv7.UUID) (bool, error) {
	return s.store.DeleteUserSessionByID(ctx, userID, sessionID)
}
