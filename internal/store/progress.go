package store

import (
	"context"
	"database/sql"
	"errors"
	"fmt"
	"time"

	"github.com/hyhdsl/nekolibrary/internal/uuidv7"
)

// ErrProgressNotFound 表示该用户在这本书上还没有进度。
var ErrProgressNotFound = errors.New("store: progress not found")

// Progress 是某用户在某本书上的最新阅读位置。
//
// 定位方式是「章节 id + 章节内字符偏移」，再附一个千分比用于跨版本回填；
// ChapterID 为 nil 表示尚未定位到具体章节（例如刚打开封面页）。
type Progress struct {
	UserID          uuidv7.UUID
	BookID          int64
	ChapterID       *int64
	CharOffset      int
	PercentPermille int
	UpdatedAt       time.Time
}

// Percent 返回 0-1 的阅读百分比。
func (p Progress) Percent() float64 { return float64(p.PercentPermille) / 1000 }

// SetProgress 写入或覆盖某用户在某本书上的进度。
func (s *Store) SetProgress(ctx context.Context, p Progress) error {
	if p.UserID.IsZero() {
		return errors.New("store: progress must belong to a user")
	}
	if p.BookID <= 0 {
		return errors.New("store: progress must belong to a book")
	}
	if p.CharOffset < 0 {
		return errors.New("store: char offset must be non-negative")
	}
	if p.PercentPermille < 0 || p.PercentPermille > 1000 {
		return fmt.Errorf("store: percent permille must be 0-1000, got %d", p.PercentPermille)
	}

	_, err := s.db.ExecContext(ctx, s.dialect.ProgressUpsertSQL(),
		p.UserID.Bytes(), p.BookID, p.ChapterID, p.CharOffset, p.PercentPermille)
	if err != nil {
		return fmt.Errorf("store: write progress: %w", err)
	}
	return nil
}

// GetProgress 读取某用户在某本书上的进度。
func (s *Store) GetProgress(ctx context.Context, userID uuidv7.UUID, bookID int64) (Progress, error) {
	row := s.db.QueryRowContext(ctx,
		"SELECT user_id, book_id, chapter_id, char_offset, percent_permille, updated_at "+
			"FROM reading_progress WHERE user_id = ? AND book_id = ?", userID.Bytes(), bookID)
	return scanProgress(row)
}

// ListProgressByUser 按最近阅读时间倒序列出某用户的全部进度，用于「继续阅读」。
func (s *Store) ListProgressByUser(ctx context.Context, userID uuidv7.UUID) ([]Progress, error) {
	rows, err := s.db.QueryContext(ctx,
		"SELECT user_id, book_id, chapter_id, char_offset, percent_permille, updated_at "+
			"FROM reading_progress WHERE user_id = ? ORDER BY updated_at DESC, book_id DESC", userID.Bytes())
	if err != nil {
		return nil, fmt.Errorf("store: list progress: %w", err)
	}
	defer rows.Close()

	var out []Progress
	for rows.Next() {
		p, err := scanProgress(rows)
		if err != nil {
			return nil, err
		}
		out = append(out, p)
	}
	return out, rows.Err()
}

// DeleteProgress 删除某用户在某本书上的进度。
func (s *Store) DeleteProgress(ctx context.Context, userID uuidv7.UUID, bookID int64) (bool, error) {
	res, err := s.db.ExecContext(ctx,
		"DELETE FROM reading_progress WHERE user_id = ? AND book_id = ?", userID.Bytes(), bookID)
	if err != nil {
		return false, fmt.Errorf("store: delete progress: %w", err)
	}
	n, err := res.RowsAffected()
	if err != nil {
		return false, fmt.Errorf("store: delete progress: rows affected unavailable: %w", err)
	}
	return n > 0, nil
}

func scanProgress(row rowScanner) (Progress, error) {
	var (
		p       Progress
		rawUser []byte
		chapter sql.NullInt64
		updated int64
	)
	err := row.Scan(&rawUser, &p.BookID, &chapter, &p.CharOffset, &p.PercentPermille, &updated)
	if errors.Is(err, sql.ErrNoRows) {
		return Progress{}, ErrProgressNotFound
	}
	if err != nil {
		return Progress{}, fmt.Errorf("store: scan progress: %w", err)
	}

	p.UserID, err = uuidv7.FromBytes(rawUser)
	if err != nil {
		return Progress{}, fmt.Errorf("store: corrupt progress user id: %w", err)
	}
	if chapter.Valid {
		id := chapter.Int64
		p.ChapterID = &id
	}
	p.UpdatedAt = time.Unix(updated, 0)
	return p, nil
}
