package web

import (
	"encoding/json"
	"fmt"
	"io"
	"io/fs"
	"mime"
	"net/http"
	"net/url"
	"path"
	"strconv"
	"strings"
	"unicode"
	"unicode/utf8"

	"github.com/hyhdsl/nekolibrary/internal/i18n"
)

func (s *Server) t(r *http.Request, key string, args ...any) string {
	return i18n.T(langOf(r), key, args...)
}

func (s *Server) sessionToken(r *http.Request) string {
	c, err := r.Cookie(sessionCookie)
	if err != nil {
		return ""
	}
	return c.Value
}

func (s *Server) setSession(w http.ResponseWriter, r *http.Request, token string) {
	http.SetCookie(w, &http.Cookie{
		Name:     sessionCookie,
		Value:    token,
		Path:     "/",
		HttpOnly: true,
		SameSite: http.SameSiteLaxMode,
		Secure:   r.TLS != nil,
		MaxAge:   7 * 24 * 3600,
	})
}

func (s *Server) clearSession(w http.ResponseWriter) {
	http.SetCookie(w, &http.Cookie{
		Name:     sessionCookie,
		Value:    "",
		Path:     "/",
		HttpOnly: true,
		SameSite: http.SameSiteLaxMode,
		MaxAge:   -1,
	})
}

func (s *Server) redirectLogin(w http.ResponseWriter, r *http.Request) {
	next := r.URL.RequestURI()
	http.Redirect(w, r, "/login?next="+urlEncode(next), http.StatusSeeOther)
}

func urlEncode(v string) string { return url.QueryEscape(v) }

// requireUser 校验会话；未登录时重定向到登录页。
func (s *Server) requireUser(w http.ResponseWriter, r *http.Request) (User, bool) {
	token := s.sessionToken(r)
	if token == "" {
		s.redirectLogin(w, r)
		return User{}, false
	}
	user, err := s.client.Me(r.Context(), token)
	if err != nil {
		if api, ok := err.(*APIError); ok && api.Status == http.StatusUnauthorized {
			s.clearSession(w)
			s.redirectLogin(w, r)
			return User{}, false
		}
		s.renderError(w, r, http.StatusBadGateway, err)
		return User{}, false
	}
	return user, true
}

func (s *Server) handleHealth(w http.ResponseWriter, _ *http.Request) {
	w.Header().Set("Content-Type", "application/json")
	_, _ = w.Write([]byte("{\"status\":\"ok\"}"))
}

func (s *Server) handleStatic(w http.ResponseWriter, r *http.Request) {
	name := path.Clean(r.PathValue("path"))
	if strings.HasPrefix(name, "..") {
		http.NotFound(w, r)
		return
	}
	data, err := readStatic(s.staticFS, name)
	if err != nil {
		http.NotFound(w, r)
		return
	}
	if ext := path.Ext(name); ext == ".mjs" || ext == ".js" {
		w.Header().Set("Content-Type", "text/javascript; charset=utf-8")
	} else if ct := mime.TypeByExtension(ext); ct != "" {
		w.Header().Set("Content-Type", ct)
	}
	w.Header().Set("Cache-Control", "public, max-age=31536000, immutable")
	w.Header().Set("X-Content-Type-Options", "nosniff")
	_, _ = w.Write(data)
}

func (s *Server) handleLoginPage(w http.ResponseWriter, r *http.Request) {
	if token := s.sessionToken(r); token != "" {
		if _, err := s.client.Me(r.Context(), token); err == nil {
			http.Redirect(w, r, "/", http.StatusSeeOther)
			return
		}
	}
	next := r.URL.Query().Get("next")
	if next == "" || !strings.HasPrefix(next, "/") {
		next = "/"
	}
	s.render(w, r, http.StatusOK, "login", map[string]any{
		"Title": s.t(r, i18n.WebLoginTitle),
		"Next":  next,
	})
}

