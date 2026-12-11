package store

import (
	"context"
	"database/sql"
	"errors"
	"fmt"
	"time"

	"github.com/hyhdsl/nekolibrary/internal/uuidv7"
)

// ErrSessionNotFound 表示会话不存在或已过期。
var ErrSessionNotFound = errors.New("store: session not found")

// Session 是一次登录产生的服务端会话；库里只存令牌的 SHA-256 摘要。
type Session struct {
	ID        uuidv7.UUID
	UserID    uuidv7.UUID
	TokenHash [32]byte
	UserAgent string
	CreatedAt time.Time
	ExpiresAt time.Time
}

// IsExpired 判断会话是否已过期。
func (s Session) IsExpired(now time.Time) bool { return !s.ExpiresAt.After(now) }

const sessionColumns = "id, user_id, token_hash, user_agent, created_at, expires_at"

// CreateSession 登记一个新会话；ttl 为 0 时默认 30 天。
func (s *Store) CreateSession(ctx context.Context, userID uuidv7.UUID, tokenHash [32]byte,
	userAgent string, ttl time.Duration) (Session, error) {
	if userID.IsZero() {
		return Session{}, errors.New("store: session must belong to a user")
	}
	if tokenHash == ([32]byte{}) {
		return Session{}, errors.New("store: session token hash is required")
	}
	if ttl <= 0 {
		ttl = 30 * 24 * time.Hour
	}

	now := time.Now().Truncate(time.Second)
	expiresAt := now.Add(ttl)
	id := uuidv7.New()

	_, err := s.db.ExecContext(ctx,
		"INSERT INTO sessions (id, user_id, token_hash, user_agent, expires_at) VALUES (?, ?, ?, ?, ?)",
		id.Bytes(), userID.Bytes(), tokenHash[:], userAgent, expiresAt.Unix())
	if err != nil {
		return Session{}, fmt.Errorf("store: create session: %w", err)
	}

	return Session{
		ID:        id,
		UserID:    userID,
		TokenHash: tokenHash,
		UserAgent: userAgent,
		CreatedAt: now,
		ExpiresAt: expiresAt,
	}, nil
}

// GetSessionByTokenHash 按令牌摘要查会话，命中后由调用方判断是否过期。
func (s *Store) GetSessionByTokenHash(ctx context.Context, tokenHash [32]byte) (Session, error) {
	row := s.db.QueryRowContext(ctx, "SELECT "+sessionColumns+" FROM sessions WHERE token_hash = ?", tokenHash[:])

	sess, err := scanSession(row)
	if errors.Is(err, sql.ErrNoRows) {
		return Session{}, ErrSessionNotFound
	}
	return sess, err
}

// DeleteSession 删除一个会话（登出）。
func (s *Store) DeleteSession(ctx context.Context, id uuidv7.UUID) (bool, error) {
	res, err := s.db.ExecContext(ctx, "DELETE FROM sessions WHERE id = ?", id.Bytes())
	if err != nil {
		return false, fmt.Errorf("store: delete session: %w", err)
	}
	n, err := res.RowsAffected()
	if err != nil {
		return false, fmt.Errorf("store: delete session: rows affected unavailable: %w", err)
	}
	return n > 0, nil
}

// DeleteUserSessions 让某用户全部会话失效，返回删除条数。
func (s *Store) DeleteUserSessions(ctx context.Context, userID uuidv7.UUID) (int64, error) {
	res, err := s.db.ExecContext(ctx, "DELETE FROM sessions WHERE user_id = ?", userID.Bytes())
	if err != nil {
		return 0, fmt.Errorf("store: purge user sessions: %w", err)
	}
	return res.RowsAffected()
}

// PurgeExpiredSessions 清理已过期会话，返回删除条数。
func (s *Store) PurgeExpiredSessions(ctx context.Context) (int64, error) {
	stmt := "DELETE FROM sessions WHERE expires_at < " + s.dialect.NowExpr()
	res, err := s.db.ExecContext(ctx, stmt)
	if err != nil {
		return 0, fmt.Errorf("store: purge expired sessions: %w", err)
	}
	return res.RowsAffected()
}

func scanSession(row rowScanner) (Session, error) {
	var (
		sess            Session
		rawID, rawUser  []byte
		rawToken        []byte
		created, expiry int64
	)
	err := row.Scan(&rawID, &rawUser, &rawToken, &sess.UserAgent, &created, &expiry)
	if err != nil {
		if errors.Is(err, sql.ErrNoRows) {
			return Session{}, err
		}
		return Session{}, fmt.Errorf("store: scan session: %w", err)
	}

	if sess.ID, err = uuidv7.FromBytes(rawID); err != nil {
		return Session{}, fmt.Errorf("store: corrupt session id: %w", err)
	}
	if sess.UserID, err = uuidv7.FromBytes(rawUser); err != nil {
		return Session{}, fmt.Errorf("store: corrupt session user id: %w", err)
	}
	if len(rawToken) != 32 {
		return Session{}, fmt.Errorf("store: invalid session token hash length: %d", len(rawToken))
	}
	copy(sess.TokenHash[:], rawToken)
	sess.CreatedAt = time.Unix(created, 0)
	sess.ExpiresAt = time.Unix(expiry, 0)
	return sess, nil
}

// ListSessionsByUser 列出某用户的全部会话，最近的在前。
func (s *Store) ListSessionsByUser(ctx context.Context, userID uuidv7.UUID) ([]Session, error) {
	rows, err := s.db.QueryContext(ctx,
		"SELECT "+sessionColumns+" FROM sessions WHERE user_id = ? ORDER BY created_at DESC", userID.Bytes())
	if err != nil {
		return nil, fmt.Errorf("store: list user sessions: %w", err)
	}
	defer rows.Close()

	var out []Session
	for rows.Next() {
		sess, err := scanSession(rows)
		if err != nil {
			return nil, err
		}
		out = append(out, sess)
	}
	return out, rows.Err()
}

// DeleteUserSessionByID 只删除属于该用户的会话，避免越权踢人。
func (s *Store) DeleteUserSessionByID(ctx context.Context, userID, sessionID uuidv7.UUID) (bool, error) {
	res, err := s.db.ExecContext(ctx,
		"DELETE FROM sessions WHERE id = ? AND user_id = ?", sessionID.Bytes(), userID.Bytes())
	if err != nil {
		return false, fmt.Errorf("store: delete user session: %w", err)
	}
	n, err := res.RowsAffected()
	if err != nil {
		return false, fmt.Errorf("store: delete user session: rows affected unavailable: %w", err)
	}
	return n > 0, nil
}
