package core

import (
	"context"
	"errors"
	"fmt"
	"io/fs"
	"os"
	"path/filepath"
	"strings"

	"github.com/hyhdsl/nekolibrary/internal/contenthash"
	"github.com/hyhdsl/nekolibrary/internal/library"
	"github.com/hyhdsl/nekolibrary/internal/store"
)

// ScanOptions 控制一次书库扫描。
type ScanOptions struct {
	// Root 是用户提供的书库根目录。
	Root string
	// DryRun 只统计不写库。
	DryRun bool
}

// ScanError 记录单个文件的问题，不中断整次扫描。
type ScanError struct {
	Path string
	Err  error
}

func (e ScanError) Error() string { return e.Path + ": " + e.Err.Error() }

// ScanReport 是一次扫描的统计。
type ScanReport struct {
	Scanned          int
	Imported         int
	Updated          int
	SkippedUnchanged int
	SkippedDuplicate int
	Failed           int
	Errors           []ScanError
	Items            []ScanItem
}

// ScanItem 是单个文件在本次扫描里的结果。
type ScanItem struct {
	Path   string
	Title  string
	Status string
	BookID int64
}

func (r *ScanReport) addItem(path, title, status string, bookID int64) {
	r.Items = append(r.Items, ScanItem{Path: path, Title: title, Status: status, BookID: bookID})
}

// scanLibrary 编排「遍历文件 → 解析 → 落库」。
//
// 放在 core 而不是 library：解析层保持纯粹，不做持久化。
func scanLibrary(ctx context.Context, st *store.Store, opts ScanOptions) (ScanReport, error) {
	var report ScanReport

	root := filepath.Clean(opts.Root)
	info, err := os.Stat(root)
	if err != nil {
		return report, fmt.Errorf("core: library root unavailable: %w", err)
	}
	if !info.IsDir() {
		return report, fmt.Errorf("core: library root is not a directory: %s", root)
	}

	walkErr := filepath.WalkDir(root, func(p string, d fs.DirEntry, err error) error {
		if err != nil {
			report.Failed++
			report.Errors = append(report.Errors, ScanError{Path: p, Err: err})
			return nil
		}
		if d.IsDir() {
			if p != root && strings.HasPrefix(d.Name(), ".") {
				return filepath.SkipDir
			}
			return nil
		}

		format := library.DetectFormat(p)
		if format == "" {
			return nil
		}

		report.Scanned++
		if err := importFile(ctx, st, root, p, format, opts.DryRun, &report); err != nil {
			report.Failed++
			report.Errors = append(report.Errors, ScanError{Path: p, Err: err})
			report.addItem(relTo(root, p), "", "failed", 0)
		}
		return nil
	})
	if walkErr != nil {
		return report, fmt.Errorf("core: walk library: %w", walkErr)
	}
	return report, nil
}

func relTo(root, p string) string {
	if rel, err := filepath.Rel(root, p); err == nil {
		return filepath.ToSlash(rel)
	}
	return p
}

