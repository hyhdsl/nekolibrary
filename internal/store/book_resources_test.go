package store

import (
	"context"
	"errors"
	"testing"
)

func TestReplaceAndListBookResources(t *testing.T) {
	ctx := context.Background()
	s := openMigratedStore(t)

	bookID, err := s.CreateBook(ctx, Book{Title: "资源测试"})
	if err != nil {
		t.Fatalf("CreateBook: %v", err)
	}

	written, err := s.ReplaceBookResources(ctx, bookID, []Resource{
		{Href: "OEBPS/ch1.xhtml", MediaType: "application/xhtml+xml"},
		{Href: "OEBPS/images/cover.jpg", MediaType: "image/jpeg"},
		{Href: "OEBPS/style.css", MediaType: "text/css"},
	})
	if err != nil {
		t.Fatalf("ReplaceBookResources: %v", err)
	}
	if written != 3 {
		t.Fatalf("写入条数 = %d，期望 3", written)
	}

	items, err := s.ListBookResources(ctx, bookID)
	if err != nil {
		t.Fatalf("ListBookResources: %v", err)
	}
	if len(items) != 3 {
		t.Fatalf("资源数 = %d，期望 3", len(items))
	}
	if items[0].Position != 0 || items[2].Position != 2 {
		t.Fatalf("position 未按顺序写入: %+v", items)
	}

	one, err := s.GetBookResource(ctx, bookID, "OEBPS/images/cover.jpg")
	if err != nil {
		t.Fatalf("GetBookResource: %v", err)
	}
	if one.MediaType != "image/jpeg" {
		t.Fatalf("media type = %q", one.MediaType)
	}

	if _, err := s.GetBookResource(ctx, bookID, "missing.xhtml"); !errors.Is(err, ErrResourceNotFound) {
		t.Fatalf("缺失资源应返回 ErrResourceNotFound，实际 %v", err)
	}

	// 整体替换
	if _, err := s.ReplaceBookResources(ctx, bookID, []Resource{{Href: "OEBPS/ch2.xhtml", MediaType: "application/xhtml+xml"}}); err != nil {
		t.Fatalf("ReplaceBookResources again: %v", err)
	}
	items, err = s.ListBookResources(ctx, bookID)
	if err != nil {
		t.Fatalf("ListBookResources: %v", err)
	}
	if len(items) != 1 || items[0].Href != "OEBPS/ch2.xhtml" {
		t.Fatalf("替换后资源 = %+v", items)
	}
}
