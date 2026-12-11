package store

import (
	"context"
	"database/sql"
	"errors"
	"fmt"
	"strings"
	"time"

	"github.com/hyhdsl/nekolibrary/internal/contenthash"
)

var (
	// ErrBookNotFound 表示书籍不存在。
	ErrBookNotFound = errors.New("store: book not found")
	// ErrBookFileNotFound 表示书籍文件不存在。
	ErrBookFileNotFound = errors.New("store: book file not found")
	// ErrDuplicateFile 表示同样内容的文件已经导入过。
	ErrDuplicateFile = errors.New("store: duplicate file content")
)

// Book 是一本「书」，与具体文件解耦：同一本书可以有 epub/pdf/txt 等多个文件。
type Book struct {
	ID          int64
	Title       string
	Author      string
	Language    string
	Identifier  string
	Description string
	CoverPath   string
	CreatedAt   time.Time
	UpdatedAt   time.Time
}

// BookFile 是一份具体的书籍文件；Path 是相对书库根目录的路径。
type BookFile struct {
	ID           int64
	BookID       int64
	ContentHash  contenthash.Hash
	Format       string
	SizeBytes    int64
	Path         string
	OriginalName string
	CoverHref    string
	PageCount    int
	FileMTime    int64
	CreatedAt    time.Time
}

const bookColumns = "id, title, author, language, identifier, description, cover_path, created_at, updated_at"

const bookFileColumns = "id, book_id, content_hash, format, size_bytes, path, original_name, cover_href, page_count, file_mtime, created_at"

// CreateBook 插入一本书并返回自增 id。
func (s *Store) CreateBook(ctx context.Context, b Book) (int64, error) {
	if strings.TrimSpace(b.Title) == "" {
		return 0, errors.New("store: book title is required")
	}

	res, err := s.db.ExecContext(ctx,
		"INSERT INTO books (title, author, language, identifier, description, cover_path) VALUES (?, ?, ?, ?, ?, ?)",
		b.Title, b.Author, b.Language, b.Identifier, b.Description, b.CoverPath)
	if err != nil {
		return 0, fmt.Errorf("store: create book: %w", err)
	}
	id, err := res.LastInsertId()
	if err != nil {
		return 0, fmt.Errorf("store: read book id: %w", err)
	}
	return id, nil
}

// GetBook 按 id 读取一本书。
func (s *Store) GetBook(ctx context.Context, id int64) (Book, error) {
	row := s.db.QueryRowContext(ctx, "SELECT "+bookColumns+" FROM books WHERE id = ?", id)

	book, err := scanBook(row)
	if errors.Is(err, sql.ErrNoRows) {
		return Book{}, fmt.Errorf("%w: %d", ErrBookNotFound, id)
	}
	if err != nil {
		return Book{}, err
	}
	return book, nil
}

// ListBooks 按 id 倒序分页列出书籍；limit 为 0 时取 50。
func (s *Store) ListBooks(ctx context.Context, limit, offset int) ([]Book, error) {
	if limit <= 0 || limit > 500 {
		limit = 50
	}
	if offset < 0 {
		offset = 0
	}

	rows, err := s.db.QueryContext(ctx,
		"SELECT "+bookColumns+" FROM books ORDER BY id DESC LIMIT ? OFFSET ?", limit, offset)
	if err != nil {
		return nil, fmt.Errorf("store: list books: %w", err)
	}
	defer rows.Close()

	var out []Book
	for rows.Next() {
		book, err := scanBook(rows)
		if err != nil {
			return nil, err
		}
		out = append(out, book)
	}
	return out, rows.Err()
}

