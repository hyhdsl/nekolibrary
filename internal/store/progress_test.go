package store

import (
	"context"
	"errors"
	"testing"
	"time"
)

func TestProgressUpsertAndGet(t *testing.T) {
	ctx := context.Background()
	s := openMigratedStore(t)

	userID, err := s.CreateUser(ctx, User{Username: "reader", PasswordHash: "x"})
	if err != nil {
		t.Fatalf("CreateUser: %v", err)
	}
	bookID, err := s.CreateBook(ctx, Book{Title: "进度测试"})
	if err != nil {
		t.Fatalf("CreateBook: %v", err)
	}
	if _, err := s.ReplaceChapters(ctx, bookID, []Chapter{
		{Ordinal: 0, Title: "一", Href: "1.xhtml"},
		{Ordinal: 1, Title: "二", Href: "2.xhtml"},
	}); err != nil {
		t.Fatalf("ReplaceChapters: %v", err)
	}
	chapters, err := s.ListChapters(ctx, bookID)
	if err != nil {
		t.Fatalf("ListChapters: %v", err)
	}

	if _, err := s.GetProgress(ctx, userID, bookID); !errors.Is(err, ErrProgressNotFound) {
		t.Fatalf("初始 GetProgress 错误 = %v，期望 ErrProgressNotFound", err)
	}

	chapterID := chapters[1].ID
	if err := s.SetProgress(ctx, Progress{
		UserID:          userID,
		BookID:          bookID,
		ChapterID:       &chapterID,
		CharOffset:      120,
		PercentPermille: 420,
	}); err != nil {
		t.Fatalf("SetProgress: %v", err)
	}

	got, err := s.GetProgress(ctx, userID, bookID)
	if err != nil {
		t.Fatalf("GetProgress: %v", err)
	}
	if got.ChapterID == nil || *got.ChapterID != chapterID {
		t.Fatalf("章节定位丢失: %+v", got)
	}
	if got.CharOffset != 120 || got.PercentPermille != 420 {
		t.Fatalf("进度字段不符: %+v", got)
	}
	if got.Percent() < 0.41 || got.Percent() > 0.43 {
		t.Fatalf("Percent() = %v", got.Percent())
	}

	// 覆盖写：同一 (user, book) 只有一行
	if err := s.SetProgress(ctx, Progress{
		UserID:          userID,
		BookID:          bookID,
		ChapterID:       nil,
		CharOffset:      0,
		PercentPermille: 55,
	}); err != nil {
		t.Fatalf("覆盖 SetProgress: %v", err)
	}
	got, err = s.GetProgress(ctx, userID, bookID)
	if err != nil {
		t.Fatalf("覆盖后 GetProgress: %v", err)
	}
	if got.PercentPermille != 55 || got.ChapterID != nil {
		t.Fatalf("覆盖未生效: %+v", got)
	}
}

func TestProgressValidation(t *testing.T) {
	ctx := context.Background()
	s := openMigratedStore(t)

	userID, err := s.CreateUser(ctx, User{Username: "v", PasswordHash: "x"})
	if err != nil {
		t.Fatalf("CreateUser: %v", err)
	}
	bookID, err := s.CreateBook(ctx, Book{Title: "校验"})
	if err != nil {
		t.Fatalf("CreateBook: %v", err)
	}

	if err := s.SetProgress(ctx, Progress{BookID: bookID}); err == nil {
		t.Fatal("缺少用户应报错")
	}
	if err := s.SetProgress(ctx, Progress{UserID: userID}); err == nil {
		t.Fatal("缺少书籍应报错")
	}
	if err := s.SetProgress(ctx, Progress{UserID: userID, BookID: bookID, CharOffset: -1}); err == nil {
		t.Fatal("负偏移应报错")
	}
	if err := s.SetProgress(ctx, Progress{UserID: userID, BookID: bookID, PercentPermille: 1001}); err == nil {
		t.Fatal("千分比超过 1000 应报错")
	}
}

