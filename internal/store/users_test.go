package store

import (
	"context"
	"errors"
	"testing"
	"time"

	"github.com/hyhdsl/nekolibrary/internal/auth"
	"github.com/hyhdsl/nekolibrary/internal/uuidv7"
)

func hashForTest(t *testing.T, password string) string {
	t.Helper()
	h, err := auth.HashPasswordWith(password, auth.Params{
		Memory: 8 * 1024, Iterations: 1, Parallelism: 1, SaltLength: 16, KeyLength: 32,
	})
	if err != nil {
		t.Fatalf("HashPasswordWith: %v", err)
	}
	return h
}

func TestUsersCRUD(t *testing.T) {
	ctx := context.Background()
	s := openMigratedStore(t)

	id, err := s.CreateUser(ctx, User{
		Username:     "alice",
		DisplayName:  "爱丽丝",
		Email:        "alice@example.com",
		Role:         RoleAdmin,
		PasswordHash: hashForTest(t, "pw"),
	})
	if err != nil {
		t.Fatalf("CreateUser: %v", err)
	}
	if id.Version() != 7 {
		t.Fatalf("用户 id 应为 UUIDv7，实际版本 %d", id.Version())
	}

	byID, err := s.GetUserByID(ctx, id)
	if err != nil {
		t.Fatalf("GetUserByID: %v", err)
	}
	if byID.Username != "alice" || byID.Role != RoleAdmin || !byID.IsActive {
		t.Fatalf("GetUserByID = %+v", byID)
	}

	byName, err := s.GetUserByUsername(ctx, "alice")
	if err != nil {
		t.Fatalf("GetUserByUsername: %v", err)
	}
	if byName.ID != id {
		t.Fatal("按用户名查到的 id 不一致")
	}

	users, err := s.ListUsers(ctx, 10, 0)
	if err != nil {
		t.Fatalf("ListUsers: %v", err)
	}
	if len(users) != 1 {
		t.Fatalf("用户数 = %d，期望 1", len(users))
	}

	if err := s.UpdateUserProfile(ctx, id, "Alice", "a@example.com"); err != nil {
		t.Fatalf("UpdateUserProfile: %v", err)
	}
	if err := s.UpdateUserPassword(ctx, id, hashForTest(t, "new-pw")); err != nil {
		t.Fatalf("UpdateUserPassword: %v", err)
	}
	if err := s.SetUserRole(ctx, id, RoleUser); err != nil {
		t.Fatalf("SetUserRole: %v", err)
	}
	if err := s.SetUserActive(ctx, id, false); err != nil {
		t.Fatalf("SetUserActive: %v", err)
	}
	if err := s.TouchLastLogin(ctx, id); err != nil {
		t.Fatalf("TouchLastLogin: %v", err)
	}

	got, err := s.GetUserByID(ctx, id)
	if err != nil {
		t.Fatalf("更新后 GetUserByID: %v", err)
	}
	if got.DisplayName != "Alice" || got.Role != RoleUser || got.IsActive {
		t.Fatalf("更新未生效: %+v", got)
	}
	if got.LastLoginAt.IsZero() {
		t.Fatal("last_login_at 未更新")
	}
}

func TestUsersValidation(t *testing.T) {
	ctx := context.Background()
	s := openMigratedStore(t)

	if _, err := s.CreateUser(ctx, User{Username: "", PasswordHash: "x"}); err == nil {
		t.Fatal("空用户名应被拒绝")
	}
	if _, err := s.CreateUser(ctx, User{Username: "bob", PasswordHash: ""}); err == nil {
		t.Fatal("空密码哈希应被拒绝")
	}
	if _, err := s.CreateUser(ctx, User{Username: "bob", PasswordHash: "x", Role: "root"}); !errors.Is(err, ErrInvalidRole) {
		t.Fatalf("非法角色错误 = %v，期望 ErrInvalidRole", err)
	}

	if _, err := s.CreateUser(ctx, User{Username: "bob", PasswordHash: "x"}); err != nil {
		t.Fatalf("CreateUser: %v", err)
	}
	if _, err := s.CreateUser(ctx, User{Username: "bob", PasswordHash: "y"}); !errors.Is(err, ErrDuplicateUsername) {
		t.Fatalf("重复用户名错误 = %v，期望 ErrDuplicateUsername", err)
	}

	if _, err := s.GetUserByUsername(ctx, "nobody"); !errors.Is(err, ErrUserNotFound) {
		t.Fatalf("查不存在用户错误 = %v，期望 ErrUserNotFound", err)
	}
}

