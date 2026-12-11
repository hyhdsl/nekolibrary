// Package web 是面向浏览器的 Web 面板。
//
// 它只与 helper 的 HTTP 接口通信：渲染 HTML、管理会话 Cookie、
// 提供静态资源与 gzip。不直接访问数据库或 core。
package web

import (
	"compress/gzip"
	"context"
	"crypto/sha256"
	"embed"
	"encoding/hex"
	"encoding/json"
	"html/template"
	"io/fs"
	"net/http"
	"strconv"
	"strings"

	"github.com/hyhdsl/nekolibrary/internal/i18n"
)

// Version 是 Web 面板版本，用于静态资源缓存键。
const Version = "0.1.0"

const (
	sessionCookie = "nekolibrary_session"
	langCookie    = "nekolibrary_lang"
	themeCookie   = "nekolibrary_theme"
)

//go:embed templates static
var assets embed.FS

// Config 是 Web 服务的启动参数。
type Config struct {
	HelperURL string
	Lang      i18n.Lang
	Version   string
}

// Server 持有模板、helper 客户端与路由。
type Server struct {
	cfg        Config
	client     *Client
	mux        *http.ServeMux
	templates  map[i18n.Lang]map[string]*template.Template
	staticFS   fs.FS
	assetVer   string
}

var pageFiles = []string{"login", "books", "book", "reader", "reader_epub", "reader_pdf", "me", "continue", "admin_overview", "admin_scan", "admin_books", "admin_users", "error"}

// New 构造 Web 服务。
func New(cfg Config) *Server {
	if cfg.Version == "" {
		cfg.Version = Version
	}
	if cfg.Lang == "" {
		cfg.Lang = i18n.Default
	}
	staticFS, err := fs.Sub(assets, "static")
	if err != nil {
		panic(err)
	}
	s := &Server{
		cfg:         cfg,
		client:      NewClient(cfg.HelperURL),
		mux:         http.NewServeMux(),
		staticFS:    staticFS,
		assetVer:    hashStatic(staticFS, cfg.Version),
		templates:   map[i18n.Lang]map[string]*template.Template{},
	}
	s.loadTemplates()
	s.routes()
	return s
}

// Handler 返回带中间件的 http.Handler。
func (s *Server) Handler() http.Handler {
	return gzipMiddleware(langMiddleware(s.cfg.Lang, s.mux))
}

func (s *Server) loadTemplates() {
	for _, lang := range []i18n.Lang{i18n.ZH, i18n.EN} {
		set := map[string]*template.Template{}
		for _, page := range pageFiles {
			funcs := template.FuncMap{
				"t": func(key string, args ...any) string { return i18n.T(lang, key, args...) },
				"json": func(v any) string {
					raw, err := json.Marshal(v)
					if err != nil {
						return "{}"
					}
					return string(raw)
				},
			}
			pattern := []string{
				"templates/base.html",
				"templates/shell.html",
				"templates/admin_nav.html",
				"templates/" + page + ".html",
			}
			t := template.Must(template.New("base").Funcs(funcs).ParseFS(assets, pattern...))
			set[page] = t
		}
		s.templates[lang] = set
	}
}

