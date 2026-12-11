package store

import (
	"context"
	"fmt"
)

// Statistics 是管理后台概览用的聚合数字。
type Statistics struct {
	Books      int64            `json:"books"`
	Users      int64            `json:"users"`
	Chapters   int64            `json:"chapters"`
	Files      int64            `json:"files"`
	WithCover  int64            `json:"withCover"`
	TotalBytes int64            `json:"totalBytes"`
	Formats    map[string]int64 `json:"formats"`
}

// Statistics 汇总书、用户、章节、文件与格式分布。
func (s *Store) Statistics(ctx context.Context) (Statistics, error) {
	var st Statistics
	count := func(query string, dst *int64) error {
		return s.db.QueryRowContext(ctx, query).Scan(dst)
	}
	if err := count("SELECT COUNT(*) FROM books", &st.Books); err != nil {
		return Statistics{}, fmt.Errorf("store: count books: %w", err)
	}
	if err := count("SELECT COUNT(*) FROM users", &st.Users); err != nil {
		return Statistics{}, fmt.Errorf("store: count users: %w", err)
	}
	if err := count("SELECT COUNT(*) FROM chapters", &st.Chapters); err != nil {
		return Statistics{}, fmt.Errorf("store: count chapters: %w", err)
	}
	if err := count("SELECT COUNT(*) FROM book_files", &st.Files); err != nil {
		return Statistics{}, fmt.Errorf("store: count files: %w", err)
	}
	if err := count("SELECT COUNT(*) FROM books WHERE cover_path <> ''", &st.WithCover); err != nil {
		return Statistics{}, fmt.Errorf("store: count covers: %w", err)
	}
	if err := count("SELECT COALESCE(SUM(size_bytes), 0) FROM book_files", &st.TotalBytes); err != nil {
		return Statistics{}, fmt.Errorf("store: sum sizes: %w", err)
	}

	st.Formats = map[string]int64{}
	rows, err := s.db.QueryContext(ctx, "SELECT format, COUNT(*) FROM book_files GROUP BY format")
	if err != nil {
		return Statistics{}, fmt.Errorf("store: formats: %w", err)
	}
	defer rows.Close()
	for rows.Next() {
		var format string
		var n int64
		if err := rows.Scan(&format, &n); err != nil {
			return Statistics{}, fmt.Errorf("store: scan formats: %w", err)
		}
		st.Formats[format] = n
	}
	return st, rows.Err()
}