// UpdateBook 更新书籍的可编辑字段与 updated_at。
func (s *Store) UpdateBook(ctx context.Context, b Book) error {
	if b.ID <= 0 {
		return errors.New("store: update book requires a valid id")
	}
	if strings.TrimSpace(b.Title) == "" {
		return errors.New("store: book title is required")
	}

	stmt := "UPDATE books SET title = ?, author = ?, language = ?, identifier = ?, description = ?, cover_path = ?, updated_at = " +
		s.dialect.NowExpr() + " WHERE id = ?"

	res, err := s.db.ExecContext(ctx, stmt,
		b.Title, b.Author, b.Language, b.Identifier, b.Description, b.CoverPath, b.ID)
	if err != nil {
		return fmt.Errorf("store: update book %d: %w", b.ID, err)
	}
	n, err := res.RowsAffected()
	if err != nil {
		return fmt.Errorf("store: update book %d: rows affected unavailable: %w", b.ID, err)
	}
	if n == 0 {
		return fmt.Errorf("%w: %d", ErrBookNotFound, b.ID)
	}
	return nil
}

// DeleteBook 删除书籍；对应文件与章节由外键级联删除。
func (s *Store) DeleteBook(ctx context.Context, id int64) (bool, error) {
	res, err := s.db.ExecContext(ctx, "DELETE FROM books WHERE id = ?", id)
	if err != nil {
		return false, fmt.Errorf("store: delete book %d: %w", id, err)
	}
	n, err := res.RowsAffected()
	if err != nil {
		return false, fmt.Errorf("store: delete book %d: rows affected unavailable: %w", id, err)
	}
	return n > 0, nil
}

// AddBookFile 为一本书登记一份文件；内容重复时返回 ErrDuplicateFile。
func (s *Store) AddBookFile(ctx context.Context, f BookFile) (int64, error) {
	if f.BookID <= 0 {
		return 0, errors.New("store: file must belong to a book")
	}
	if f.ContentHash.IsZero() {
		return 0, errors.New("store: content hash is required")
	}

	res, err := s.db.ExecContext(ctx,
		"INSERT INTO book_files (book_id, content_hash, format, size_bytes, path, original_name, cover_href, page_count, file_mtime) "+
			"VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)",
		f.BookID, f.ContentHash.Bytes(), f.Format, f.SizeBytes, f.Path, f.OriginalName,
		f.CoverHref, f.PageCount, f.FileMTime)
	if err != nil {
		if isDuplicateKey(err) {
			return 0, fmt.Errorf("%w: %s", ErrDuplicateFile, f.ContentHash.String())
		}
		return 0, fmt.Errorf("store: insert book file: %w", err)
	}

	id, err := res.LastInsertId()
	if err != nil {
		return 0, fmt.Errorf("store: read book file id: %w", err)
	}
	return id, nil
}

// UpdateBookFile 更新已存在文件的可变元信息（内容哈希、大小、mtime、封面、页数）。
func (s *Store) UpdateBookFile(ctx context.Context, f BookFile) error {
	if f.ID <= 0 {
		return errors.New("store: update file requires a valid id")
	}
	if f.ContentHash.IsZero() {
		return errors.New("store: content hash is required")
	}

	res, err := s.db.ExecContext(ctx,
		"UPDATE book_files SET content_hash = ?, format = ?, size_bytes = ?, path = ?, original_name = ?, "+
			"cover_href = ?, page_count = ?, file_mtime = ? WHERE id = ?",
		f.ContentHash.Bytes(), f.Format, f.SizeBytes, f.Path, f.OriginalName,
		f.CoverHref, f.PageCount, f.FileMTime, f.ID)
	if err != nil {
		if isDuplicateKey(err) {
			return fmt.Errorf("%w: %s", ErrDuplicateFile, f.ContentHash.String())
		}
		return fmt.Errorf("store: update book file %d: %w", f.ID, err)
	}
	n, err := res.RowsAffected()
	if err != nil {
		return fmt.Errorf("store: update book file %d: rows affected unavailable: %w", f.ID, err)
	}
	if n == 0 {
		return fmt.Errorf("%w: %d", ErrBookFileNotFound, f.ID)
	}
	return nil
}