func (s *Server) routes() {
	s.mux.HandleFunc("GET /static/{path...}", s.handleStatic)
	s.mux.HandleFunc("GET /healthz", s.handleHealth)

	s.mux.HandleFunc("GET /login", s.handleLoginPage)
	s.mux.HandleFunc("POST /login", s.handleLogin)
	s.mux.HandleFunc("POST /logout", s.handleLogout)
	s.mux.HandleFunc("GET /theme/{mode}", s.handleTheme)

	s.mux.HandleFunc("GET /{$}", s.handleBooks)
	s.mux.HandleFunc("GET /books/{id}", s.handleBook)
	s.mux.HandleFunc("GET /read/{book}/{chapter}", s.handleReader)
	s.mux.HandleFunc("POST /progress", s.handleProgress)
	s.mux.HandleFunc("GET /me", s.handleMe)
	s.mux.HandleFunc("GET /continue", s.handleContinuePage)
	s.mux.HandleFunc("GET /admin", s.handleAdminOverview)
	s.mux.HandleFunc("GET /admin/scan", s.handleAdminScanPage)
	s.mux.HandleFunc("POST /admin/scan", s.handleAdminScanSubmit)
	s.mux.HandleFunc("GET /admin/books", s.handleAdminBooksPage)
	s.mux.HandleFunc("POST /admin/books/{id}", s.handleAdminBookSave)
	s.mux.HandleFunc("POST /admin/books/{id}/delete", s.handleAdminBookDelete)
	s.mux.HandleFunc("POST /admin/books/{id}/cover", s.handleAdminBookCover)
	s.mux.HandleFunc("GET /admin/users", s.handleAdminUsersPage)
	s.mux.HandleFunc("POST /admin/users/{username}/role", s.handleAdminUserRole)
	s.mux.HandleFunc("POST /admin/users/{username}/active", s.handleAdminUserActive)
	s.mux.HandleFunc("POST /admin/users/{username}/password", s.handleAdminUserPassword)
	s.mux.HandleFunc("GET /covers/{id}", s.handleCover)
	s.mux.HandleFunc("GET /books/{id}/file", s.handleBookFile)
	s.mux.HandleFunc("PUT /covers/{id}", s.handlePDFCover)

	s.mux.HandleFunc("GET /pub/{id}/manifest.json", s.handlePubManifest)
	s.mux.HandleFunc("GET /pub/{id}/resource/{href...}", s.handlePubResource)
	s.mux.HandleFunc("POST /read/{book}/{chapter}/engine", s.handleEngineSwitch)
}

// render 用指定语言的模板渲染整页。
func (s *Server) render(w http.ResponseWriter, r *http.Request, status int, page string, data map[string]any) {
	lang := langOf(r)
	if data == nil {
		data = map[string]any{}
	}
	if _, ok := data["Lang"]; !ok {
		data["Lang"] = string(lang)
	}
	if _, ok := data["Version"]; !ok {
		data["Version"] = s.cfg.Version
	}
	if _, ok := data["AssetVersion"]; !ok {
		data["AssetVersion"] = s.assetVer
	}
	data["ReaderFontSize"] = fontSizeOf(r)
	theme := themeOf(r)
	data["Theme"] = theme
	data["ThemeAttr"] = themeAttr(theme)
	data["ThemeLabel"] = themeLabel(theme)
	data["NextTheme"] = nextTheme(theme)
	if _, ok := data["Title"]; !ok {
		data["Title"] = i18n.T(lang, i18n.WebAppName)
	}

	t, ok := s.templates[lang][page]
	if !ok {
		http.Error(w, "template not found", http.StatusInternalServerError)
		return
	}
	w.Header().Set("Content-Type", "text/html; charset=utf-8")
	w.Header().Set("Cache-Control", "no-cache")
	w.Header().Set("X-Content-Type-Options", "nosniff")
	w.WriteHeader(status)
	if err := t.ExecuteTemplate(w, "base", data); err != nil {
		// 头已发出，只能记录日志式的兜底。
		_, _ = w.Write([]byte("\n<!-- render error -->\n"))
	}
}

func (s *Server) renderError(w http.ResponseWriter, r *http.Request, status int, err error) {
	message := i18n.T(langOf(r), i18n.WebCommonError)
	if api, ok := err.(*APIError); ok && api.Code != "" {
		key := i18n.ErrKeyPrefix + api.Code
		if _, found := i18n.Lookup(langOf(r), key); found {
			message = i18n.T(langOf(r), key)
		}
	}
	s.render(w, r, status, "error", map[string]any{
		"Title":   i18n.T(langOf(r), i18n.WebErrorTitle),
		"Message": message,
	})
}

type langCtxKey struct{}

func langOf(r *http.Request) i18n.Lang {
	if v, ok := r.Context().Value(langCtxKey{}).(i18n.Lang); ok {
		return v
	}
	return i18n.Default
}

