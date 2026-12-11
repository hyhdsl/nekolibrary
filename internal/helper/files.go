package helper

import (
	"io"
	"net/http"
	"path"
	"strings"

	"github.com/hyhdsl/nekolibrary/internal/core"
)

func (s *Server) handleBookFile(w http.ResponseWriter, r *http.Request, _ core.User) {
	id, err := pathInt64(r, "id")
	if err != nil || id <= 0 {
		writeJSON(w, http.StatusBadRequest, map[string]any{"message": "invalid book id"})
		return
	}
	format := strings.ToLower(strings.TrimSpace(r.URL.Query().Get("format")))
	if format == "" {
		format = "pdf"
	}

	fh, meta, err := s.svc.OpenBookFile(r.Context(), id, format)
	if err != nil {
		writeError(w, err)
		return
	}
	defer func() { _ = fh.Close() }()

	info, err := fh.Stat()
	if err != nil {
		writeError(w, err)
		return
	}

	w.Header().Set("Content-Type", pdfContentType(meta.Format))
	w.Header().Set("Cache-Control", "private, max-age=3600")
	http.ServeContent(w, r, path.Base(meta.Path), info.ModTime(), fh)
}


// handleGetProgress 读取当前用户在某本书上的进度。
func (s *Server) handleGetProgress(w http.ResponseWriter, r *http.Request, user core.User) {
	bookID := queryInt64(r, "bookId", 0)
	if bookID <= 0 {
		writeJSON(w, http.StatusBadRequest, map[string]any{"message": "bookId is required"})
		return
	}
	p, err := s.svc.GetProgress(r.Context(), user.ID, bookID)
	if err != nil {
		writeError(w, err)
		return
	}
	writeJSON(w, http.StatusOK, progressJSON(p))
}

// handleSetBookCover 接收原始图片字节作为封面（PDF 首页渲染后上传）。
func (s *Server) handleSetBookCover(w http.ResponseWriter, r *http.Request, _ core.User) {
	id, err := pathInt64(r, "id")
	if err != nil || id <= 0 {
		writeJSON(w, http.StatusBadRequest, map[string]any{"message": "invalid book id"})
		return
	}
	raw, err := io.ReadAll(io.LimitReader(r.Body, 8<<20+1))
	if err != nil {
		writeJSON(w, http.StatusBadRequest, map[string]any{"message": "read body failed"})
		return
	}
	if len(raw) == 0 || len(raw) > 8<<20 {
		writeJSON(w, http.StatusBadRequest, map[string]any{"message": "invalid cover size"})
		return
	}
	ext := ".png"
	if ct := r.Header.Get("Content-Type"); strings.Contains(ct, "jpeg") || strings.Contains(ct, "jpg") {
		ext = ".jpg"
	}
	path, err := s.svc.SetBookCoverBytes(r.Context(), id, raw, ext)
	if err != nil {
		writeError(w, err)
		return
	}
	writeJSON(w, http.StatusOK, map[string]any{"coverPath": path})
}

func pdfContentType(format string) string {
	switch strings.ToLower(format) {
	case "pdf":
		return "application/pdf"
	case "epub":
		return "application/epub+zip"
	default:
		return "application/octet-stream"
	}
}