func (s *Server) handleLogin(w http.ResponseWriter, r *http.Request) {
	if err := r.ParseForm(); err != nil {
		s.renderError(w, r, http.StatusBadRequest, err)
		return
	}
	username := strings.TrimSpace(r.PostFormValue("username"))
	password := r.PostFormValue("password")
	next := r.PostFormValue("next")
	if next == "" || !strings.HasPrefix(next, "/") {
		next = "/"
	}

	token, _, err := s.client.Login(r.Context(), username, password)
	if err != nil {
		message := s.t(r, i18n.WebCommonError)
		if api, ok := err.(*APIError); ok && api.Code != "" {
			key := i18n.ErrKeyPrefix + api.Code
			if _, found := i18n.Lookup(langOf(r), key); found {
				message = s.t(r, key)
			}
		}
		s.render(w, r, http.StatusUnauthorized, "login", map[string]any{
			"Title": s.t(r, i18n.WebLoginTitle),
			"Next":  next,
			"Error": message,
		})
		return
	}

	s.setSession(w, r, token)
	http.Redirect(w, r, next, http.StatusSeeOther)
}

func (s *Server) handleLogout(w http.ResponseWriter, r *http.Request) {
	s.clearSession(w)
	http.Redirect(w, r, "/login", http.StatusSeeOther)
}

func (s *Server) handleTheme(w http.ResponseWriter, r *http.Request) {
	mode := r.PathValue("mode")
	switch mode {
	case "light", "dark", "auto":
	default:
		mode = "auto"
	}
	http.SetCookie(w, &http.Cookie{
		Name:     themeCookie,
		Value:    mode,
		Path:     "/",
		SameSite: http.SameSiteLaxMode,
		MaxAge:   365 * 24 * 3600,
	})
	next := r.URL.Query().Get("next")
	if next == "" || !strings.HasPrefix(next, "/") {
		next = "/"
	}
	http.Redirect(w, r, next, http.StatusSeeOther)
}

func (s *Server) handleBooks(w http.ResponseWriter, r *http.Request) {
	user, ok := s.requireUser(w, r)
	if !ok {
		return
	}
	token := s.sessionToken(r)

	books, err := s.client.Books(r.Context(), token, 50, 0)
	if err != nil {
		s.renderError(w, r, http.StatusBadGateway, err)
		return
	}
	cont, err := s.client.Continue(r.Context(), token, 5)
	if err != nil {
		cont = nil
	}

	progress := map[int64]int{}
	for _, it := range cont {
		progress[it.Book.ID] = percentOf(it.Progress)
	}

	items := make([]map[string]any, 0, len(books))
	for _, b := range books {
		item := map[string]any{
			"ID":     b.ID,
			"Title":  b.Title,
			"Author": b.Author,
			"Cover":  b.CoverPath != "",
			"Initial": initialOf(b.Title),
		}
		if pct, ok := progress[b.ID]; ok {
			item["Percent"] = pct
			item["ProgressLabel"] = s.t(r, i18n.WebShelfRead, pct)
		}
		items = append(items, item)
	}

	s.render(w, r, http.StatusOK, "books", map[string]any{
		"Title":    s.t(r, i18n.WebShelfTitle),
		"User":     user,
		"Active":   "books",
		"Books":    items,
		"Total":    len(items),
		"IsAdmin":  user.Role == "admin",
	})
}

func (s *Server) handleBook(w http.ResponseWriter, r *http.Request) {
	user, ok := s.requireUser(w, r)
	if !ok {
		return
	}
	id, err := strconv.ParseInt(r.PathValue("id"), 10, 64)
	if err != nil || id <= 0 {
		s.renderError(w, r, http.StatusNotFound, &APIError{Status: 404, Code: "book_not_found"})
		return
	}

	detail, err := s.client.Detail(r.Context(), s.sessionToken(r), id)
	if err != nil {
		s.renderError(w, r, http.StatusBadGateway, err)
		return
	}

	chapters := make([]map[string]any, 0, len(detail.Chapters))
	var first int64
	for idx, c := range detail.Chapters {
		if idx == 0 {
			first = c.ID
		}
		chapters = append(chapters, map[string]any{
			"ID":        c.ID,
			"Title":     c.Title,
			"CharCount": c.CharCount,
		})
	}

	var format string
	var cover bool
	for _, f := range detail.Files {
		if format == "" {
			format = f.Format
		}
		if f.CoverHref != "" {
			cover = true
		}
	}
	if detail.Book.CoverPath != "" {
		cover = true
	}

	s.render(w, r, http.StatusOK, "book", map[string]any{
		"Title": detail.Book.Title,
		"User":  user,
		"Active": "books",
		"Book": map[string]any{
			"ID":          detail.Book.ID,
			"Title":       detail.Book.Title,
			"Author":      detail.Book.Author,
			"Description": detail.Book.Description,
		},
		"Chapters":     chapters,
		"FirstChapter": first,
		"Format":       format,
		"Cover":        cover,
		"Initial":      initialOf(detail.Book.Title),
	})
}

