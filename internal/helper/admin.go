package helper

import (
	"encoding/json"
	"net/http"

	"github.com/hyhdsl/nekolibrary/internal/core"
)


// handleAdminGetRoot 读取生效的书库根目录与启动默认值。
func (s *Server) handleAdminGetRoot(w http.ResponseWriter, r *http.Request, user core.User) {
	root, err := s.svc.LibraryRootPath(r.Context())
	if err != nil {
		writeError(w, err)
		return
	}
	writeJSON(w, http.StatusOK, map[string]any{"root": root, "configRoot": s.svc.ConfigRoot()})
}

// handleAdminSetRoot 保存书库根目录。
func (s *Server) handleAdminSetRoot(w http.ResponseWriter, r *http.Request, user core.User) {
	var body struct {
		Root string `json:"root"`
	}
	if err := json.NewDecoder(r.Body).Decode(&body); err != nil {
		writeJSON(w, http.StatusBadRequest, map[string]any{"message": "invalid body"})
		return
	}
	root, err := s.svc.SetLibraryRootPath(r.Context(), core.ActorFromUser(user), body.Root)
	if err != nil {
		writeError(w, err)
		return
	}
	writeJSON(w, http.StatusOK, map[string]any{"root": root})
}

func (s *Server) handleAdminStats(w http.ResponseWriter, r *http.Request, user core.User) {
	stats, err := s.svc.AdminStats(r.Context(), core.ActorFromUser(user))
	if err != nil {
		writeError(w, err)
		return
	}
	writeJSON(w, http.StatusOK, stats)
}

func (s *Server) handleAdminUsers(w http.ResponseWriter, r *http.Request, user core.User) {
	limit := int(queryInt64(r, "limit", 100))
	offset := int(queryInt64(r, "offset", 0))
	users, err := s.svc.ListUsers(r.Context(), core.ActorFromUser(user), limit, offset)
	if err != nil {
		writeError(w, err)
		return
	}
	out := make([]map[string]any, 0, len(users))
	for _, u := range users {
		out = append(out, userJSON(u))
	}
	writeJSON(w, http.StatusOK, map[string]any{"users": out})
}

func (s *Server) handleAdminUpdateUser(w http.ResponseWriter, r *http.Request, user core.User) {
	username := r.PathValue("username")
	if username == "admin" {
		writeJSON(w, http.StatusForbidden, map[string]any{"code": "builtin_admin_locked", "message": "builtin admin cannot be modified"})
		return
	}
	var body struct {
		Role   *string `json:"role"`
		Active *bool   `json:"active"`
	}
	if err := json.NewDecoder(r.Body).Decode(&body); err != nil {
		writeJSON(w, http.StatusBadRequest, map[string]any{"message": "invalid body"})
		return
	}
	actor := core.ActorFromUser(user)
	updated, err := s.svc.FindUser(r.Context(), username)
	if err != nil {
		writeError(w, err)
		return
	}
	if body.Role != nil {
		role := core.Role(*body.Role)
		updated, err = s.svc.SetUserRole(r.Context(), actor, username, role)
		if err != nil {
			writeError(w, err)
			return
		}
	}
	if body.Active != nil {
		updated, err = s.svc.SetUserActive(r.Context(), actor, username, *body.Active)
		if err != nil {
			writeError(w, err)
			return
		}
	}
	writeJSON(w, http.StatusOK, userJSON(updated))
}

func (s *Server) handleAdminResetPassword(w http.ResponseWriter, r *http.Request, user core.User) {
	username := r.PathValue("username")
	if username == "admin" {
		writeJSON(w, http.StatusForbidden, map[string]any{"code": "builtin_admin_locked", "message": "builtin admin cannot be modified"})
		return
	}
	var body struct {
		Password string `json:"password"`
	}
	if err := json.NewDecoder(r.Body).Decode(&body); err != nil || len(body.Password) < 8 {
		writeJSON(w, http.StatusBadRequest, map[string]any{"code": "weak_password", "message": "password must be at least 8 characters"})
		return
	}
	if err := s.svc.ResetUserPassword(r.Context(), core.ActorFromUser(user), username, body.Password); err != nil {
		writeError(w, err)
		return
	}
	writeJSON(w, http.StatusOK, map[string]any{"reset": true})
}

func (s *Server) handleAdminBooks(w http.ResponseWriter, r *http.Request, user core.User) {
	limit := int(queryInt64(r, "limit", 200))
	offset := int(queryInt64(r, "offset", 0))
	books, err := s.svc.AdminBooks(r.Context(), core.ActorFromUser(user), limit, offset)
	if err != nil {
		writeError(w, err)
		return
	}
	out := make([]map[string]any, 0, len(books))
	for _, b := range books {
		item := bookJSON(b.Book)
		item["formats"] = b.Formats
		item["chapters"] = b.Chapters
		item["bytes"] = b.Bytes
		out = append(out, item)
	}
	writeJSON(w, http.StatusOK, map[string]any{"books": out})
}

func (s *Server) handleAdminUpdateBook(w http.ResponseWriter, r *http.Request, user core.User) {
	id, err := pathInt64(r, "id")
	if err != nil || id <= 0 {
		writeJSON(w, http.StatusBadRequest, map[string]any{"message": "invalid book id"})
		return
	}
	var body struct {
		Title       *string `json:"title"`
		Author      *string `json:"author"`
		Language    *string `json:"language"`
		Description *string `json:"description"`
	}
	if err := json.NewDecoder(r.Body).Decode(&body); err != nil {
		writeJSON(w, http.StatusBadRequest, map[string]any{"message": "invalid body"})
		return
	}
	detail, err := s.svc.BookDetail(r.Context(), id)
	if err != nil {
		writeError(w, err)
		return
	}
	book := detail.Book
	if body.Title != nil {
		book.Title = *body.Title
	}
	if body.Author != nil {
		book.Author = *body.Author
	}
	if body.Language != nil {
		book.Language = *body.Language
	}
	if body.Description != nil {
		book.Description = *body.Description
	}
	updated, err := s.svc.UpdateBook(r.Context(), core.ActorFromUser(user), book)
	if err != nil {
		writeError(w, err)
		return
	}
	writeJSON(w, http.StatusOK, bookJSON(updated))
}

func (s *Server) handleAdminDeleteBook(w http.ResponseWriter, r *http.Request, user core.User) {
	id, err := pathInt64(r, "id")
	if err != nil || id <= 0 {
		writeJSON(w, http.StatusBadRequest, map[string]any{"message": "invalid book id"})
		return
	}
	if err := s.svc.DeleteBook(r.Context(), core.ActorFromUser(user), id); err != nil {
		writeError(w, err)
		return
	}
	w.WriteHeader(http.StatusNoContent)
}
