package web

import (
	"fmt"
	"io"
	"net/http"
	"strconv"

	"github.com/hyhdsl/nekolibrary/internal/i18n"
)

func (s *Server) adminGuard(w http.ResponseWriter, r *http.Request) (User, bool) {
	user, ok := s.requireUser(w, r)
	if !ok {
		return User{}, false
	}
	if user.Role != "admin" {
		s.renderError(w, r, http.StatusForbidden, &APIError{Status: http.StatusForbidden, Code: "forbidden"})
		return User{}, false
	}
	return user, true
}

func (s *Server) renderAdminPage(w http.ResponseWriter, r *http.Request, page, tab, titleKey string, data map[string]any) {
	user, ok := s.adminGuard(w, r)
	if !ok {
		return
	}
	data["User"] = user
	data["IsAdmin"] = true
	data["Active"] = "admin"
	data["Immersive"] = true
	data["Tab"] = tab
	data["Title"] = s.t(r, titleKey)
	s.render(w, r, http.StatusOK, page, data)
}

func humanBytes(n int64) string {
	const unit = 1024
	if n < unit {
		return fmt.Sprintf("%d B", n)
	}
	div, exp := int64(unit), 0
	for n/div >= unit && exp < 3 {
		div *= unit
		exp++
	}
	return fmt.Sprintf("%.1f %cB", float64(n)/float64(div), "KMGT"[exp])
}

func (s *Server) handleAdminOverview(w http.ResponseWriter, r *http.Request) {
	stats, err := s.client.AdminStats(r.Context(), s.sessionToken(r))
	if err != nil {
		s.renderError(w, r, http.StatusBadGateway, err)
		return
	}
	s.renderAdminPage(w, r, "admin_overview", "overview", "web.admin.nav.overview", map[string]any{
		"Stats":      stats,
		"TotalBytes": humanBytes(stats.TotalBytes),
	})
}

func (s *Server) handleAdminScanPage(w http.ResponseWriter, r *http.Request) {
	root, configRoot, _ := s.client.AdminRoot(r.Context(), s.sessionToken(r))
	toast := ""
	if r.URL.Query().Get("saved") == "1" {
		toast = s.t(r, "web.admin.saved")
	}
	data := map[string]any{
		"Root":       root,
		"ConfigRoot": configRoot,
		"Toast":      toast,
		"Done": r.URL.Query().Get("done") == "1",
		"Res": ScanResult{
			Scanned:          queryInt(r, "scanned"),
			Imported:         queryInt(r, "imported"),
			Updated:          queryInt(r, "updated"),
			SkippedUnchanged: queryInt(r, "skipped"),
			SkippedDuplicate: queryInt(r, "dup"),
			Failed:           queryInt(r, "failed"),
		},
	}
	s.renderAdminPage(w, r, "admin_scan", "scan", "web.admin.nav.scan", data)
}

func (s *Server) handleAdminScanSubmit(w http.ResponseWriter, r *http.Request) {
	if _, ok := s.adminGuard(w, r); !ok {
		return
	}
	_ = r.ParseForm()
	dryRun := r.PostFormValue("dryRun") != ""
	res, err := s.client.Scan(r.Context(), s.sessionToken(r), "", dryRun)
	if err != nil {
		s.renderError(w, r, http.StatusBadGateway, err)
		return
	}
	root, configRoot, _ := s.client.AdminRoot(r.Context(), s.sessionToken(r))
	s.renderAdminPage(w, r, "admin_scan", "scan", "web.admin.nav.scan", map[string]any{
		"Root":       root,
		"ConfigRoot": configRoot,
		"Done":       true,
		"Res":        res,
	})
}

func (s *Server) handleAdminSetRoot(w http.ResponseWriter, r *http.Request) {
	if _, ok := s.adminGuard(w, r); !ok {
		return
	}
	_ = r.ParseForm()
	if _, err := s.client.SetAdminRoot(r.Context(), s.sessionToken(r), r.PostFormValue("root")); err != nil {
		s.renderError(w, r, http.StatusBadGateway, err)
		return
	}
	http.Redirect(w, r, "/admin/scan?saved=1", http.StatusSeeOther)
}

func (s *Server) handleAdminUsersPage(w http.ResponseWriter, r *http.Request) {
	users, err := s.client.AdminUsers(r.Context(), s.sessionToken(r))
	if err != nil {
		s.renderError(w, r, http.StatusBadGateway, err)
		return
	}
	toast := ""
	if r.URL.Query().Get("saved") == "1" {
		toast = s.t(r, "web.admin.saved")
	}
	if r.URL.Query().Get("pw") == "1" {
		toast = s.t(r, "web.admin.pwdone")
	}
	s.renderAdminPage(w, r, "admin_users", "users", "web.admin.nav.users", map[string]any{
		"Users": users,
		"Toast": toast,
	})
}

