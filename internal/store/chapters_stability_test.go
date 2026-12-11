package store

import (
	"context"
	"testing"
)

func TestReplaceChaptersKeepsIDs(t *testing.T) {
	ctx := context.Background()
	s := openMigratedStore(t)

	bookID, err := s.CreateBook(ctx, Book{Title: "稳定 id"})
	if err != nil {
		t.Fatalf("CreateBook: %v", err)
	}

	first := []Chapter{
		{Ordinal: 0, Title: "一", Href: "ch1.xhtml"},
		{Ordinal: 1, Title: "二", Href: "ch2.xhtml"},
		{Ordinal: 2, Title: "三", Href: "ch3.xhtml"},
	}
	if _, err := s.ReplaceChapters(ctx, bookID, first); err != nil {
		t.Fatalf("ReplaceChapters: %v", err)
	}
	list1, err := s.ListChapters(ctx, bookID)
	if err != nil {
		t.Fatalf("ListChapters: %v", err)
	}

	// 同样的序号再次写入：id 应保持不变
	second := []Chapter{
		{Ordinal: 0, Title: "一改", Href: "ch1.xhtml"},
		{Ordinal: 1, Title: "二", Href: "ch2.xhtml"},
	}
	if _, err := s.ReplaceChapters(ctx, bookID, second); err != nil {
		t.Fatalf("ReplaceChapters again: %v", err)
	}
	list2, err := s.ListChapters(ctx, bookID)
	if err != nil {
		t.Fatalf("ListChapters: %v", err)
	}
	if len(list2) != 2 {
		t.Fatalf("章节数 = %d，期望 2", len(list2))
	}
	if list2[0].ID != list1[0].ID || list2[1].ID != list1[1].ID {
		t.Fatalf("章节 id 变了: before=%d,%d after=%d,%d", list1[0].ID, list1[1].ID, list2[0].ID, list2[1].ID)
	}
	if list2[0].Title != "一改" {
		t.Fatalf("标题未更新: %q", list2[0].Title)
	}

	// 扩到 4 章：前两章 id 保持，后两章新增
	third := []Chapter{
		{Ordinal: 0, Title: "一改", Href: "ch1.xhtml"},
		{Ordinal: 1, Title: "二", Href: "ch2.xhtml"},
		{Ordinal: 2, Title: "三", Href: "ch3.xhtml"},
		{Ordinal: 3, Title: "四", Href: "ch4.xhtml"},
	}
	if _, err := s.ReplaceChapters(ctx, bookID, third); err != nil {
		t.Fatalf("ReplaceChapters third: %v", err)
	}
	list3, err := s.ListChapters(ctx, bookID)
	if err != nil {
		t.Fatalf("ListChapters: %v", err)
	}
	if len(list3) != 4 {
		t.Fatalf("章节数 = %d，期望 4", len(list3))
	}
	if list3[0].ID != list1[0].ID || list3[1].ID != list1[1].ID {
		t.Fatalf("扩充后前两章 id 变了")
	}
	if list3[2].ID == list1[2].ID {
		t.Fatalf("第三章应是新插入的 id")
	}
}