func importFile(ctx context.Context, st *store.Store, root, fullPath, format string,
	dryRun bool, report *ScanReport) error {
	info, err := os.Stat(fullPath)
	if err != nil {
		return fmt.Errorf("core: stat file: %w", err)
	}

	rel, err := filepath.Rel(root, fullPath)
	if err != nil {
		return fmt.Errorf("core: compute relative path: %w", err)
	}
	rel = filepath.ToSlash(rel)
	size := info.Size()
	mtime := info.ModTime().Unix()

	existing, found, err := st.FindBookFileByPath(ctx, rel)
	if err != nil {
		return err
	}

	if found && existing.SizeBytes == size && existing.FileMTime == mtime {
		title := existing.OriginalName
		if book, err := st.GetBook(ctx, existing.BookID); err == nil {
			title = book.Title
		}
		report.SkippedUnchanged++
		report.addItem(rel, title, "skipped", existing.BookID)
		return nil
	}

	sum, err := contenthash.SumFile(fullPath)
	if err != nil {
		return err
	}

	// 同一路径、内容未变，只是 mtime 变了：只刷新元信息。
	if found && existing.ContentHash == sum {
		if !dryRun {
			existing.SizeBytes = size
			existing.FileMTime = mtime
			if err := st.UpdateBookFile(ctx, existing); err != nil {
				return err
			}
		}
		report.Updated++
		title := existing.OriginalName
		if book, err := st.GetBook(ctx, existing.BookID); err == nil {
			title = book.Title
		}
		report.addItem(rel, title, "updated", existing.BookID)
		return nil
	}

	// 新文件：内容已存在于别处则不重复登记。
	if !found {
		if _, err := st.FindBookFileByHash(ctx, sum); err == nil {
			report.SkippedDuplicate++
			report.addItem(rel, "", "duplicate", 0)
			return nil
		} else if !errors.Is(err, store.ErrBookFileNotFound) {
			return err
		}
	}

	parsed, err := library.ParseFile(fullPath, format)
	if err != nil {
		return err
	}

	title := strings.TrimSpace(parsed.Meta.Title)
	if title == "" {
		title = strings.TrimSuffix(filepath.Base(fullPath), filepath.Ext(fullPath))
	}

	chapters := make([]store.Chapter, 0, len(parsed.Chapters))
	for _, c := range parsed.Chapters {
		name := strings.TrimSpace(c.Title)
		if name == "" {
			name = fmt.Sprintf("第 %d 节", c.Ordinal+1)
		}
		chapters = append(chapters, store.Chapter{
			Ordinal:   c.Ordinal,
			Title:     name,
			Href:      c.Href,
			Depth:     c.Depth,
			CharCount: c.CharCount,
		})
	}

	resources := make([]store.Resource, 0, len(parsed.Resources))
	for _, r := range parsed.Resources {
		resources = append(resources, store.Resource{
			Href:       r.Href,
			MediaType:  r.MediaType,
			Properties: r.Properties,
		})
	}

	if dryRun {
		if found {
			report.Updated++
			report.addItem(rel, title, "updated", existing.BookID)
		} else {
			report.Imported++
			report.addItem(rel, title, "imported", 0)
		}
		return nil
	}

	if found {
		book, err := st.GetBook(ctx, existing.BookID)
		if err != nil {
			return err
		}
		book.Title = title
		book.Author = parsed.Meta.Author
		book.Language = parsed.Meta.Language
		book.Identifier = parsed.Meta.Identifier
		book.Description = parsed.Meta.Description
		if err := st.UpdateBook(ctx, book); err != nil {
			return err
		}

		existing.ContentHash = sum
		existing.Format = format
		existing.SizeBytes = size
		existing.FileMTime = mtime
		existing.OriginalName = filepath.Base(fullPath)
		existing.CoverHref = parsed.Meta.CoverHref
		existing.PageCount = parsed.Meta.PageCount
		if err := st.UpdateBookFile(ctx, existing); err != nil {
			return err
		}
		if _, err := st.ReplaceChapters(ctx, existing.BookID, chapters); err != nil {
			return err
		}
		if _, err := st.ReplaceBookResources(ctx, existing.BookID, resources); err != nil {
			return err
		}
		report.Updated++
		report.addItem(rel, book.Title, "updated", existing.BookID)
		return nil
	}

	bookID, err := st.CreateBook(ctx, store.Book{
		Title:       title,
		Author:      parsed.Meta.Author,
		Language:    parsed.Meta.Language,
		Identifier:  parsed.Meta.Identifier,
		Description: parsed.Meta.Description,
	})
	if err != nil {
		return err
	}

	if _, err := st.AddBookFile(ctx, store.BookFile{
		BookID:       bookID,
		ContentHash:  sum,
		Format:       format,
		SizeBytes:    size,
		Path:         rel,
		OriginalName: filepath.Base(fullPath),
		CoverHref:    parsed.Meta.CoverHref,
		PageCount:    parsed.Meta.PageCount,
		FileMTime:    mtime,
	}); err != nil {
		_, _ = st.DeleteBook(ctx, bookID)
		return err
	}

	if _, err := st.ReplaceChapters(ctx, bookID, chapters); err != nil {
		return err
	}
	if _, err := st.ReplaceBookResources(ctx, bookID, resources); err != nil {
		return err
	}
	report.Imported++
	report.addItem(rel, title, "imported", bookID)
	return nil
}
