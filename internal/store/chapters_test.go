package store

import (
	"context"
	"errors"
	"testing"
)

func TestReplaceAndListChapters(t *testing.T) {
	ctx := context.Background()
	s := openMigratedStore(t)

	bookID, err := s.CreateBook(ctx, Book{Title: "章节测试"})
	if err != nil {
		t.Fatalf("CreateBook: %v", err)
	}

	written, err := s.ReplaceChapters(ctx, bookID, []Chapter{
		{Ordinal: 0, Title: "第一章", Href: "ch1.xhtml", Depth: 0, CharCount: 1200},
		{Ordinal: 1, Title: "第一节", Href: "ch1-1.xhtml", Depth: 1, CharCount: 800},
		{Ordinal: 2, Title: "第二章", Href: "ch2.xhtml", Depth: 0, CharCount: 1500},
	})
	if err != nil {
		t.Fatalf("ReplaceChapters: %v", err)
	}
	if written != 3 {
		t.Fatalf("写入条数 = %d，期望 3", written)
	}

	chapters, err := s.ListChapters(ctx, bookID)
	if err != nil {
		t.Fatalf("ListChapters: %v", err)
	}
	if len(chapters) != 3 {
		t.Fatalf("章节数 = %d，期望 3", len(chapters))
	}
	if chapters[0].Ordinal != 0 || chapters[1].Ordinal != 1 || chapters[2].Ordinal != 2 {
		t.Fatalf("章节未按 ordinal 排序: %+v", chapters)
	}
	if chapters[1].Depth != 1 {
		t.Fatalf("章节层级 = %d，期望 1", chapters[1].Depth)
	}

	one, err := s.GetChapter(ctx, chapters[2].ID)
	if err != nil {
		t.Fatalf("GetChapter: %v", err)
	}
	if one.Title != "第二章" {
		t.Fatalf("GetChapter = %+v", one)
	}

	count, err := s.CountChapters(ctx, bookID)
	if err != nil {
		t.Fatalf("CountChapters: %v", err)
	}
	if count != 3 {
		t.Fatalf("CountChapters = %d，期望 3", count)
	}

	// 整体替换：旧章节应被清掉
	if _, err := s.ReplaceChapters(ctx, bookID, []Chapter{
		{Ordinal: 0, Title: "唯一章", Href: "only.xhtml"},
	}); err != nil {
		t.Fatalf("替换 ReplaceChapters: %v", err)
	}
	chapters, err = s.ListChapters(ctx, bookID)
	if err != nil {
		t.Fatalf("替换后 ListChapters: %v", err)
	}
	if len(chapters) != 1 {
		t.Fatalf("替换后章节数 = %d，期望 1", len(chapters))
	}
}

func TestReplaceChaptersDuplicateRollsBack(t *testing.T) {
	ctx := context.Background()
	s := openMigratedStore(t)

	bookID, err := s.CreateBook(ctx, Book{Title: "回滚测试"})
	if err != nil {
		t.Fatalf("CreateBook: %v", err)
	}

	if _, err := s.ReplaceChapters(ctx, bookID, []Chapter{
		{Ordinal: 0, Title: "保留章", Href: "keep.xhtml"},
	}); err != nil {
		t.Fatalf("ReplaceChapters: %v", err)
	}

	_, err = s.ReplaceChapters(ctx, bookID, []Chapter{
		{Ordinal: 0, Title: "A", Href: "a.xhtml"},
		{Ordinal: 0, Title: "B", Href: "b.xhtml"},
	})
	if !errors.Is(err, ErrDuplicateChapterOrdinal) {
		t.Fatalf("重复序号错误 = %v，期望 ErrDuplicateChapterOrdinal", err)
	}

	chapters, err := s.ListChapters(ctx, bookID)
	if err != nil {
		t.Fatalf("回滚后 ListChapters: %v", err)
	}
	if len(chapters) != 1 || chapters[0].Title != "保留章" {
		t.Fatalf("事务未回滚，现有章节: %+v", chapters)
	}
}

func TestDeleteBookCascadesChapters(t *testing.T) {
	ctx := context.Background()
	s := openMigratedStore(t)

	bookID, err := s.CreateBook(ctx, Book{Title: "级联测试"})
	if err != nil {
		t.Fatalf("CreateBook: %v", err)
	}
	if _, err := s.ReplaceChapters(ctx, bookID, []Chapter{{Ordinal: 0, Title: "x", Href: "x.xhtml"}}); err != nil {
		t.Fatalf("ReplaceChapters: %v", err)
	}

	if _, err := s.DeleteBook(ctx, bookID); err != nil {
		t.Fatalf("DeleteBook: %v", err)
	}
	count, err := s.CountChapters(ctx, bookID)
	if err != nil {
		t.Fatalf("级联后 CountChapters: %v", err)
	}
	if count != 0 {
		t.Fatalf("删书后仍有 %d 个章节", count)
	}
}
