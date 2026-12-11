package store

import (
	"context"
	"errors"
	"fmt"
	"strings"
	"time"
)

// BookOverrideFields 是允许用户覆盖的字段。
var BookOverrideFields = []string{"title", "author", "language", "identifier", "description"}

// BookOverride 是用户对某本书某字段的显式覆盖。
type BookOverride struct {
	BookID    int64
	Field     string
	Value     string
	UpdatedAt time.Time
}

func validOverrideField(field string) bool {
	for _, f := range BookOverrideFields {
		if f == field {
			return true
		}
	}
	return false
}

// SetBookOverride 写入或覆盖用户值；空值同样视为显式意图。
func (s *Store) SetBookOverride(ctx context.Context, bookID int64, field, value string) error {
	if bookID <= 0 {
		return errors.New("store: override requires a valid book id")
	}
	if !validOverrideField(field) {
		return fmt.Errorf("store: unknown override field %q", field)
	}
	if _, err := s.db.ExecContext(ctx, s.dialect.BookOverrideUpsertSQL(), bookID, field, value); err != nil {
		return fmt.Errorf("store: write book override %s: %w", field, err)
	}
	return nil
}

// DeleteBookOverride 删除某字段的覆盖，回退到解析值。
func (s *Store) DeleteBookOverride(ctx context.Context, bookID int64, field string) (bool, error) {
	res, err := s.db.ExecContext(ctx,
		"DELETE FROM book_overrides WHERE book_id = ? AND field = ?", bookID, field)
	if err != nil {
		return false, fmt.Errorf("store: delete book override %s: %w", field, err)
	}
	n, err := res.RowsAffected()
	if err != nil {
		return false, fmt.Errorf("store: delete book override %s: rows affected unavailable: %w", field, err)
	}
	return n > 0, nil
}

// ListBookOverrides 返回一本书的全部覆盖。
func (s *Store) ListBookOverrides(ctx context.Context, bookID int64) (map[string]string, error) {
	rows, err := s.db.QueryContext(ctx,
		"SELECT field, value FROM book_overrides WHERE book_id = ?", bookID)
	if err != nil {
		return nil, fmt.Errorf("store: list book overrides: %w", err)
	}
	defer rows.Close()

	out := map[string]string{}
	for rows.Next() {
		var field, value string
		if err := rows.Scan(&field, &value); err != nil {
			return nil, fmt.Errorf("store: scan book override: %w", err)
		}
		out[field] = value
	}
	return out, rows.Err()
}

// ListBookOverridesBatch 批量取多本书的覆盖，避免列表页 N+1。
func (s *Store) ListBookOverridesBatch(ctx context.Context, bookIDs []int64) (map[int64]map[string]string, error) {
	out := make(map[int64]map[string]string, len(bookIDs))
	if len(bookIDs) == 0 {
		return out, nil
	}

	placeholders := make([]string, 0, len(bookIDs))
	args := make([]any, 0, len(bookIDs))
	for i, id := range bookIDs {
		placeholders = append(placeholders, s.dialect.Placeholder(i+1))
		args = append(args, id)
	}

	query := "SELECT book_id, field, value FROM book_overrides WHERE book_id IN (" +
		strings.Join(placeholders, ", ") + ")"

	rows, err := s.db.QueryContext(ctx, query, args...)
	if err != nil {
		return nil, fmt.Errorf("store: list book overrides batch: %w", err)
	}
	defer rows.Close()

	for rows.Next() {
		var (
			bookID int64
			field  string
			value  string
		)
		if err := rows.Scan(&bookID, &field, &value); err != nil {
			return nil, fmt.Errorf("store: scan book override: %w", err)
		}
		if out[bookID] == nil {
			out[bookID] = map[string]string{}
		}
		out[bookID][field] = value
	}
	return out, rows.Err()
}