func (s *Server) handleReader(w http.ResponseWriter, r *http.Request) {
	user, ok := s.requireUser(w, r)
	if !ok {
		return
	}
	bookID, err1 := strconv.ParseInt(r.PathValue("book"), 10, 64)
	chapterID, err2 := strconv.ParseInt(r.PathValue("chapter"), 10, 64)
	if err1 != nil || err2 != nil || bookID <= 0 || chapterID <= 0 {
		s.renderError(w, r, http.StatusNotFound, &APIError{Status: 404, Code: "chapter_not_found"})
		return
	}

	token := s.sessionToken(r)
	detail, err := s.client.Detail(r.Context(), token, bookID)
	if err != nil {
		s.renderError(w, r, http.StatusBadGateway, err)
		return
	}

	idx := -1
	for i, c := range detail.Chapters {
		if c.ID == chapterID {
			idx = i
			break
		}
	}
	if idx < 0 {
		s.renderError(w, r, http.StatusNotFound, &APIError{Status: 404, Code: "chapter_not_found"})
		return
	}

	format := ""
	hasEPUB := false
	hasPDF := false
	totalPages := 0
	for _, f := range detail.Files {
		if format == "" {
			format = f.Format
		}
		if f.Format == "epub" {
			hasEPUB = true
		}
		if f.Format == "pdf" {
			hasPDF = true
			if f.PageCount > totalPages {
				totalPages = f.PageCount
			}
		}
	}
	if totalPages <= 0 {
		totalPages = 1
	}
	_ = hasEPUB
	_ = hasPDF
	setting := s.engineOf(r)
	if forced := r.URL.Query().Get("engine"); forced == "text" || forced == "epub" || forced == "pdf" {
		// 单次覆盖，不写设置：Readium 渲染失败时页内可一键回退文本。
		setting = forced
	}
	engine := resolveEngine(setting, format)

	// PDF 目前只有 pdf.js 一种可用渲染器；误选文本/EPUB 时强制回 pdf 并提示。
	pdfOnlyToast := ""
	if format == "pdf" {
		if setting != "auto" && setting != "pdf" {
			pdfOnlyToast = s.t(r, i18n.WebPDFOnly)
		}
		engine = "pdf"
	}

	var content ChapterContent
	if engine != "pdf" {
		content, err = s.client.ChapterContent(r.Context(), token, bookID, chapterID)
		if err != nil {
			s.renderError(w, r, http.StatusBadGateway, err)
			return
		}
	}
	fallback := false
	if format != "pdf" && setting == "epub" && !hasEPUB {
		fallback = true
	}
	total := len(detail.Chapters)
	var prev, next int64
	if idx > 0 {
		prev = detail.Chapters[idx-1].ID
	}
	if idx+1 < total {
		next = detail.Chapters[idx+1].ID
	}
	permille := 0
	if total > 0 {
		permille = (idx + 1) * 1000 / total
	}

	pageNo := 1
	if v := r.URL.Query().Get("page"); v != "" {
		if n, err := strconv.Atoi(v); err == nil {
			pageNo = n
		}
	} else if p, err := s.client.GetProgress(r.Context(), s.sessionToken(r), bookID); err == nil && p.CharOffset > 0 {
		pageNo = p.CharOffset
	}
	if pageNo < 1 {
		pageNo = 1
	}
	if pageNo > totalPages {
		pageNo = totalPages
	}

	type chapterRef struct {
		ID      int64 `json:"id"`
		Ordinal int   `json:"ordinal"`
	}
	chapterMap := make(map[string]chapterRef, len(detail.Chapters))
	for _, c := range detail.Chapters {
		if c.Href != "" {
			chapterMap[c.Href] = chapterRef{ID: c.ID, Ordinal: c.Ordinal}
		}
	}
	page := "reader"
	if engine == "epub" {
		page = "reader_epub"
	}
	if engine == "pdf" {
		page = "reader_pdf"
	}
	toast := pdfOnlyToast
	if fallback {
		toast = s.t(r, i18n.WebEngineFallback)
	}
	s.render(w, r, http.StatusOK, page, map[string]any{
		"Title": detail.Chapters[idx].Title,
		"User":  user,
		"Immersive": true,
		"Engine":     displayEngine(setting, format),
		"Toast":      toast,
		"NextURL":    r.URL.RequestURI(),
		"ChapterMap":  chapterMap,
		"ChapterHref":  detail.Chapters[idx].Href,
		"ChapterIndex": idx,
		"Book":      map[string]any{"ID": bookID, "Title": detail.Book.Title},
		"Chapter":   map[string]any{"ID": chapterID, "Title": detail.Chapters[idx].Title},
		"Paragraphs": paragraphsOf(content.Text, detail.Chapters[idx].Title),
		"Prev":      prev,
		"Next":      next,
		"Page":       pageNo,
		"TotalPages": totalPages,
		"NeedsCover": detail.Book.CoverPath == "",
		"FileURL":    fmt.Sprintf("/books/%d/file?format=pdf", bookID),
		"PrevPage":   maxInt(1, pageNo-1),
		"NextPage":   minInt(totalPages, pageNo+1),
		"Position":  idx + 1,
		"Total":     total,
		"PercentPermille": permille,
	})
}

