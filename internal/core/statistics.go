package core

import (
	"context"

	"github.com/hyhdsl/nekolibrary/internal/store"
)

// AdminStats 返回管理后台概览统计（管理员）。
func (s *Service) AdminStats(ctx context.Context, actor Actor) (store.Statistics, error) {
	if err := requireAdmin(actor); err != nil {
		return store.Statistics{}, err
	}
	return s.store.Statistics(ctx)
}

// AdminBook 是管理列表里的一本书及其文件聚合。
type AdminBook struct {
	Book     Book
	Formats  []string
	Chapters int
	Bytes    int64
}

// AdminBooks 列出书籍并附带格式、章节数与体积（管理员）。
func (s *Service) AdminBooks(ctx context.Context, actor Actor, limit, offset int) ([]AdminBook, error) {
	if err := requireAdmin(actor); err != nil {
		return nil, err
	}
	books, err := s.store.ListBooks(ctx, limit, offset)
	if err != nil {
		return nil, err
	}
	out := make([]AdminBook, 0, len(books))
	for _, b := range books {
		files, err := s.store.ListBookFiles(ctx, b.ID)
		if err != nil {
			return nil, err
		}
		chapters, err := s.store.CountChapters(ctx, b.ID)
		if err != nil {
			return nil, err
		}
		formats := make([]string, 0, len(files))
		var bytes int64
		for _, f := range files {
			formats = append(formats, f.Format)
			bytes += f.SizeBytes
		}
		out = append(out, AdminBook{Book: b, Formats: formats, Chapters: chapters, Bytes: bytes})
	}
	return out, nil
}