func (s *Server) handleAdminUserSave(w http.ResponseWriter, r *http.Request) {
	if _, ok := s.adminGuard(w, r); !ok {
		return
	}
	_ = r.ParseForm()
	username := r.PathValue("username")
	if username == "admin" {
		s.renderError(w, r, http.StatusForbidden, &APIError{Status: http.StatusForbidden, Code: "builtin_admin_locked"})
		return
	}
	role := r.PostFormValue("role")
	active := r.PostFormValue("active") == "1"
	if _, err := s.client.AdminUpdateUser(r.Context(), s.sessionToken(r), username, &role, &active); err != nil {
		s.renderError(w, r, http.StatusBadGateway, err)
		return
	}
	if pw := r.PostFormValue("password"); pw != "" {
		if err := s.client.AdminResetPassword(r.Context(), s.sessionToken(r), username, pw); err != nil {
			s.renderError(w, r, http.StatusBadGateway, err)
			return
		}
	}
	http.Redirect(w, r, "/admin/users?saved=1", http.StatusSeeOther)
}

func (s *Server) handleAdminBooksPage(w http.ResponseWriter, r *http.Request) {
	books, err := s.client.AdminBooks(r.Context(), s.sessionToken(r))
	if err != nil {
		s.renderError(w, r, http.StatusBadGateway, err)
		return
	}
	for i := range books {
		books[i].Size = humanBytes(books[i].Bytes)
	}
	toast := ""
	if r.URL.Query().Get("saved") == "1" {
		toast = s.t(r, "web.admin.saved")
	}
	if r.URL.Query().Get("deleted") == "1" {
		toast = s.t(r, "web.admin.deleted")
	}
	if r.URL.Query().Get("cover") == "1" {
		toast = s.t(r, "web.admin.coversaved")
	}
	s.renderAdminPage(w, r, "admin_books", "books", "web.admin.nav.books", map[string]any{
		"Books": books,
		"Toast": toast,
	})
}

func (s *Server) handleAdminBookSave(w http.ResponseWriter, r *http.Request) {
	if _, ok := s.adminGuard(w, r); !ok {
		return
	}
	_ = r.ParseForm()
	id, err := strconv.ParseInt(r.PathValue("id"), 10, 64)
	if err != nil || id <= 0 {
		http.NotFound(w, r)
		return
	}
	fields := map[string]string{
		"title":       r.PostFormValue("title"),
		"author":      r.PostFormValue("author"),
		"language":    r.PostFormValue("language"),
		"description": r.PostFormValue("description"),
	}
	if _, err := s.client.AdminUpdateBook(r.Context(), s.sessionToken(r), id, fields); err != nil {
		s.renderError(w, r, http.StatusBadGateway, err)
		return
	}
	http.Redirect(w, r, "/admin/books?saved=1", http.StatusSeeOther)
}

func (s *Server) handleAdminBookDelete(w http.ResponseWriter, r *http.Request) {
	if _, ok := s.adminGuard(w, r); !ok {
		return
	}
	id, err := strconv.ParseInt(r.PathValue("id"), 10, 64)
	if err != nil || id <= 0 {
		http.NotFound(w, r)
		return
	}
	if err := s.client.AdminDeleteBook(r.Context(), s.sessionToken(r), id); err != nil {
		s.renderError(w, r, http.StatusBadGateway, err)
		return
	}
	http.Redirect(w, r, "/admin/books?deleted=1", http.StatusSeeOther)
}

func (s *Server) handleAdminBookCover(w http.ResponseWriter, r *http.Request) {
	if _, ok := s.adminGuard(w, r); !ok {
		return
	}
	id, err := strconv.ParseInt(r.PathValue("id"), 10, 64)
	if err != nil || id <= 0 {
		http.NotFound(w, r)
		return
	}
	if err := r.ParseMultipartForm(8 << 20); err != nil {
		http.Error(w, "invalid form", http.StatusBadRequest)
		return
	}
	file, header, err := r.FormFile("cover")
	if err != nil {
		http.Error(w, "missing file", http.StatusBadRequest)
		return
	}
	defer file.Close()
	raw, err := io.ReadAll(io.LimitReader(file, 8<<20))
	if err != nil || len(raw) == 0 {
		http.Error(w, "read failed", http.StatusBadRequest)
		return
	}
	ct := header.Header.Get("Content-Type")
	if ct == "" {
		ct = "image/png"
	}
	if err := s.client.PutCover(r.Context(), s.sessionToken(r), id, raw, ct); err != nil {
		s.renderError(w, r, http.StatusBadGateway, err)
		return
	}
	http.Redirect(w, r, "/admin/books?cover=1", http.StatusSeeOther)
}

func queryInt(r *http.Request, key string) int {
	n, _ := strconv.Atoi(r.URL.Query().Get(key))
	return n
}

var _ = i18n.WebAdminTitle
