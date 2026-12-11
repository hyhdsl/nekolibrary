package store

import (
	"context"
	"database/sql"
	"errors"
	"fmt"
	"time"
)

// ErrChapterNotFound 表示章节不存在。
var ErrChapterNotFound = errors.New("store: chapter not found")

// ErrDuplicateChapterOrdinal 表示同一本书内章节序号重复。
var ErrDuplicateChapterOrdinal = errors.New("store: duplicate chapter ordinal")

// Chapter 是书的目录结构项。正文不入库，只记录定位与顺序。
type Chapter struct {
	ID        int64
	BookID    int64
	Ordinal   int
	Title     string
	Href      string
	Depth     int
	CharCount int
	CreatedAt time.Time
}

const chapterColumns = "id, book_id, ordinal, title, href, depth, char_count, created_at"

// ReplaceChapters 用给定列表整体替换一本书的章节，返回写入条数。
//
// 按 (book_id, ordinal) 做 upsert：同一个序号的章节保留原有 id，
// 这样扫描不会让阅读进度、书签与外部链接失效。
func (s *Store) ReplaceChapters(ctx context.Context, bookID int64, chapters []Chapter) (int, error) {
	if bookID <= 0 {
		return 0, errors.New("store: chapter must belong to a book")
	}

	seen := make(map[int]bool, len(chapters))
	for _, c := range chapters {
		if c.Ordinal < 0 {
			return 0, fmt.Errorf("store: chapter ordinal must be >= 0: %d", c.Ordinal)
		}
		if seen[c.Ordinal] {
			return 0, fmt.Errorf("%w: book=%d ordinal=%d", ErrDuplicateChapterOrdinal, bookID, c.Ordinal)
		}
		seen[c.Ordinal] = true
	}

	tx, err := s.db.BeginTx(ctx, nil)
	if err != nil {
		return 0, fmt.Errorf("store: begin chapters tx: %w", err)
	}
	defer func() { _ = tx.Rollback() }()

	existing := make(map[int]int64, len(chapters))
	rows, err := tx.QueryContext(ctx, "SELECT id, ordinal FROM chapters WHERE book_id = ?", bookID)
	if err != nil {
		return 0, fmt.Errorf("store: list existing chapters: %w", err)
	}
	for rows.Next() {
		var (
			id      int64
			ordinal int
		)
		if err := rows.Scan(&id, &ordinal); err != nil {
			_ = rows.Close()
			return 0, fmt.Errorf("store: scan existing chapter: %w", err)
		}
		existing[ordinal] = id
	}
	if err := rows.Err(); err != nil {
		_ = rows.Close()
		return 0, fmt.Errorf("store: iterate existing chapters: %w", err)
	}
	_ = rows.Close()

	insert, err := tx.PrepareContext(ctx,
		"INSERT INTO chapters (book_id, ordinal, title, href, depth, char_count) VALUES (?, ?, ?, ?, ?, ?)")
	if err != nil {
		return 0, fmt.Errorf("store: prepare chapter insert: %w", err)
	}
	defer func() { _ = insert.Close() }()

	update, err := tx.PrepareContext(ctx,
		"UPDATE chapters SET title = ?, href = ?, depth = ?, char_count = ? WHERE id = ?")
	if err != nil {
		return 0, fmt.Errorf("store: prepare chapter update: %w", err)
	}
	defer func() { _ = update.Close() }()

	for _, c := range chapters {
		if id, ok := existing[c.Ordinal]; ok {
			if _, err := update.ExecContext(ctx, c.Title, c.Href, c.Depth, c.CharCount, id); err != nil {
				return 0, fmt.Errorf("store: update chapter: %w", err)
			}
			continue
		}
		if _, err := insert.ExecContext(ctx, bookID, c.Ordinal, c.Title, c.Href, c.Depth, c.CharCount); err != nil {
			if isDuplicateKey(err) {
				return 0, fmt.Errorf("%w: book=%d ordinal=%d", ErrDuplicateChapterOrdinal, bookID, c.Ordinal)
			}
			return 0, fmt.Errorf("store: insert chapter: %w", err)
		}
	}

	if _, err := tx.ExecContext(ctx, "DELETE FROM chapters WHERE book_id = ? AND ordinal >= ?", bookID, len(chapters)); err != nil {
		return 0, fmt.Errorf("store: delete surplus chapters: %w", err)
	}

	if err := tx.Commit(); err != nil {
		return 0, fmt.Errorf("store: commit chapters tx: %w", err)
	}
	return len(chapters), nil
}

// ListChapters 按阅读顺序列出章节。
func (s *Store) ListChapters(ctx context.Context, bookID int64) ([]Chapter, error) {
	rows, err := s.db.QueryContext(ctx,
		"SELECT "+chapterColumns+" FROM chapters WHERE book_id = ? ORDER BY ordinal", bookID)
	if err != nil {
		return nil, fmt.Errorf("store: list chapters: %w", err)
	}
	defer rows.Close()

	var out []Chapter
	for rows.Next() {
		c, err := scanChapter(rows)
		if err != nil {
			return nil, err
		}
		out = append(out, c)
	}
	return out, rows.Err()
}

// GetChapter 按 id 取单个章节。
func (s *Store) GetChapter(ctx context.Context, id int64) (Chapter, error) {
	row := s.db.QueryRowContext(ctx, "SELECT "+chapterColumns+" FROM chapters WHERE id = ?", id)

	c, err := scanChapter(row)
	if errors.Is(err, sql.ErrNoRows) {
		return Chapter{}, fmt.Errorf("%w: %d", ErrChapterNotFound, id)
	}
	return c, err
}

// CountChapters 返回一本书的章节数。
func (s *Store) CountChapters(ctx context.Context, bookID int64) (int, error) {
	var n int
	if err := s.db.QueryRowContext(ctx,
		"SELECT COUNT(*) FROM chapters WHERE book_id = ?", bookID).Scan(&n); err != nil {
		return 0, fmt.Errorf("store: count chapters: %w", err)
	}
	return n, nil
}

func scanChapter(row rowScanner) (Chapter, error) {
	var (
		c       Chapter
		created int64
	)
	err := row.Scan(&c.ID, &c.BookID, &c.Ordinal, &c.Title, &c.Href, &c.Depth, &c.CharCount, &created)
	if err != nil {
		if errors.Is(err, sql.ErrNoRows) {
			return Chapter{}, err
		}
		return Chapter{}, fmt.Errorf("store: scan chapter: %w", err)
	}
	c.CreatedAt = time.Unix(created, 0)
	return c, nil
}
