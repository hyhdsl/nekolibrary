package store

import (
	"context"
	"database/sql"
	"errors"
	"fmt"
	"time"
)

// ErrChapterNotFound 表示章节不存在。
var ErrChapterNotFound = errors.New("store: 章节不存在")

// ErrDuplicateChapterOrdinal 表示同一本书内章节序号重复。
var ErrDuplicateChapterOrdinal = errors.New("store: 章节序号重复")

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
// 导入流程一次写完整本书的目录；事务保证「要么全换、要么不动」。
func (s *Store) ReplaceChapters(ctx context.Context, bookID int64, chapters []Chapter) (int, error) {
	if bookID <= 0 {
		return 0, errors.New("store: 章节必须归属一本书")
	}

	tx, err := s.db.BeginTx(ctx, nil)
	if err != nil {
		return 0, fmt.Errorf("store: 开启章节事务失败: %w", err)
	}
	defer func() { _ = tx.Rollback() }()

	if _, err := tx.ExecContext(ctx, "DELETE FROM chapters WHERE book_id = ?", bookID); err != nil {
		return 0, fmt.Errorf("store: 清理旧章节失败: %w", err)
	}

	stmt, err := tx.PrepareContext(ctx,
		"INSERT INTO chapters (book_id, ordinal, title, href, depth, char_count) VALUES (?, ?, ?, ?, ?, ?)")
	if err != nil {
		return 0, fmt.Errorf("store: 准备章节插入失败: %w", err)
	}
	defer func() { _ = stmt.Close() }()

	for _, c := range chapters {
		if c.Ordinal < 0 {
			return 0, fmt.Errorf("store: 章节序号不能为负: %d", c.Ordinal)
		}
		if _, err := stmt.ExecContext(ctx, bookID, c.Ordinal, c.Title, c.Href, c.Depth, c.CharCount); err != nil {
			if isDuplicateKey(err) {
				return 0, fmt.Errorf("%w: book=%d ordinal=%d", ErrDuplicateChapterOrdinal, bookID, c.Ordinal)
			}
			return 0, fmt.Errorf("store: 写入章节失败: %w", err)
		}
	}

	if err := tx.Commit(); err != nil {
		return 0, fmt.Errorf("store: 提交章节事务失败: %w", err)
	}
	return len(chapters), nil
}

// ListChapters 按阅读顺序列出章节。
func (s *Store) ListChapters(ctx context.Context, bookID int64) ([]Chapter, error) {
	rows, err := s.db.QueryContext(ctx,
		"SELECT "+chapterColumns+" FROM chapters WHERE book_id = ? ORDER BY ordinal", bookID)
	if err != nil {
		return nil, fmt.Errorf("store: 列出章节失败: %w", err)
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
		return 0, fmt.Errorf("store: 统计章节失败: %w", err)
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
		return Chapter{}, fmt.Errorf("store: 解析章节失败: %w", err)
	}
	c.CreatedAt = time.Unix(created, 0)
	return c, nil
}
