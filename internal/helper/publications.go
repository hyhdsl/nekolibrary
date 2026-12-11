package helper

import (
	"net/http"
	"net/url"

	"github.com/hyhdsl/nekolibrary/internal/core"
)

// webpubContext 是 Readium Web Publication Manifest 的上下文地址。
const webpubContext = "https://readium.org/webpub-manifest/context.jsonld"

func (s *Server) handlePublicationManifest(w http.ResponseWriter, r *http.Request, _ core.User) {
	id, err := pathInt64(r, "id")
	if err != nil {
		writeJSON(w, http.StatusBadRequest, map[string]any{"message": "invalid book id"})
		return
	}

	m, err := s.svc.Manifest(r.Context(), id)
	if err != nil {
		writeError(w, err)
		return
	}

	metadata := map[string]any{"title": m.Title}
	if m.Author != "" {
		metadata["author"] = m.Author
	}
	if m.Language != "" {
		metadata["language"] = m.Language
	}
	if m.Identifier != "" {
		metadata["identifier"] = m.Identifier
	}

	writeJSON(w, http.StatusOK, map[string]any{
		"@context":     webpubContext,
		"metadata":     metadata,
		"readingOrder": m.ReadingOrder,
		"resources":    m.Resources,
	})
}

func (s *Server) handlePublicationResource(w http.ResponseWriter, r *http.Request, _ core.User) {
	id, err := pathInt64(r, "id")
	if err != nil {
		writeJSON(w, http.StatusBadRequest, map[string]any{"message": "invalid book id"})
		return
	}

	href := r.PathValue("href")
	if unescaped, err := url.PathUnescape(href); err == nil {
		href = unescaped
	}
	if href == "" {
		writeJSON(w, http.StatusBadRequest, map[string]any{"message": "href is required"})
		return
	}

	data, mediaType, err := s.svc.ReadResource(r.Context(), id, href)
	if err != nil {
		writeError(w, err)
		return
	}
	if mediaType == "" {
		mediaType = "application/octet-stream"
	}

	w.Header().Set("Content-Type", mediaType)
	w.Header().Set("Cache-Control", "public, max-age=86400")
	w.Header().Set("X-Content-Type-Options", "nosniff")
	w.WriteHeader(http.StatusOK)
	_, _ = w.Write(data)
}
