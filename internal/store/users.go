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

// Role 是用户角色。单租户下只有管理员与普通用户两种。
type Role string

const (
	// RoleAdmin 可管理书籍与用户。
	RoleAdmin Role = "admin"
	// RoleUser 只能阅读与管理自己的数据。
	RoleUser Role = "user"
)

// Valid 判断角色是否合法。
func (r Role) Valid() bool { return r == RoleAdmin || r == RoleUser }

var (
	// ErrUserNotFound 表示用户不存在。
	ErrUserNotFound = errors.New("store: user not found")
	// ErrDuplicateUsername 表示用户名已被占用。
	ErrDuplicateUsername = errors.New("store: username already exists")
	// ErrInvalidRole 表示角色取值非法。
	ErrInvalidRole = errors.New("store: invalid user role")
)

// User 是一个账号。管理员与普通用户同表，靠 Role 区分。
type User struct {
	ID           uuidv7.UUID
	Username     string
	DisplayName  string
	Email        string
	Role         Role
	PasswordHash string
	IsActive     bool
	CreatedAt    time.Time
	UpdatedAt    time.Time
	LastLoginAt  time.Time
}

const userColumns = "id, username, display_name, email, role, password_hash, is_active, created_at, updated_at, last_login_at"

// CreateUser 创建账号，未指定 ID 时生成 UUIDv7；新账号默认启用。
func (s *Store) CreateUser(ctx context.Context, u User) (uuidv7.UUID, error) {
	if strings.TrimSpace(u.Username) == "" {
		return uuidv7.UUID{}, errors.New("store: username is required")
	}
	if u.PasswordHash == "" {
		return uuidv7.UUID{}, errors.New("store: password hash is required")
	}
	if u.Role == "" {
		u.Role = RoleUser
	}
	if !u.Role.Valid() {
		return uuidv7.UUID{}, fmt.Errorf("%w: %s", ErrInvalidRole, u.Role)
	}
	if u.ID.IsZero() {
		u.ID = uuidv7.New()
	}

	_, err := s.db.ExecContext(ctx,
		"INSERT INTO users (id, username, display_name, email, role, password_hash, is_active) VALUES (?, ?, ?, ?, ?, ?, 1)",
		u.ID.Bytes(), u.Username, u.DisplayName, u.Email, string(u.Role), u.PasswordHash)
	if err != nil {
		if isDuplicateKey(err) {
			return uuidv7.UUID{}, fmt.Errorf("%w: %s", ErrDuplicateUsername, u.Username)
		}
		return uuidv7.UUID{}, fmt.Errorf("store: create user: %w", err)
	}
	return u.ID, nil
}

// GetUserByID 按 id 查用户。
func (s *Store) GetUserByID(ctx context.Context, id uuidv7.UUID) (User, error) {
	row := s.db.QueryRowContext(ctx, "SELECT "+userColumns+" FROM users WHERE id = ?", id.Bytes())

	u, err := scanUser(row)
	if errors.Is(err, sql.ErrNoRows) {
		return User{}, fmt.Errorf("%w: %s", ErrUserNotFound, id.String())
	}
	return u, err
}

// GetUserByUsername 按用户名查用户，登录时使用。
func (s *Store) GetUserByUsername(ctx context.Context, username string) (User, error) {
	row := s.db.QueryRowContext(ctx, "SELECT "+userColumns+" FROM users WHERE username = ?", username)

	u, err := scanUser(row)
	if errors.Is(err, sql.ErrNoRows) {
		return User{}, fmt.Errorf("%w: %s", ErrUserNotFound, username)
	}
	return u, err
}

// ListUsers 按创建顺序分页列出用户。
func (s *Store) ListUsers(ctx context.Context, limit, offset int) ([]User, error) {
	if limit <= 0 || limit > 500 {
		limit = 50
	}
	if offset < 0 {
		offset = 0
	}

	rows, err := s.db.QueryContext(ctx,
		"SELECT "+userColumns+" FROM users ORDER BY created_at, id LIMIT ? OFFSET ?", limit, offset)
	if err != nil {
		return nil, fmt.Errorf("store: list users: %w", err)
	}
	defer rows.Close()

	var out []User
	for rows.Next() {
		u, err := scanUser(rows)
		if err != nil {
			return nil, err
		}
		out = append(out, u)
	}
	return out, rows.Err()
}