func TestProgressListOrderAndDelete(t *testing.T) {
	ctx := context.Background()
	s := openMigratedStore(t)

	userID, err := s.CreateUser(ctx, User{Username: "lister", PasswordHash: "x"})
	if err != nil {
		t.Fatalf("CreateUser: %v", err)
	}

	bookA, err := s.CreateBook(ctx, Book{Title: "A"})
	if err != nil {
		t.Fatalf("CreateBook A: %v", err)
	}
	bookB, err := s.CreateBook(ctx, Book{Title: "B"})
	if err != nil {
		t.Fatalf("CreateBook B: %v", err)
	}

	if err := s.SetProgress(ctx, Progress{UserID: userID, BookID: bookA, PercentPermille: 100}); err != nil {
		t.Fatalf("SetProgress A: %v", err)
	}
	time.Sleep(1100 * time.Millisecond) // updated_at 是秒级
	if err := s.SetProgress(ctx, Progress{UserID: userID, BookID: bookB, PercentPermille: 200}); err != nil {
		t.Fatalf("SetProgress B: %v", err)
	}

	list, err := s.ListProgressByUser(ctx, userID)
	if err != nil {
		t.Fatalf("ListProgressByUser: %v", err)
	}
	if len(list) != 2 {
		t.Fatalf("进度条数 = %d，期望 2", len(list))
	}
	if list[0].BookID != bookB {
		t.Fatalf("应把最近阅读的 B 排在前面，实际 %+v", list)
	}

	ok, err := s.DeleteProgress(ctx, userID, bookA)
	if err != nil || !ok {
		t.Fatalf("DeleteProgress = %v, %v", ok, err)
	}
	if _, err := s.GetProgress(ctx, userID, bookA); !errors.Is(err, ErrProgressNotFound) {
		t.Fatalf("删除后仍能读到: %v", err)
	}
}

func TestProgressCascades(t *testing.T) {
	ctx := context.Background()
	s := openMigratedStore(t)

	userID, err := s.CreateUser(ctx, User{Username: "casc", PasswordHash: "x"})
	if err != nil {
		t.Fatalf("CreateUser: %v", err)
	}
	bookID, err := s.CreateBook(ctx, Book{Title: "级联"})
	if err != nil {
		t.Fatalf("CreateBook: %v", err)
	}
	if _, err := s.ReplaceChapters(ctx, bookID, []Chapter{{Ordinal: 0, Title: "c", Href: "c.xhtml"}}); err != nil {
		t.Fatalf("ReplaceChapters: %v", err)
	}
	chapters, err := s.ListChapters(ctx, bookID)
	if err != nil {
		t.Fatalf("ListChapters: %v", err)
	}
	chapterID := chapters[0].ID

	if err := s.SetProgress(ctx, Progress{
		UserID: userID, BookID: bookID, ChapterID: &chapterID, PercentPermille: 300,
	}); err != nil {
		t.Fatalf("SetProgress: %v", err)
	}

	// 删章节：chapter_id 应置空，进度本身保留
	if _, err := s.DB().ExecContext(ctx, "DELETE FROM chapters WHERE id = ?", chapterID); err != nil {
		t.Fatalf("删除章节: %v", err)
	}
	got, err := s.GetProgress(ctx, userID, bookID)
	if err != nil {
		t.Fatalf("删章节后 GetProgress: %v", err)
	}
	if got.ChapterID != nil {
		t.Fatalf("章节删除后 chapter_id 应为 NULL，实际 %d", *got.ChapterID)
	}

	// 删用户：进度整行消失
	if _, err := s.DeleteUser(ctx, userID); err != nil {
		t.Fatalf("DeleteUser: %v", err)
	}
	if _, err := s.GetProgress(ctx, userID, bookID); !errors.Is(err, ErrProgressNotFound) {
		t.Fatalf("删用户后进度仍在: %v", err)
	}
}
