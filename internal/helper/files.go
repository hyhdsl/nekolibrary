package helper

import (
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