// UpdateUserProfile 更新昵称与邮箱（用户名与角色另行修改）。
func (s *Store) UpdateUserProfile(ctx context.Context, id uuidv7.UUID, displayName, email string) error {
	stmt := "UPDATE users SET display_name = ?, email = ?, updated_at = " + s.dialect.NowExpr() + " WHERE id = ?"
	return s.execAffectingOne(ctx, stmt, "update user profile", displayName, email, id.Bytes())
}

// UpdateUserPassword 替换密码哈希。
func (s *Store) UpdateUserPassword(ctx context.Context, id uuidv7.UUID, passwordHash string) error {
	if passwordHash == "" {
		return errors.New("store: password hash is required")
	}
	stmt := "UPDATE users SET password_hash = ?, updated_at = " + s.dialect.NowExpr() + " WHERE id = ?"
	return s.execAffectingOne(ctx, stmt, "update password", passwordHash, id.Bytes())
}

// SetUserRole 修改角色。
func (s *Store) SetUserRole(ctx context.Context, id uuidv7.UUID, role Role) error {
	if !role.Valid() {
		return fmt.Errorf("%w: %s", ErrInvalidRole, role)
	}
	stmt := "UPDATE users SET role = ?, updated_at = " + s.dialect.NowExpr() + " WHERE id = ?"
	return s.execAffectingOne(ctx, stmt, "update user role", string(role), id.Bytes())
}

// SetUserActive 启用或停用账号。
func (s *Store) SetUserActive(ctx context.Context, id uuidv7.UUID, active bool) error {
	stmt := "UPDATE users SET is_active = ?, updated_at = " + s.dialect.NowExpr() + " WHERE id = ?"
	return s.execAffectingOne(ctx, stmt, "update user status", boolToInt(active), id.Bytes())
}

// TouchLastLogin 记录最近登录时间。
func (s *Store) TouchLastLogin(ctx context.Context, id uuidv7.UUID) error {
	stmt := "UPDATE users SET last_login_at = " + s.dialect.NowExpr() + " WHERE id = ?"
	return s.execAffectingOne(ctx, stmt, "update last login", id.Bytes())
}

// DeleteUser 删除用户；会话与个人设置由外键级联删除。
func (s *Store) DeleteUser(ctx context.Context, id uuidv7.UUID) (bool, error) {
	res, err := s.db.ExecContext(ctx, "DELETE FROM users WHERE id = ?", id.Bytes())
	if err != nil {
		return false, fmt.Errorf("store: delete user: %w", err)
	}
	n, err := res.RowsAffected()
	if err != nil {
		return false, fmt.Errorf("store: delete user: rows affected unavailable: %w", err)
	}
	return n > 0, nil
}

// CountAdmins 返回启用状态的管理员数量，用于避免删掉最后一个管理员。
func (s *Store) CountAdmins(ctx context.Context) (int, error) {
	var n int
	err := s.db.QueryRowContext(ctx,
		"SELECT COUNT(*) FROM users WHERE role = ? AND is_active = 1", string(RoleAdmin)).Scan(&n)
	if err != nil {
		return 0, fmt.Errorf("store: count admins: %w", err)
	}
	return n, nil
}

func (s *Store) execAffectingOne(ctx context.Context, stmt, action string, args ...any) error {
	res, err := s.db.ExecContext(ctx, stmt, args...)
	if err != nil {
		return fmt.Errorf("store: %s: %w", action, err)
	}
	n, err := res.RowsAffected()
	if err != nil {
		return fmt.Errorf("store: %s: rows affected unavailable: %w", action, err)
	}
	if n == 0 {
		return ErrUserNotFound
	}
	return nil
}

func scanUser(row rowScanner) (User, error) {
	var (
		u                          User
		rawID                      []byte
		role                       string
		active                     int
		created, updated, lastSeen int64
	)
	err := row.Scan(&rawID, &u.Username, &u.DisplayName, &u.Email, &role, &u.PasswordHash,
		&active, &created, &updated, &lastSeen)
	if err != nil {
		if errors.Is(err, sql.ErrNoRows) {
			return User{}, err
		}
		return User{}, fmt.Errorf("store: scan user: %w", err)
	}

	id, err := uuidv7.FromBytes(rawID)
	if err != nil {
		return User{}, fmt.Errorf("store: corrupt user id: %w", err)
	}
	u.ID = id
	u.Role = Role(role)
	u.IsActive = active == 1
	u.CreatedAt = time.Unix(created, 0)
	u.UpdatedAt = time.Unix(updated, 0)
	if lastSeen > 0 {
		u.LastLoginAt = time.Unix(lastSeen, 0)
	}
	return u, nil
}

func boolToInt(v bool) int {
	if v {
		return 1
	}
	return 0
}