func TestAdminCountAndDeleteCascade(t *testing.T) {
	ctx := context.Background()
	s := openMigratedStore(t)

	adminID, err := s.CreateUser(ctx, User{Username: "root", PasswordHash: "x", Role: RoleAdmin})
	if err != nil {
		t.Fatalf("CreateUser admin: %v", err)
	}
	if _, err := s.CreateUser(ctx, User{Username: "carol", PasswordHash: "x"}); err != nil {
		t.Fatalf("CreateUser user: %v", err)
	}

	n, err := s.CountAdmins(ctx)
	if err != nil {
		t.Fatalf("CountAdmins: %v", err)
	}
	if n != 1 {
		t.Fatalf("管理员数 = %d，期望 1", n)
	}

	tokenHash := auth.HashToken("token-for-root")
	sess, err := s.CreateSession(ctx, adminID, tokenHash, "test-agent", time.Hour)
	if err != nil {
		t.Fatalf("CreateSession: %v", err)
	}
	if err := s.SetUserSetting(ctx, adminID, "reader.font_size", "18"); err != nil {
		t.Fatalf("SetUserSetting: %v", err)
	}

	if _, err := s.DeleteUser(ctx, adminID); err != nil {
		t.Fatalf("DeleteUser: %v", err)
	}

	if _, err := s.GetSessionByTokenHash(ctx, tokenHash); !errors.Is(err, ErrSessionNotFound) {
		t.Fatalf("删用户后会话仍存在: %v（会话 id %s）", err, sess.ID)
	}
	if _, err := s.GetUserSetting(ctx, adminID, "reader.font_size"); !errors.Is(err, ErrUserSettingNotFound) {
		t.Fatalf("删用户后个人设置仍存在: %v", err)
	}
}

func TestSessions(t *testing.T) {
	ctx := context.Background()
	s := openMigratedStore(t)

	userID, err := s.CreateUser(ctx, User{Username: "dave", PasswordHash: "x"})
	if err != nil {
		t.Fatalf("CreateUser: %v", err)
	}

	tokenHash := auth.HashToken("dave-token")
	sess, err := s.CreateSession(ctx, userID, tokenHash, "curl/8", time.Hour)
	if err != nil {
		t.Fatalf("CreateSession: %v", err)
	}
	if sess.IsExpired(time.Now()) {
		t.Fatal("新建会话不应已过期")
	}

	got, err := s.GetSessionByTokenHash(ctx, tokenHash)
	if err != nil {
		t.Fatalf("GetSessionByTokenHash: %v", err)
	}
	if got.ID != sess.ID || got.UserID != userID {
		t.Fatalf("会话内容不一致: %+v", got)
	}

	// 手工插入一条过期会话，验证清理
	expiredHash := auth.HashToken("expired")
	if _, err := s.DB().ExecContext(ctx,
		"INSERT INTO sessions (id, user_id, token_hash, expires_at) VALUES (?, ?, ?, ?)",
		uuidv7.New().Bytes(), userID.Bytes(), expiredHash[:], time.Now().Add(-time.Hour).Unix(),
	); err != nil {
		t.Fatalf("插入过期会话: %v", err)
	}
	removed, err := s.PurgeExpiredSessions(ctx)
	if err != nil {
		t.Fatalf("PurgeExpiredSessions: %v", err)
	}
	if removed != 1 {
		t.Fatalf("清理条数 = %d，期望 1", removed)
	}

	ok, err := s.DeleteSession(ctx, sess.ID)
	if err != nil || !ok {
		t.Fatalf("DeleteSession = %v, %v", ok, err)
	}
	if _, err := s.GetSessionByTokenHash(ctx, tokenHash); !errors.Is(err, ErrSessionNotFound) {
		t.Fatalf("删除后仍能查到会话: %v", err)
	}
}

func TestUserSettings(t *testing.T) {
	ctx := context.Background()
	s := openMigratedStore(t)

	userID, err := s.CreateUser(ctx, User{Username: "erin", PasswordHash: "x"})
	if err != nil {
		t.Fatalf("CreateUser: %v", err)
	}

	if err := s.SetUserSetting(ctx, userID, "reader.theme", "dark"); err != nil {
		t.Fatalf("SetUserSetting: %v", err)
	}
	if err := s.SetUserSetting(ctx, userID, "reader.theme", "sepia"); err != nil {
		t.Fatalf("覆盖 SetUserSetting: %v", err)
	}
	if err := s.SetUserSetting(ctx, userID, "reader.font_size", "18"); err != nil {
		t.Fatalf("SetUserSetting: %v", err)
	}

	one, err := s.GetUserSetting(ctx, userID, "reader.theme")
	if err != nil {
		t.Fatalf("GetUserSetting: %v", err)
	}
	if one.Value != "sepia" {
		t.Fatalf("个人设置值 = %q，期望 sepia", one.Value)
	}

	all, err := s.ListUserSettings(ctx, userID)
	if err != nil {
		t.Fatalf("ListUserSettings: %v", err)
	}
	if len(all) != 2 {
		t.Fatalf("个人设置条数 = %d，期望 2", len(all))
	}

	ok, err := s.DeleteUserSetting(ctx, userID, "reader.theme")
	if err != nil || !ok {
		t.Fatalf("DeleteUserSetting = %v, %v", ok, err)
	}
	if _, err := s.GetUserSetting(ctx, userID, "reader.theme"); !errors.Is(err, ErrUserSettingNotFound) {
		t.Fatalf("删除后仍能读到: %v", err)
	}
}