// FindBookFileByHash 按内容摘要查文件，用于重复导入检测。
func (s *Store) FindBookFileByHash(ctx context.Context, h contenthash.Hash) (BookFile, error) {
	if h.IsZero() {
		return BookFile{}, errors.New("store: content hash is required")
	}

	row := s.db.QueryRowContext(ctx,
		"SELECT "+bookFileColumns+" FROM book_files WHERE content_hash = ?", h.Bytes())

	f, err := scanBookFile(row)
	if errors.Is(err, sql.ErrNoRows) {
		return BookFile{}, fmt.Errorf("%w: %s", ErrBookFileNotFound, h.String())
	}
	if err != nil {
		return BookFile{}, err
	}
	return f, nil
}

// FindBookFileByPath 按相对路径查文件，返回 found=false 表示还没索引过。
func (s *Store) FindBookFileByPath(ctx context.Context, path string) (BookFile, bool, error) {
	row := s.db.QueryRowContext(ctx,
		"SELECT "+bookFileColumns+" FROM book_files WHERE path = ?", path)

	f, err := scanBookFile(row)
	if errors.Is(err, sql.ErrNoRows) {
		return BookFile{}, false, nil
	}
	if err != nil {
		return BookFile{}, false, err
	}
	return f, true, nil
}

// ListBookFiles 列出一本书的全部文件，按 id 升序。
func (s *Store) ListBookFiles(ctx context.Context, bookID int64) ([]BookFile, error) {
	rows, err := s.db.QueryContext(ctx,
		"SELECT "+bookFileColumns+" FROM book_files WHERE book_id = ? ORDER BY id", bookID)
	if err != nil {
		return nil, fmt.Errorf("store: list book files: %w", err)
	}
	defer rows.Close()

	var out []BookFile
	for rows.Next() {
		f, err := scanBookFile(rows)
		if err != nil {
			return nil, err
		}
		out = append(out, f)
	}
	return out, rows.Err()
}

// DeleteBookFile 删除一份文件。
func (s *Store) DeleteBookFile(ctx context.Context, id int64) (bool, error) {
	res, err := s.db.ExecContext(ctx, "DELETE FROM book_files WHERE id = ?", id)
	if err != nil {
		return false, fmt.Errorf("store: delete book file %d: %w", id, err)
	}
	n, err := res.RowsAffected()
	if err != nil {
		return false, fmt.Errorf("store: delete book file %d: rows affected unavailable: %w", id, err)
	}
	return n > 0, nil
}

type rowScanner interface {
	Scan(dest ...any) error
}

func scanBook(row rowScanner) (Book, error) {
	var (
		b                Book
		created, updated int64
	)
	err := row.Scan(&b.ID, &b.Title, &b.Author, &b.Language, &b.Identifier,
		&b.Description, &b.CoverPath, &created, &updated)
	if err != nil {
		if errors.Is(err, sql.ErrNoRows) {
			return Book{}, err
		}
		return Book{}, fmt.Errorf("store: scan book: %w", err)
	}
	b.CreatedAt = time.Unix(created, 0)
	b.UpdatedAt = time.Unix(updated, 0)
	return b, nil
}

func scanBookFile(row rowScanner) (BookFile, error) {
	var (
		f       BookFile
		raw     []byte
		created int64
	)
	err := row.Scan(&f.ID, &f.BookID, &raw, &f.Format, &f.SizeBytes, &f.Path, &f.OriginalName,
		&f.CoverHref, &f.PageCount, &f.FileMTime, &created)
	if err != nil {
		if errors.Is(err, sql.ErrNoRows) {
			return BookFile{}, err
		}
		return BookFile{}, fmt.Errorf("store: scan book file: %w", err)
	}

	h, err := contenthash.FromBytes(raw)
	if err != nil {
		return BookFile{}, fmt.Errorf("store: corrupt book file hash: %w", err)
	}
	f.ContentHash = h
	f.CreatedAt = time.Unix(created, 0)
	return f, nil
}

// isDuplicateKey 兼容 SQLite 与 MySQL 的唯一约束报错文案。
func isDuplicateKey(err error) bool {
	if err == nil {
		return false
	}
	msg := err.Error()
	return strings.Contains(msg, "UNIQUE constraint failed") ||
		strings.Contains(msg, "Duplicate entry")
}