func (s *Server) handleProgress(w http.ResponseWriter, r *http.Request) {
	if _, ok := s.requireUser(w, r); !ok {
		return
	}
	if err := r.ParseForm(); err != nil {
		s.renderError(w, r, http.StatusBadRequest, err)
		return
	}
	bookID, _ := strconv.ParseInt(r.PostFormValue("bookId"), 10, 64)
	chapterID, _ := strconv.ParseInt(r.PostFormValue("chapterId"), 10, 64)
	permille, _ := strconv.Atoi(r.PostFormValue("percentPermille"))
	charOffset, _ := strconv.Atoi(r.PostFormValue("charOffset"))
	if bookID <= 0 {
		s.renderError(w, r, http.StatusBadRequest, &APIError{Status: 400, Code: "invalid_book_id"})
		return
	}

	p := Progress{BookID: bookID, PercentPermille: permille, CharOffset: charOffset}
	if chapterID > 0 {
		p.ChapterID = &chapterID
	}
	if err := s.client.SetProgress(r.Context(), s.sessionToken(r), p); err != nil {
		s.renderError(w, r, http.StatusBadGateway, err)
		return
	}

	// 阅读页的异步上报不需要跳转。
	if r.Header.Get("X-Neko-Async") != "" {
		w.WriteHeader(http.StatusNoContent)
		return
	}

	back := r.Referer()
	if back == "" {
		back = fmt.Sprintf("/books/%d", bookID)
	}
	http.Redirect(w, r, back, http.StatusSeeOther)
}

func (s *Server) handleMe(w http.ResponseWriter, r *http.Request) {
	user, ok := s.requireUser(w, r)
	if !ok {
		return
	}
	roleKey := i18n.WebRoleUser
	if user.Role == "admin" {
		roleKey = i18n.WebRoleAdmin
	}
	s.render(w, r, http.StatusOK, "me", map[string]any{
		"Title":     s.t(r, i18n.WebMeTitle),
		"User":      user,
		"Active":    "me",
		"Profile":   user,
		"RoleLabel": s.t(r, roleKey),
		"IsAdmin":   user.Role == "admin",
	})
}

func (s *Server) handleCover(w http.ResponseWriter, r *http.Request) {
	user, ok := s.requireUser(w, r)
	if !ok {
		return
	}
	_ = user
	id, err := strconv.ParseInt(r.PathValue("id"), 10, 64)
	if err != nil || id <= 0 {
		http.NotFound(w, r)
		return
	}

	resp, err := s.client.Cover(r.Context(), s.sessionToken(r), id)
	if err != nil {
		s.renderError(w, r, http.StatusNotFound, err)
		return
	}
	defer resp.Body.Close()

	if ct := resp.Header.Get("Content-Type"); ct != "" {
		w.Header().Set("Content-Type", ct)
	}
	w.Header().Set("Cache-Control", "public, max-age=86400")
	w.WriteHeader(http.StatusOK)
	_, _ = io.Copy(w, resp.Body)
}


