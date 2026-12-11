package helper

import (
	"net/http"
	"strconv"
	"strings"
	"time"

	"github.com/hyhdsl/nekolibrary/internal/core"
)

func (s *Server) handleHealth(w http.ResponseWriter, r *http.Request) {
	version, err := s.svc.SchemaVersion(r.Context())
	if err != nil {
		writeError(w, err)
		return
	}
	writeJSON(w, http.StatusOK, map[string]any{
		"status":        "ok",
		"schemaVersion": version,
		"libraryRoot":   s.svc.LibraryRoot(),
	})
}

func (s *Server) handleLogin(w http.ResponseWriter, r *http.Request) {
	body, err := decodeBody(r)
	if err != nil {
		writeJSON(w, http.StatusBadRequest, map[string]any{"message": "invalid json"})
		return
	}

	res, err := s.svc.Login(r.Context(),
		bodyString(body, "username"), bodyString(body, "password"),
		r.UserAgent(), sessionTTL)
	if err != nil {
		writeError(w, err)
		return
	}

	writeJSON(w, http.StatusOK, map[string]any{
		"token":     res.Token,
		"expiresAt": res.Session.ExpiresAt.Format(time.RFC3339),
		"user": map[string]any{
			"id":       res.User.ID.String(),
			"username": res.User.Username,
			"role":     string(res.User.Role),
		},
	})
}

func (s *Server) handleListBooks(w http.ResponseWriter, r *http.Request, _ core.User) {
	limit := queryInt(r, "limit", 50)
	offset := queryInt(r, "offset", 0)

	books, err := s.svc.ListBooks(r.Context(), limit, offset)
	if err != nil {
		writeError(w, err)
		return
	}

	items := make([]map[string]any, 0, len(books))
	for _, b := range books {
		items = append(items, bookJSON(b))
	}
	writeJSON(w, http.StatusOK, map[string]any{"items": items, "limit": limit, "offset": offset})
}

func (s *Server) handleBookDetail(w http.ResponseWriter, r *http.Request, _ core.User) {
	id, err := pathInt64(r, "id")
	if err != nil {
		writeJSON(w, http.StatusBadRequest, map[string]any{"message": "invalid book id"})
		return
	}

	detail, err := s.svc.BookDetail(r.Context(), id)
	if err != nil {
		writeError(w, err)
		return
	}

	files := make([]map[string]any, 0, len(detail.Files))
	for _, f := range detail.Files {
		files = append(files, map[string]any{
			"id":           f.ID,
			"format":       f.Format,
			"sizeBytes":    f.SizeBytes,
			"path":         f.Path,
			"originalName": f.OriginalName,
			"coverHref":    f.CoverHref,
			"pageCount":    f.PageCount,
			"contentHash":  f.ContentHash.String(),
		})
	}

	chapters := make([]map[string]any, 0, len(detail.Chapters))
	for _, c := range detail.Chapters {
		chapters = append(chapters, map[string]any{
			"id":        c.ID,
			"ordinal":   c.Ordinal,
			"title":     c.Title,
			"href":      c.Href,
			"depth":     c.Depth,
			"charCount": c.CharCount,
		})
	}

	writeJSON(w, http.StatusOK, map[string]any{
		"book":     bookJSON(detail.Book),
		"files":    files,
		"chapters": chapters,
	})
}

func (s *Server) handleChapterContent(w http.ResponseWriter, r *http.Request, _ core.User) {
	chapterID, err := pathInt64(r, "id")
	if err != nil {
		writeJSON(w, http.StatusBadRequest, map[string]any{"message": "invalid chapter id"})
		return
	}
	bookID := queryInt64(r, "bookId", 0)
	if bookID <= 0 {
		writeJSON(w, http.StatusBadRequest, map[string]any{"message": "bookId is required"})
		return
	}

	content, err := s.svc.ChapterContent(r.Context(), bookID, chapterID)
	if err != nil {
		writeError(w, err)
		return
	}

	writeJSON(w, http.StatusOK, map[string]any{
		"format": content.Format,
		"mime":   content.MIME,
		"text":   content.Text,
		"raw":    string(content.Raw),
	})
}

