package core

import (
	"context"
	"errors"
	"fmt"
	"os"
	"path/filepath"
	"strings"

	"github.com/hyhdsl/nekolibrary/internal/auth"
)

// ErrBackupUnsupported 表示当前数据库后端不支持内置备份。
var ErrBackupUnsupported = errors.New("core: backup is only supported for sqlite")

// UpdateBook 更新书的元数据（管理员）。
func (s *Service) UpdateBook(ctx context.Context, actor Actor, book Book) (Book, error) {
	if err := requireAdmin(actor); err != nil {
		return Book{}, err
	}
	if err := s.store.UpdateBook(ctx, book); err != nil {
		return Book{}, err
	}
	return s.store.GetBook(ctx, book.ID)
}

// DeleteBook 删除书及其文件、章节、进度（管理员）。
func (s *Service) DeleteBook(ctx context.Context, actor Actor, bookID int64) error {
	if err := requireAdmin(actor); err != nil {
		return err
	}
	book, getErr := s.store.GetBook(ctx, bookID)
	ok, err := s.store.DeleteBook(ctx, bookID)
	if err != nil {
		return err
	}
	if !ok {
		return fmt.Errorf("%w: %d", ErrBookNotFound, bookID)
	}
	if getErr == nil && book.CoverPath != "" {
		_ = os.Remove(filepath.Join(s.dataDir, filepath.FromSlash(book.CoverPath)))
	}
	return nil
}

// ResetUserPassword 由管理员重置某个用户的密码，并注销其全部会话。
func (s *Service) ResetUserPassword(ctx context.Context, actor Actor, username, newPassword string) error {
	if err := requireAdmin(actor); err != nil {
		return err
	}
	if strings.TrimSpace(newPassword) == "" {
		return errors.New("core: new password is required")
	}

	user, err := s.store.GetUserByUsername(ctx, username)
	if err != nil {
		return err
	}
	hashed, err := auth.HashPassword(newPassword)
	if err != nil {
		return err
	}
	if err := s.store.UpdateUserPassword(ctx, user.ID, hashed); err != nil {
		return err
	}
	_, err = s.store.DeleteUserSessions(ctx, user.ID)
	return err
}

// PruneReport 是书库清理的结果。
type PruneReport struct {
	Checked      int
	Missing      int
	RemovedFiles int
	RemovedBooks int
}

// PruneLibrary 清理索引里指向已不存在文件的记录（管理员）。
//
// 只删除数据库记录，不触碰磁盘上的任何文件。没有文件残留的“空书”会一并删除。
func (s *Service) PruneLibrary(ctx context.Context, actor Actor, root string) (PruneReport, error) {
	if err := requireAdmin(actor); err != nil {
		return PruneReport{}, err
	}
	if strings.TrimSpace(root) == "" {
		root = s.root
	}
	if strings.TrimSpace(root) == "" {
		return PruneReport{}, codeError(CodeNoLibraryRoot, "core: library root is not configured")
	}

	var report PruneReport
	for offset := 0; ; offset += 200 {
		books, err := s.store.ListBooks(ctx, 200, offset)
		if err != nil {
			return report, err
		}
		if len(books) == 0 {
			break
		}

		for _, b := range books {
			files, err := s.store.ListBookFiles(ctx, b.ID)
			if err != nil {
				return report, err
			}

			remaining := 0
			for _, f := range files {
				report.Checked++
				fullPath := filepath.Join(root, filepath.FromSlash(f.Path))
				if _, statErr := os.Stat(fullPath); statErr == nil {
					remaining++
					continue
				} else if !os.IsNotExist(statErr) {
					return report, fmt.Errorf("core: stat %s: %w", f.Path, statErr)
				}

				report.Missing++
				if _, err := s.store.DeleteBookFile(ctx, f.ID); err != nil {
					return report, err
				}
				report.RemovedFiles++
			}

			if remaining == 0 {
				if _, err := s.store.DeleteBook(ctx, b.ID); err != nil {
					return report, err
				}
				report.RemovedBooks++
			}
		}

		if len(books) < 200 {
			break
		}
	}
	return report, nil
}

// DBInfo 是数据库的只读体检信息。
type DBInfo struct {
	Dialect       string
	SchemaVersion int
	Counts        map[string]int
	DataFile      string
	DataFileBytes int64
}

// Info 返回 schema 版本、各表行数以及 SQLite 数据文件大小。
func (s *Service) Info(ctx context.Context, actor Actor) (DBInfo, error) {
	version, err := s.store.SchemaVersion(ctx)
	if err != nil {
		return DBInfo{}, err
	}
	if actor.Role != RoleAdmin && actor.Role != RoleUser {
		return DBInfo{}, codeError(CodeForbidden, "core: actor required")
	}

	counts, err := s.store.Stats(ctx)
	if err != nil {
		return DBInfo{}, err
	}

	info := DBInfo{
		Dialect:       s.store.Dialect().Name(),
		SchemaVersion: version,
		Counts:        counts,
	}
	if path, ok := s.store.DataFile(); ok {
		info.DataFile = path
		if st, statErr := os.Stat(path); statErr == nil {
			info.DataFileBytes = st.Size()
		}
	}
	return info, nil
}

// Backup 生成数据库备份。当前仅支持 SQLite（VACUUM INTO）。
func (s *Service) Backup(ctx context.Context, actor Actor, dest string) error {
	if err := requireAdmin(actor); err != nil {
		return err
	}
	if strings.TrimSpace(dest) == "" {
		return errors.New("core: backup destination is required")
	}
	if s.store.Dialect().Name() != "sqlite" {
		return ErrBackupUnsupported
	}
	if dir := filepath.Dir(dest); dir != "" {
		if err := os.MkdirAll(dir, 0o755); err != nil {
			return fmt.Errorf("core: create backup dir: %w", err)
		}
	}
	if _, err := s.store.DB().ExecContext(ctx, "VACUUM INTO ?", dest); err != nil {
		return fmt.Errorf("core: vacuum into %s: %w", dest, err)
	}
	return nil
}