// engineSetting 是个人设置里的阅读引擎键。
const engineSetting = "reader.engine"

// engineOf 读取用户的引擎设置，默认 auto。
func (s *Server) engineOf(r *http.Request) string {
	items, err := s.client.Settings(r.Context(), s.sessionToken(r))
	if err != nil {
		return "auto"
	}
	for _, it := range items {
		if it.Name == engineSetting && it.Value != "" {
			return it.Value
		}
	}
	return "auto"
}

func resolveEngine(setting, format string) string {
	switch setting {
	case "text":
		return "text"
	case "epub":
		if format == "epub" {
			return "epub"
		}
		return "text"
	case "pdf":
		if format == "pdf" {
			return "pdf"
		}
		return "text"
	default:
		switch format {
		case "epub":
			return "epub"
		case "pdf":
			return "pdf"
		}
		return "text"
	}
}

func (s *Server) handleEngineSwitch(w http.ResponseWriter, r *http.Request) {
	if _, ok := s.requireUser(w, r); !ok {
		return
	}
	if err := r.ParseForm(); err != nil {
		s.renderError(w, r, http.StatusBadRequest, err)
		return
	}
	engine := r.PostFormValue("engine")
	switch engine {
	case "auto", "text", "epub", "pdf":
	default:
		engine = "auto"
	}
	if err := s.client.SetSetting(r.Context(), s.sessionToken(r), engineSetting, engine); err != nil {
		s.renderError(w, r, http.StatusBadGateway, err)
		return
	}
	back := r.PostFormValue("next")
	if back == "" || !strings.HasPrefix(back, "/") {
		back = r.Referer()
	}
	if back == "" || !strings.HasPrefix(back, "/") {
		back = "/"
	}
	http.Redirect(w, r, back, http.StatusSeeOther)
}

func (s *Server) handlePubManifest(w http.ResponseWriter, r *http.Request) {
	if _, ok := s.requireUser(w, r); !ok {
		return
	}
	id, err := strconv.ParseInt(r.PathValue("id"), 10, 64)
	if err != nil || id <= 0 {
		http.NotFound(w, r)
		return
	}
	raw, _, err := s.client.GetBytes(r.Context(), s.sessionToken(r),
		fmt.Sprintf("/internal/publications/%d/manifest.json", id))
	if err != nil {
		s.renderError(w, r, http.StatusBadGateway, err)
		return
	}

	// 渲染引擎在 blob iframe 里工作，清单里的相对 href 必须变成绝对 URL，
	// 否则 base href 解析失败，图片与样式会 404 或被 CSP 拦掉。
	absolute := schemeOf(r) + "://" + r.Host
	manifest, err := absolutizeManifest(raw, absolute, fmt.Sprintf("/pub/%d/", id), r.URL.Query().Get("start"))
	if err != nil {
		s.renderError(w, r, http.StatusBadGateway, err)
		return
	}
	w.Header().Set("Content-Type", "application/ld+json; charset=utf-8")
	w.Header().Set("Cache-Control", "private, no-store")
	_, _ = w.Write(manifest)
}

func (s *Server) handlePubResource(w http.ResponseWriter, r *http.Request) {
	if _, ok := s.requireUser(w, r); !ok {
		return
	}
	id, err := strconv.ParseInt(r.PathValue("id"), 10, 64)
	if err != nil || id <= 0 {
		http.NotFound(w, r)
		return
	}
	href := r.PathValue("href")
	if href == "" {
		http.NotFound(w, r)
		return
	}
	raw, contentType, err := s.client.GetBytes(r.Context(), s.sessionToken(r),
		fmt.Sprintf("/internal/publications/%d/resource/%s", id, escapePath(href)))
	if err != nil {
		s.renderError(w, r, http.StatusNotFound, err)
		return
	}
	if contentType == "" {
		contentType = "application/octet-stream"
	}
	w.Header().Set("Content-Type", contentType)
	w.Header().Set("Cache-Control", "private, max-age=86400")
	w.Header().Set("X-Content-Type-Options", "nosniff")
	_, _ = w.Write(raw)
}