func (s *Server) handleContinueReading(w http.ResponseWriter, r *http.Request, user core.User) {
	limit := queryInt(r, "limit", 10)

	items, err := s.svc.ContinueReading(r.Context(), user.ID, limit)
	if err != nil {
		writeError(w, err)
		return
	}

	out := make([]map[string]any, 0, len(items))
	for _, it := range items {
		out = append(out, map[string]any{
			"book":     bookJSON(it.Book),
			"progress": progressJSON(it.Progress),
		})
	}
	writeJSON(w, http.StatusOK, map[string]any{"items": out})
}

func (s *Server) handleSetProgress(w http.ResponseWriter, r *http.Request, user core.User) {
	body, err := decodeBody(r)
	if err != nil {
		writeJSON(w, http.StatusBadRequest, map[string]any{"message": "invalid json"})
		return
	}

	bookID := bodyInt64(body, "bookId")
	if bookID <= 0 {
		writeJSON(w, http.StatusBadRequest, map[string]any{"message": "bookId is required"})
		return
	}

	// 进度永远归属当前令牌的用户，忽略请求体里的任何用户字段。
	progress := core.Progress{
		UserID:          user.ID,
		BookID:          bookID,
		CharOffset:      int(bodyInt64(body, "charOffset")),
		PercentPermille: int(bodyInt64(body, "percentPermille")),
	}
	if chapterID := bodyInt64(body, "chapterId"); chapterID > 0 {
		progress.ChapterID = &chapterID
	}

	if err := s.svc.SetProgress(r.Context(), progress); err != nil {
		writeError(w, err)
		return
	}
	writeJSON(w, http.StatusNoContent, nil)
}

func (s *Server) handleScan(w http.ResponseWriter, r *http.Request, user core.User) {
	body, err := decodeBody(r)
	if err != nil {
		writeJSON(w, http.StatusBadRequest, map[string]any{"message": "invalid json"})
		return
	}

	root := bodyString(body, "root")
	if strings.TrimSpace(root) == "" {
		root, _ = s.svc.LibraryRootPath(r.Context())
	}
	report, err := s.svc.Scan(r.Context(), core.ActorFromUser(user), root, bodyBool(body, "dryRun"))
	if err != nil {
		writeError(w, err)
		return
	}

	items := make([]map[string]any, 0, len(report.Items))
	for _, it := range report.Items {
		items = append(items, map[string]any{
			"path":   it.Path,
			"title":  it.Title,
			"status": it.Status,
			"bookId": it.BookID,
		})
	}

	errs := make([]map[string]any, 0, len(report.Errors))
	for _, e := range report.Errors {
		errs = append(errs, map[string]any{"path": e.Path, "message": e.Err.Error()})
	}

	writeJSON(w, http.StatusOK, map[string]any{
		"scanned":          report.Scanned,
		"imported":         report.Imported,
		"updated":          report.Updated,
		"skippedUnchanged": report.SkippedUnchanged,
		"skippedDuplicate": report.SkippedDuplicate,
		"failed":           report.Failed,
		"items":            items,
		"errors":           errs,
	})
}

func bookJSON(b core.Book) map[string]any {
	return map[string]any{
		"id":          b.ID,
		"title":       b.Title,
		"author":      b.Author,
		"language":    b.Language,
		"identifier":  b.Identifier,
		"description": b.Description,
		"coverPath":   b.CoverPath,
	}
}

func progressJSON(p core.Progress) map[string]any {
	out := map[string]any{
		"bookId":          p.BookID,
		"charOffset":      p.CharOffset,
		"percentPermille": p.PercentPermille,
		"percent":         p.Percent(),
		"updatedAt":       p.UpdatedAt.Format(time.RFC3339),
	}
	if p.ChapterID != nil {
		out["chapterId"] = *p.ChapterID
	}
	return out
}

func queryInt(r *http.Request, key string, fallback int) int {
	raw := r.URL.Query().Get(key)
	if raw == "" {
		return fallback
	}
	v, err := strconv.Atoi(raw)
	if err != nil {
		return fallback
	}
	return v
}

func queryInt64(r *http.Request, key string, fallback int64) int64 {
	raw := r.URL.Query().Get(key)
	if raw == "" {
		return fallback
	}
	v, err := strconv.ParseInt(raw, 10, 64)
	if err != nil {
		return fallback
	}
	return v
}

func pathInt64(r *http.Request, key string) (int64, error) {
	return strconv.ParseInt(r.PathValue(key), 10, 64)
}
