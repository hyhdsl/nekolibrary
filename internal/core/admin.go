package core

import (
	"context"
	"fmt"
	"strings"

	"github.com/hyhdsl/nekolibrary/internal/auth"
	"github.com/hyhdsl/nekolibrary/internal/store"
)

// ErrLastAdmin 表示会移除最后一个启用的管理员。
var ErrLastAdmin = &CodedError{Code: CodeLastAdmin, Msg: "core: cannot remove last admin"}

// ---- 类型别名：让上层（CLI）只依赖 core，不必直接 import store ----

// Book、BookFile、Chapter、User、Setting、Progress、Role 是 store 类型的别名。
type (
	Book        = store.Book
	BookFile    = store.BookFile
	Chapter     = store.Chapter
	User        = store.User
	Setting     = store.Setting
	Progress    = store.Progress
	Role        = store.Role
	UserSetting = store.UserSetting
	Session     = store.Session
)

// 常用角色常量。
const (
	RoleAdmin = store.RoleAdmin
	RoleUser  = store.RoleUser
)

// 常见错误别名，便于上层用 errors.Is 判断。
var (
	ErrSettingNotFound = store.ErrSettingNotFound
	ErrUserNotFound    = store.ErrUserNotFound
	ErrChapterNotFound = store.ErrChapterNotFound
	ErrBookNotFound    = store.ErrBookNotFound
)

// ParseRole 解析命令行传入的角色。
func ParseRole(s string) (Role, error) {
	r := Role(strings.ToLower(strings.TrimSpace(s)))
	if !r.Valid() {
		return "", fmt.Errorf("%w: %s", store.ErrInvalidRole, s)
	}
	return r, nil
}

//---- 运维用例 ----

// Migrate 执行数据库迁移，返回本次应用条数与当前版本。
func (s *Service) Migrate(ctx context.Context) (int, int, error) {
	applied, err := s.store.Migrate(ctx)
	if err != nil {
		return 0, 0, err
	}
	version, err := s.store.SchemaVersion(ctx)
	if err != nil {
		return applied, 0, err
	}
	return applied, version, nil
}

// SchemaVersion 返回当前 schema 版本。
func (s *Service) SchemaVersion(ctx context.Context) (int, error) {
	return s.store.SchemaVersion(ctx)
}

// Ping 检查数据库连通性。
func (s *Service) Ping(ctx context.Context) error {
	var one int
	if err := s.store.DB().QueryRowContext(ctx, "SELECT 1").Scan(&one); err != nil {
		return wrap(CodeDBUnavailable, err, "core: database unavailable")
	}
	return nil
}

//---- 全局设置用例 ----

// ListSettings 列出全局设置。
func (s *Service) ListSettings(ctx context.Context) ([]Setting, error) {
	return s.store.ListSettings(ctx)
}

// GetSetting 读取一个全局设置。
func (s *Service) GetSetting(ctx context.Context, name string) (Setting, error) {
	return s.store.GetSetting(ctx, name)
}

// SetSetting 写入全局设置。
func (s *Service) SetSetting(ctx context.Context, name, value string) error {
	return s.store.SetSetting(ctx, name, value)
}

// DeleteSetting 删除全局设置。
func (s *Service) DeleteSetting(ctx context.Context, name string) (bool, error) {
	return s.store.DeleteSetting(ctx, name)
}

//---- 用户管理用例 ----

// NewUser 是创建用户所需的信息；密码在这里被哈希，明文不落库。
type NewUser struct {
	Username    string
	Password    string
	DisplayName string
	Email       string
	Role        Role
}

// CreateUser 创建账号。
func (s *Service) CreateUser(ctx context.Context, actor Actor, in NewUser) (User, error) {
	if err := requireAdmin(actor); err != nil {
		return User{}, err
	}
	if in.Role == "" {
		in.Role = RoleUser
	}
	if !in.Role.Valid() {
		return User{}, fmt.Errorf("%w: %s", store.ErrInvalidRole, in.Role)
	}

	hashed, err := auth.HashPassword(in.Password)
	if err != nil {
		return User{}, err
	}

	id, err := s.store.CreateUser(ctx, store.User{
		Username:     in.Username,
		DisplayName:  in.DisplayName,
		Email:        in.Email,
		Role:         in.Role,
		PasswordHash: hashed,
	})
	if err != nil {
		return User{}, err
	}
	return s.store.GetUserByID(ctx, id)
}

