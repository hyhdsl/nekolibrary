package store

import (
	"context"
	"database/sql"
	"errors"
	"fmt"
)

// ErrResourceNotFound 表示书内资源不存在。
var ErrResourceNotFound = errors.New("store: book resource not found")

// Resource 是 EPUB 清单里的一项（章节正文、图片、样式等）。
type Resource struct {
	ID         int64
	BookID     int64
	Href       string
	MediaType  string
	Properties string
	Position   int
}

const resourceColumns = "id, book_id, href, media_type, properties, position"

// ReplaceBookResources 整体替换一本书的资源清单。
func (s *Store) ReplaceBookResources(ctx context.Context, bookID int64, items []Resource) (int, error) {
	if bookID <= 0 {
		return 0, errors.New("store: resource must belong to a book")
	}
	tx, err := s.db.BeginTx(ctx, nil)
	if err != nil {
		return 0, fmt.Errorf("store: begin resources tx: %w", err)
	}
	defer func() { _ = tx.Rollback() }()

	if _, err := tx.ExecContext(ctx, "DELETE FROM book_resources WHERE book_id = ?", bookID); err != nil {
		return 0, fmt.Errorf("store: delete old resources: %w", err)
	}

	stmt, err := tx.PrepareContext(ctx,
		"INSERT INTO book_resources (book_id, href, media_type, properties, position) VALUES (?, ?, ?, ?, ?)")
	if err != nil {
		return 0, fmt.Errorf("store: prepare resource insert: %w", err)
	}
	defer func() { _ = stmt.Close() }()

	for idx, it := range items {
		if it.Href == "" {
			return 0, fmt.Errorf("store: resource href is empty (book=%d index=%d)", bookID, idx)
		}
		if _, err := stmt.ExecContext(ctx, bookID, it.Href, it.MediaType, it.Properties, idx); err != nil {
			return 0, fmt.Errorf("store: insert resource: %w", err)
		}
	}

	if err := tx.Commit(); err != nil {
		return 0, fmt.Errorf("store: commit resources tx: %w", err)
	}
	return len(items), nil
}

// ListBookResources 按清单顺序列出资源。
func (s *Store) ListBookResources(ctx context.Context, bookID int64) ([]Resource, error) {
	rows, err := s.db.QueryContext(ctx,
		"SELECT "+resourceColumns+" FROM book_resources WHERE book_id = ? ORDER BY position", bookID)
	if err != nil {
		return nil, fmt.Errorf("store: list resources: %w", err)
	}
	defer rows.Close()

	var out []Resource
	for rows.Next() {
		r, err := scanResource(rows)
		if err != nil {
			return nil, err
		}
		out = append(out, r)
	}
	return out, rows.Err()
}

// GetBookResource 按 href 精确取一条资源，用于校验资源端点。
func (s *Store) GetBookResource(ctx context.Context, bookID int64, href string) (Resource, error) {
	row := s.db.QueryRowContext(ctx,
		"SELECT "+resourceColumns+" FROM book_resources WHERE book_id = ? AND href = ?", bookID, href)
	r, err := scanResource(row)
	if err != nil {
		if errors.Is(err, sql.ErrNoRows) {
			return Resource{}, fmt.Errorf("%w: book=%d href=%s", ErrResourceNotFound, bookID, href)
		}
		return Resource{}, err
	}
	return r, nil
}

func scanResource(row rowScanner) (Resource, error) {
	var r Resource
	if err := row.Scan(&r.ID, &r.BookID, &r.Href, &r.MediaType, &r.Properties, &r.Position); err != nil {
		return Resource{}, err
	}
	return r, nil
}
