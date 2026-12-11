package core

import (
	"context"
	"errors"
	"fmt"
	"net/url"
	"path/filepath"
	"strings"

	"github.com/hyhdsl/nekolibrary/internal/library"
	"github.com/hyhdsl/nekolibrary/internal/store"
)

// Publication 是渲染引擎读取整本书所需的结构。
type Publication struct {
	Book      store.Book
	Chapters  []store.Chapter
	Resources []store.Resource
}

// Publication 读取一本书的书目、章节与资源清单。
func (s *Service) Publication(ctx context.Context, bookID int64) (Publication, error) {
	book, err := s.store.GetBook(ctx, bookID)
	if err != nil {
		return Publication{}, err
	}
	chapters, err := s.store.ListChapters(ctx, bookID)
	if err != nil {
		return Publication{}, err
	}
	resources, err := s.store.ListBookResources(ctx, bookID)
	if err != nil {
		return Publication{}, err
	}
	return Publication{Book: book, Chapters: chapters, Resources: resources}, nil
}

// ManifestLink 是阅读器清单里的一个链接。
type ManifestLink struct {
	Href  string `json:"href"`
	Type  string `json:"type,omitempty"`
	Title string `json:"title,omitempty"`
}

// Manifest 是 RWPM 清单的数据部分。
type Manifest struct {
	Title        string
	Author       string
	Language     string
	Identifier   string
	ReadingOrder []ManifestLink
	Resources    []ManifestLink
}

// Manifest 生成阅读顺序与资源清单；href 相对 manifest 所在目录。
func (s *Service) Manifest(ctx context.Context, bookID int64) (Manifest, error) {
	p, err := s.Publication(ctx, bookID)
	if err != nil {
		return Manifest{}, err
	}

	types := make(map[string]string, len(p.Resources))
	for _, r := range p.Resources {
		types[r.Href] = r.MediaType
	}

	order := make([]ManifestLink, 0, len(p.Chapters))
	inSpine := make(map[string]bool, len(p.Chapters))
	for _, c := range p.Chapters {
		mediaType := types[c.Href]
		if mediaType == "" {
			mediaType = "application/xhtml+xml"
		}
		inSpine[c.Href] = true
		order = append(order, ManifestLink{
			Href:  "resource/" + escapeHref(c.Href),
			Type:  mediaType,
			Title: c.Title,
		})
	}

	resources := make([]ManifestLink, 0, len(p.Resources))
	for _, r := range p.Resources {
		if inSpine[r.Href] {
			continue
		}
		resources = append(resources, ManifestLink{
			Href: "resource/" + escapeHref(r.Href),
			Type: r.MediaType,
		})
	}

	return Manifest{
		Title:        p.Book.Title,
		Author:       p.Book.Author,
		Language:     p.Book.Language,
		Identifier:   p.Book.Identifier,
		ReadingOrder: order,
		Resources:    resources,
	}, nil
}

// ReadResource 读取书内资源（EPUB 原文件字节）。
func (s *Service) ReadResource(ctx context.Context, bookID int64, href string) ([]byte, string, error) {
	resource, err := s.store.GetBookResource(ctx, bookID, href)
	if err != nil {
		if errors.Is(err, store.ErrResourceNotFound) {
			return nil, "", codeError(CodeResourceMissing, "core: resource not found")
		}
		return nil, "", err
	}

	file, err := s.epubFile(ctx, bookID)
	if err != nil {
		return nil, "", err
	}

	full := filepath.Join(s.root, filepath.FromSlash(file.Path))
	raw, err := library.ReadEPUBEntry(full, resource.Href)
	if err != nil {
		return nil, "", fmt.Errorf("core: read resource %s: %w", resource.Href, err)
	}
	return raw, resource.MediaType, nil
}

func (s *Service) epubFile(ctx context.Context, bookID int64) (store.BookFile, error) {
	files, err := s.store.ListBookFiles(ctx, bookID)
	if err != nil {
		return store.BookFile{}, err
	}
	for _, f := range files {
		if strings.EqualFold(f.Format, library.FormatEPUB) {
			return f, nil
		}
	}
	return store.BookFile{}, codeError(CodeNoReadableFile, "core: no epub file for book")
}

// escapeHref 按路径段转义，保留 / 分隔符。
func escapeHref(href string) string {
	parts := strings.Split(href, "/")
	for i, p := range parts {
		parts[i] = url.PathEscape(p)
	}
	return strings.Join(parts, "/")
}