func escapePath(href string) string {
	parts := strings.Split(href, "/")
	for i, p := range parts {
		parts[i] = url.PathEscape(p)
	}
	return strings.Join(parts, "/")
}


func schemeOf(r *http.Request) string {
	if r.TLS != nil {
		return "https"
	}
	if proto := r.Header.Get("X-Forwarded-Proto"); proto == "https" || proto == "http" {
		return proto
	}
	return "http"
}

// absolutizeManifest 把 RWPM 里的相对链接改写成绝对 URL。
func absolutizeManifest(raw []byte, origin, prefix, start string) ([]byte, error) {
	var doc map[string]any
	if err := json.Unmarshal(raw, &doc); err != nil {
		return nil, fmt.Errorf("decode manifest: %w", err)
	}

	rewrite := func(items any) {
		list, ok := items.([]any)
		if !ok {
			return
		}
		for _, item := range list {
			link, ok := item.(map[string]any)
			if !ok {
				continue
			}
			href, ok := link["href"].(string)
			if !ok || href == "" {
				continue
			}
			if strings.HasPrefix(href, "http://") || strings.HasPrefix(href, "https://") {
				continue
			}
			link["href"] = origin + prefix + strings.TrimPrefix(href, "/")
		}
	}

	rewrite(doc["readingOrder"])
	rewrite(doc["resources"])

	// 渲染引擎从 readingOrder 第一项开始；把请求的章节旋转到首位，
	// 保证「打开第 N 章」真的停在那一章。
	if start != "" {
		if order, ok := doc["readingOrder"].([]any); ok {
			for i, item := range order {
				link, ok := item.(map[string]any)
				if !ok {
					continue
				}
				href, _ := link["href"].(string)
				if strings.HasSuffix(href, "/"+start) {
					doc["readingOrder"] = append(append([]any{}, order[i:]...), order[:i]...)
					break
				}
			}
		}
	}
	doc["links"] = []any{map[string]any{
		"rel":  "self",
		"href": origin + strings.TrimSuffix(prefix, "/") + "/manifest.json",
		"type": "application/webpub+json",
	}}
	return json.Marshal(doc)
}

// percentOf 把千分比转成 0-100 的整数百分比。
func percentOf(p Progress) int {
	if p.PercentPermille <= 0 {
		return 0
	}
	if p.PercentPermille >= 1000 {
		return 100
	}
	return (p.PercentPermille + 5) / 10
}


// handleContinuePage 渲染独立的「继续阅读」页。
func (s *Server) handleContinuePage(w http.ResponseWriter, r *http.Request) {
	user, ok := s.requireUser(w, r)
	if !ok {
		return
	}
	items, err := s.client.Continue(r.Context(), s.sessionToken(r), 50)
	if err != nil {
		s.renderError(w, r, http.StatusBadGateway, err)
		return
	}

	out := make([]map[string]any, 0, len(items))
	for _, it := range items {
		href := fmt.Sprintf("/books/%d", it.Book.ID)
		if it.Progress.ChapterID != nil && *it.Progress.ChapterID > 0 {
			href = fmt.Sprintf("/read/%d/%d", it.Book.ID, *it.Progress.ChapterID)
		}
		out = append(out, map[string]any{
			"Href":    href,
			"Title":   it.Book.Title,
			"Author":  it.Book.Author,
			"Percent": percentOf(it.Progress),
		})
	}

	s.render(w, r, http.StatusOK, "continue", map[string]any{
		"Title":   s.t(r, i18n.WebNavContinue),
		"User":    user,
		"Active":  "continue",
		"Items":   out,
		"Total":   len(out),
		"IsAdmin": user.Role == "admin",
	})
}