// ListUsers 列出用户。
func (s *Service) ListUsers(ctx context.Context, actor Actor, limit, offset int) ([]User, error) {
	if err := requireAdmin(actor); err != nil {
		return nil, err
	}
	return s.store.ListUsers(ctx, limit, offset)
}

// FindUser 按用户名查用户。
func (s *Service) FindUser(ctx context.Context, username string) (User, error) {
	return s.store.GetUserByUsername(ctx, username)
}

// SetUserRole 修改角色，并阻止把最后一个启用的管理员降级。
func (s *Service) SetUserRole(ctx context.Context, actor Actor, username string, role Role) (User, error) {
	if err := requireAdmin(actor); err != nil {
		return User{}, err
	}
	if !role.Valid() {
		return User{}, fmt.Errorf("%w: %s", store.ErrInvalidRole, role)
	}

	user, err := s.store.GetUserByUsername(ctx, username)
	if err != nil {
		return User{}, err
	}
	if role != RoleAdmin {
		if err := s.guardLastAdmin(ctx, user); err != nil {
			return User{}, err
		}
	}
	if err := s.store.SetUserRole(ctx, user.ID, role); err != nil {
		return User{}, err
	}
	return s.store.GetUserByID(ctx, user.ID)
}

// SetUserActive 启用或停用账号；停用时注销其全部会话。
func (s *Service) SetUserActive(ctx context.Context, actor Actor, username string, active bool) (User, error) {
	if err := requireAdmin(actor); err != nil {
		return User{}, err
	}
	user, err := s.store.GetUserByUsername(ctx, username)
	if err != nil {
		return User{}, err
	}
	if !active {
		if err := s.guardLastAdmin(ctx, user); err != nil {
			return User{}, err
		}
	}
	if err := s.store.SetUserActive(ctx, user.ID, active); err != nil {
		return User{}, err
	}
	if !active {
		if _, err := s.store.DeleteUserSessions(ctx, user.ID); err != nil {
			return User{}, err
		}
	}
	return s.store.GetUserByID(ctx, user.ID)
}

// DeleteUser 删除账号，并阻止删除最后一个启用的管理员。
func (s *Service) DeleteUser(ctx context.Context, actor Actor, username string) error {
	if err := requireAdmin(actor); err != nil {
		return err
	}
	user, err := s.store.GetUserByUsername(ctx, username)
	if err != nil {
		return err
	}
	if err := s.guardLastAdmin(ctx, user); err != nil {
		return err
	}

	ok, err := s.store.DeleteUser(ctx, user.ID)
	if err != nil {
		return err
	}
	if !ok {
		return store.ErrUserNotFound
	}
	return nil
}

// RevokeUserSessions 让某用户的全部会话失效，返回删除条数。
func (s *Service) RevokeUserSessions(ctx context.Context, actor Actor, username string) (int64, error) {
	if err := requireAdmin(actor); err != nil {
		return 0, err
	}
	user, err := s.store.GetUserByUsername(ctx, username)
	if err != nil {
		return 0, err
	}
	return s.store.DeleteUserSessions(ctx, user.ID)
}

// CountAdmins 返回启用的管理员数量（管理员）。
func (s *Service) CountAdmins(ctx context.Context, actor Actor) (int, error) {
	if err := requireAdmin(actor); err != nil {
		return 0, err
	}
	return s.store.CountAdmins(ctx)
}

func (s *Service) guardLastAdmin(ctx context.Context, user User) error {
	if user.Role != RoleAdmin || !user.IsActive {
		return nil
	}
	n, err := s.store.CountAdmins(ctx)
	if err != nil {
		return err
	}
	if n <= 1 {
		return ErrLastAdmin
	}
	return nil
}

// ListBooks 列出已索引的书，并叠加用户覆盖值。
func (s *Service) ListBooks(ctx context.Context, limit, offset int) ([]Book, error) {
	books, err := s.store.ListBooks(ctx, limit, offset)
	if err != nil {
		return nil, err
	}
	if len(books) == 0 {
		return books, nil
	}

	ids := make([]int64, 0, len(books))
	for _, b := range books {
		ids = append(ids, b.ID)
	}
	all, err := s.store.ListBookOverridesBatch(ctx, ids)
	if err != nil {
		return nil, err
	}
	for i := range books {
		books[i] = applyOverride(books[i], all[books[i].ID])
	}
	return books, nil
}
