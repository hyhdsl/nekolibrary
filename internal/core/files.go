package core

import (
	"context"
	"errors"
	"os"
	"path/filepath"
	"strings"

	"github.com/hyhdsl/nekolibrary/internal/library"
	"github.com/hyhdsl/nekolibrary/internal/store"
)

// OpenBookFile 打开一本书指定格式的原始文件，调用方负责关闭。
func (s *Service) OpenBookFile(ctx context.Context, bookID int64, format string) (*os.File, store.BookFile, error) {
	files, err := s.store.ListBookFiles(ctx, bookID)
	if err != nil {
		return nil, store.BookFile{}, err
	}
	for _, f := range files {
		if format != "" && !strings.EqualFold(f.Format, format) {
			continue
		}
		full := filepath.Join(s.root, filepath.FromSlash(f.Path))
		fh, err := os.Open(full)
		if err != nil {
			if errors.Is(err, os.ErrNotExist) {
				return nil, store.BookFile{}, codeError(CodeNoReadableFile, "core: book file is missing")
			}
			return nil, store.BookFile{}, err
		}
		return fh, f, nil
	}
	return nil, store.BookFile{}, codeError(CodeNoReadableFile, "core: no matching book file")
}

var _ = library.FormatPDF