// handleAdmin 是管理后台的占位页；管理员专属。
func (s *Server) handleAdmin(w http.ResponseWriter, r *http.Request) {
	user, ok := s.requireUser(w, r)
	if !ok {
		return
	}
	if user.Role != "admin" {
		s.renderError(w, r, http.StatusForbidden, &APIError{Status: http.StatusForbidden, Code: "forbidden"})
		return
	}
	s.render(w, r, http.StatusOK, "admin", map[string]any{
		"Title":     s.t(r, i18n.WebAdminTitle),
		"User":      user,
		"Immersive": true,
	})
}


// paragraphsOf 把章节正文按行拆成段落；空行丢弃，重复的标题行跳过。
func paragraphsOf(text, title string) []string {
	raw := strings.Split(strings.ReplaceAll(text, "\r\n", "\n"), "\n")
	out := make([]string, 0, len(raw))
	heading := strings.TrimSpace(title)
	droppedHeading := false
	for _, line := range raw {
		line = strings.TrimSpace(line)
		if line == "" {
			continue
		}
		if !droppedHeading && heading != "" && stripSpaces(line) == stripSpaces(heading) {
			// 章节正文常把标题重复写一遍，开头连续的标题行都跳过。
			continue
		}
		droppedHeading = true
		out = append(out, line)
	}
	return out
}

func stripSpaces(s string) string {
	return strings.Map(func(r rune) rune {
		if unicode.IsSpace(r) {
			return -1
		}
		return r
	}, s)
}


// handleBookFile 代理原始书籍文件（pdf.js 需要 range 请求）。
func (s *Server) handleBookFile(w http.ResponseWriter, r *http.Request) {
	if _, ok := s.requireUser(w, r); !ok {
		return
	}
	id, err := strconv.ParseInt(r.PathValue("id"), 10, 64)
	if err != nil || id <= 0 {
		http.NotFound(w, r)
		return
	}
	format := r.URL.Query().Get("format")
	if format == "" {
		format = "pdf"
	}
	resp, err := s.client.BookFile(r.Context(), s.sessionToken(r), id, format)
	if err != nil {
		s.renderError(w, r, http.StatusBadGateway, err)
		return
	}
	defer resp.Body.Close()

	for _, h := range []string{"Content-Type", "Content-Length", "Accept-Ranges", "Last-Modified", "ETag"} {
		if v := resp.Header.Get(h); v != "" {
			w.Header().Set(h, v)
		}
	}
	w.Header().Set("Cache-Control", "private, max-age=3600")
	w.WriteHeader(resp.StatusCode)
	_, _ = io.Copy(w, resp.Body)
}


// handlePDFCover 接收阅读页上传的首页截图并保存为封面。
func (s *Server) handlePDFCover(w http.ResponseWriter, r *http.Request) {
	if _, ok := s.requireUser(w, r); !ok {
		return
	}
	id, err := strconv.ParseInt(r.PathValue("id"), 10, 64)
	if err != nil || id <= 0 {
		http.NotFound(w, r)
		return
	}
	raw, err := io.ReadAll(io.LimitReader(r.Body, 8<<20+1))
	if err != nil || len(raw) == 0 || len(raw) > 8<<20 {
		http.Error(w, "invalid cover", http.StatusBadRequest)
		return
	}
	contentType := r.Header.Get("Content-Type")
	if contentType == "" {
		contentType = "image/png"
	}
	if err := s.client.PutCover(r.Context(), s.sessionToken(r), id, raw, contentType); err != nil {
		http.Error(w, "cover upload failed", http.StatusBadGateway)
		return
	}
	w.WriteHeader(http.StatusNoContent)
}

// displayEngine 决定引擎下拉显示值：PDF 书实际只能用 pdf.js，显示 pdf。
func displayEngine(setting, format string) string {
	if format == "pdf" && setting != "auto" {
		return "pdf"
	}
	return setting
}

func maxInt(a, b int) int {
	if a > b {
		return a
	}
	return b
}

func minInt(a, b int) int {
	if a < b {
		return a
	}
	return b
}

func initialOf(title string) string {
	if title == "" {
		return "?"
	}
	r, _ := utf8.DecodeRuneInString(title)
	return string(r)
}

func readStatic(fsys fs.FS, name string) ([]byte, error) {
	f, err := fsys.Open(name)
	if err != nil {
		return nil, err
	}
	defer f.Close()
	return io.ReadAll(f)
}

