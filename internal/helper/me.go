package helper

import (
	"net/http"
	"os"
	"time"

	"github.com/hyhdsl/nekolibrary/internal/core"
	"github.com/hyhdsl/nekolibrary/internal/uuidv7"
)

func userJSON(u core.User) map[string]any {
	return map[string]any{
		"id":          u.ID.String(),
		"username":    u.Username,
		"displayName": u.DisplayName,
		"email":       u.Email,
		"role":        string(u.Role),
		"active":      u.IsActive,
	}
}

func (s *Server) handleMe(w http.ResponseWriter, _ *http.Request, user core.User) {
	writeJSON(w, http.StatusOK, userJSON(user))
}

func (s *Server) handleUpdateProfile(w http.ResponseWriter, r *http.Request, user core.User) {
	body, err := decodeBody(r)
	if err != nil {
		writeJSON(w, http.StatusBadRequest, map[string]any{"message": "invalid json"})
		return
	}

	updated, err := s.svc.UpdateOwnProfile(r.Context(), user.ID,
		bodyString(body, "displayName"), bodyString(body, "email"))
	if err != nil {
		writeError(w, err)
		return
	}
	writeJSON(w, http.StatusOK, userJSON(updated))
}

func (s *Server) handleChangePassword(w http.ResponseWriter, r *http.Request, user core.User) {
	body, err := decodeBody(r)
	if err != nil {
		writeJSON(w, http.StatusBadRequest, map[string]any{"message": "invalid json"})
		return
	}

	if err := s.svc.ChangeOwnPassword(r.Context(), user.ID,
		bodyString(body, "oldPassword"), bodyString(body, "newPassword")); err != nil {
		writeError(w, err)
		return
	}
	writeJSON(w, http.StatusNoContent, nil)
}

func (s *Server) handleListMySettings(w http.ResponseWriter, r *http.Request, user core.User) {
	items, err := s.svc.ListMySettings(r.Context(), user.ID)
	if err != nil {
		writeError(w, err)
		return
	}
	out := make([]map[string]any, 0, len(items))
	for _, item := range items {
		out = append(out, map[string]any{
			"name":      item.Name,
			"value":     item.Value,
			"updatedAt": item.UpdatedAt.Format(time.RFC3339),
		})
	}
	writeJSON(w, http.StatusOK, map[string]any{"items": out})
}

func (s *Server) handleSetMySetting(w http.ResponseWriter, r *http.Request, user core.User) {
	body, err := decodeBody(r)
	if err != nil {
		writeJSON(w, http.StatusBadRequest, map[string]any{"message": "invalid json"})
		return
	}
	name := r.PathValue("name")
	if name == "" {
		writeJSON(w, http.StatusBadRequest, map[string]any{"message": "name is required"})
		return
	}

	if err := s.svc.SetMySetting(r.Context(), user.ID, name, bodyString(body, "value")); err != nil {
		writeError(w, err)
		return
	}
	writeJSON(w, http.StatusNoContent, nil)
}

func (s *Server) handleDeleteMySetting(w http.ResponseWriter, r *http.Request, user core.User) {
	name := r.PathValue("name")
	ok, err := s.svc.DeleteMySetting(r.Context(), user.ID, name)
	if err != nil {
		writeError(w, err)
		return
	}
	if !ok {
		writeJSON(w, http.StatusNotFound, map[string]any{"message": "setting not found"})
		return
	}
	writeJSON(w, http.StatusNoContent, nil)
}

func (s *Server) handleListMySessions(w http.ResponseWriter, r *http.Request, user core.User) {
	sessions, err := s.svc.ListMySessions(r.Context(), user.ID)
	if err != nil {
		writeError(w, err)
		return
	}

	now := time.Now()
	out := make([]map[string]any, 0, len(sessions))
	for _, sess := range sessions {
		out = append(out, map[string]any{
			"id":        sess.ID.String(),
			"userAgent": sess.UserAgent,
			"createdAt": sess.CreatedAt.Format(time.RFC3339),
			"expiresAt": sess.ExpiresAt.Format(time.RFC3339),
			"expired":   sess.IsExpired(now),
		})
	}
	writeJSON(w, http.StatusOK, map[string]any{"items": out})
}

func (s *Server) handleRevokeMySession(w http.ResponseWriter, r *http.Request, user core.User) {
	id, err := uuidv7.Parse(r.PathValue("id"))
	if err != nil {
		writeJSON(w, http.StatusBadRequest, map[string]any{"message": "invalid session id"})
		return
	}

	ok, err := s.svc.RevokeMySession(r.Context(), user.ID, id)
	if err != nil {
		writeError(w, err)
		return
	}
	if !ok {
		writeJSON(w, http.StatusNotFound, map[string]any{"message": "session not found"})
		return
	}
	writeJSON(w, http.StatusNoContent, nil)
}

func (s *Server) handleBookCover(w http.ResponseWriter, r *http.Request, _ core.User) {
	id, err := pathInt64(r, "id")
	if err != nil {
		writeJSON(w, http.StatusBadRequest, map[string]any{"message": "invalid book id"})
		return
	}

	full, mime, ok := s.svc.CoverFile(r.Context(), id)
	if !ok {
		writeJSON(w, http.StatusNotFound, map[string]any{"message": "cover not found"})
		return
	}

	f, err := os.Open(full)
	if err != nil {
		writeJSON(w, http.StatusNotFound, map[string]any{"message": "cover not found"})
		return
	}
	defer func() { _ = f.Close() }()

	w.Header().Set("Content-Type", mime)
	http.ServeContent(w, r, full, time.Time{}, f)
}