func langMiddleware(fallback i18n.Lang, next http.Handler) http.Handler {
	if fallback == "" {
		fallback = i18n.Default
	}
	return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		lang := fallback
		if c, err := r.Cookie(langCookie); err == nil {
			if l, ok := i18n.Parse(c.Value); ok {
				lang = l
			}
		} else if l, ok := parseAcceptLanguage(r.Header.Get("Accept-Language")); ok {
			lang = l
		}
		next.ServeHTTP(w, r.WithContext(context.WithValue(r.Context(), langCtxKey{}, lang)))
	})
}

func parseAcceptLanguage(header string) (i18n.Lang, bool) {
	for _, part := range strings.Split(header, ",") {
		tag := strings.TrimSpace(strings.SplitN(part, ";", 2)[0])
		if tag == "" {
			continue
		}
		if l, ok := i18n.Parse(tag); ok {
			return l, true
		}
	}
	return "", false
}

// hashStatic 按静态文件内容算一个版本号，保证资源更新后 URL 变化、绕过 immutable 缓存。
func hashStatic(fsys fs.FS, fallback string) string {
	h := sha256.New()
	err := fs.WalkDir(fsys, ".", func(path string, d fs.DirEntry, err error) error {
		if err != nil || d.IsDir() {
			return err
		}
		raw, readErr := fs.ReadFile(fsys, path)
		if readErr != nil {
			return readErr
		}
		_, _ = h.Write([]byte(path))
		_, _ = h.Write(raw)
		return nil
	})
	if err != nil {
		return fallback
	}
	return hex.EncodeToString(h.Sum(nil))[:12]
}

type gzipResponseWriter struct {
	http.ResponseWriter
	gz   *gzip.Writer
	skip bool
}

func compressibleStatus(code int) bool {
	if code < 200 || code == http.StatusNoContent || code == http.StatusNotModified {
		return false
	}
	return code < 300 || code >= 400
}

func (g *gzipResponseWriter) WriteHeader(code int) {
	if !compressibleStatus(code) {
		g.skip = true
		g.ResponseWriter.WriteHeader(code)
		return
	}
	h := g.Header()
	h.Set("Content-Encoding", "gzip")
	h.Add("Vary", "Accept-Encoding")
	g.ResponseWriter.WriteHeader(code)
}

func (g *gzipResponseWriter) Write(b []byte) (int, error) {
	if g.skip {
		return g.ResponseWriter.Write(b)
	}
	if g.Header().Get("Content-Encoding") == "" {
		g.WriteHeader(http.StatusOK)
	}
	return g.gz.Write(b)
}

func gzipMiddleware(next http.Handler) http.Handler {
	return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		if !strings.Contains(r.Header.Get("Accept-Encoding"), "gzip") ||
			strings.HasPrefix(r.URL.Path, "/covers/") {
			next.ServeHTTP(w, r)
			return
		}
		gz := gzip.NewWriter(w)
		defer gz.Close()
		next.ServeHTTP(&gzipResponseWriter{ResponseWriter: w, gz: gz}, r)
	})
}

func fontSizeOf(r *http.Request) int {
	const def, min, max = 18, 14, 30
	c, err := r.Cookie("nekolibrary_fontsize")
	if err != nil {
		return def
	}
	n, err := strconv.Atoi(c.Value)
	if err != nil || n < min || n > max {
		return def
	}
	return n
}

func themeOf(r *http.Request) string {
	if c, err := r.Cookie(themeCookie); err == nil {
		switch c.Value {
		case "light", "dark":
			return c.Value
		}
	}
	return "auto"
}

func themeAttr(theme string) string {
	if theme == "light" || theme == "dark" {
		return theme
	}
	return ""
}

func themeLabel(theme string) string {
	switch theme {
	case "light":
		return i18n.WebThemeLight
	case "dark":
		return i18n.WebThemeDark
	default:
		return i18n.WebThemeAuto
	}
}

func nextTheme(theme string) string {
	switch theme {
	case "auto":
		return "light"
	case "light":
		return "dark"
	default:
		return "auto"
	}
}
