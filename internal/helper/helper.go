// Package helper 是 Web 面板与 core 之间的内部 HTTP 服务。
//
// 浏览器只与 Web 面板通信；Web 面板再调用这里。helper 负责会话校验、
// 长任务的执行入口，并把 core 的错误码原样带出去由表现层翻译。
package helper

import (
	"context"
	"encoding/json"
	"errors"
	"io"
	"net/http"
	"strings"
	"time"

	"github.com/hyhdsl/nekolibrary/internal/core"
)

// CookieName 是与 Web 面板约定的会话 Cookie 名。
const CookieName = "nekolibrary_session"

// ErrForbidden 表示当前用户角色不足。
var ErrForbidden = errors.New("helper: forbidden")

// Server 持有 core.Service 与路由。
type Server struct {
	svc *core.Service
	mux *http.ServeMux
}

// New 构造 helper 服务。
func New(svc *core.Service) *Server {
	s := &Server{svc: svc, mux: http.NewServeMux()}
	s.routes()
	return s
}

// Handler 返回 http.Handler，便于测试与自定义 server。
func (s *Server) Handler() http.Handler { return s.mux }

func (s *Server) routes() {
	s.mux.HandleFunc("GET /internal/health", s.handleHealth)
	s.mux.HandleFunc("POST /internal/login", s.handleLogin)

	s.mux.Handle("GET /internal/books", s.auth(s.handleListBooks))
	s.mux.Handle("GET /internal/books/{id}", s.auth(s.handleBookDetail))
	s.mux.Handle("GET /internal/chapters/{id}/content", s.auth(s.handleChapterContent))
	s.mux.Handle("GET /internal/continue", s.auth(s.handleContinueReading))
	s.mux.Handle("POST /internal/progress", s.auth(s.handleSetProgress))
	s.mux.Handle("GET /internal/progress", s.auth(s.handleGetProgress))
	s.mux.Handle("POST /internal/scan", s.auth(s.requireAdmin(s.handleScan)))

	s.mux.Handle("GET /internal/me", s.auth(s.handleMe))
	s.mux.Handle("PATCH /internal/me/profile", s.auth(s.handleUpdateProfile))
	s.mux.Handle("POST /internal/me/password", s.auth(s.handleChangePassword))
	s.mux.Handle("GET /internal/me/settings", s.auth(s.handleListMySettings))
	s.mux.Handle("PUT /internal/me/settings/{name}", s.auth(s.handleSetMySetting))
	s.mux.Handle("DELETE /internal/me/settings/{name}", s.auth(s.handleDeleteMySetting))
	s.mux.Handle("GET /internal/me/sessions", s.auth(s.handleListMySessions))
	s.mux.Handle("DELETE /internal/me/sessions/{id}", s.auth(s.handleRevokeMySession))
	s.mux.Handle("GET /internal/books/{id}/cover", s.auth(s.handleBookCover))
	s.mux.Handle("GET /internal/books/{id}/file", s.auth(s.handleBookFile))
	s.mux.Handle("GET /internal/admin/stats", s.auth(s.handleAdminStats))
	s.mux.Handle("GET /internal/admin/settings/root", s.auth(s.handleAdminGetRoot))
	s.mux.Handle("PUT /internal/admin/settings/root", s.auth(s.handleAdminSetRoot))
	s.mux.Handle("GET /internal/admin/users", s.auth(s.handleAdminUsers))
	s.mux.Handle("PATCH /internal/admin/users/{username}", s.auth(s.handleAdminUpdateUser))
	s.mux.Handle("POST /internal/admin/users/{username}/reset-password", s.auth(s.handleAdminResetPassword))
	s.mux.Handle("GET /internal/admin/books", s.auth(s.handleAdminBooks))
	s.mux.Handle("PATCH /internal/admin/books/{id}", s.auth(s.handleAdminUpdateBook))
	s.mux.Handle("DELETE /internal/admin/books/{id}", s.auth(s.handleAdminDeleteBook))

	s.mux.Handle("PUT /internal/books/{id}/cover", s.auth(s.handleSetBookCover))

	// 渲染引擎（Readium 等）：RWPM 清单与书内资源
	s.mux.Handle("GET /internal/publications/{id}/manifest.json", s.auth(s.handlePublicationManifest))
	s.mux.Handle("GET /internal/publications/{id}/resource/{href...}", s.auth(s.handlePublicationResource))
}

type authedHandler func(http.ResponseWriter, *http.Request, core.User)

// auth 校验 Bearer 令牌或会话 Cookie。
func (s *Server) auth(next authedHandler) http.Handler {
	return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		token := bearerToken(r)
		if token == "" {
			token = cookieToken(r)
		}

		user, err := s.svc.Authenticate(r.Context(), token)
		if err != nil {
			writeError(w, err)
			return
		}
		next(w, r, user)
	})
}

// requireAdmin 只允许管理员访问。
func (s *Server) requireAdmin(next authedHandler) authedHandler {
	return func(w http.ResponseWriter, r *http.Request, user core.User) {
		if user.Role != core.RoleAdmin {
			writeError(w, ErrForbidden)
			return
		}
		next(w, r, user)
	}
}

func bearerToken(r *http.Request) string {
	auth := r.Header.Get("Authorization")
	if !strings.HasPrefix(auth, "Bearer ") {
		return ""
	}
	return strings.TrimSpace(strings.TrimPrefix(auth, "Bearer "))
}

func cookieToken(r *http.Request) string {
	c, err := r.Cookie(CookieName)
	if err != nil {
		return ""
	}
	return c.Value
}

// writeJSON 输出 JSON。
func writeJSON(w http.ResponseWriter, status int, payload any) {
	w.Header().Set("Content-Type", "application/json; charset=utf-8")
	w.WriteHeader(status)
	if payload == nil {
		return
	}
	_ = json.NewEncoder(w).Encode(payload)
}

// errorPayload 是统一的错误体：code 供表现层翻译，message 是回退文本。
type errorPayload struct {
	Code    string `json:"code"`
	Message string `json:"message"`
}

func writeError(w http.ResponseWriter, err error) {
	status := statusFor(err)

	payload := errorPayload{Message: err.Error()}
	if code, ok := core.CodeOf(err); ok {
		payload.Code = string(code)
	}
	writeJSON(w, status, payload)
}

func statusFor(err error) int {
	if errors.Is(err, ErrForbidden) {
		return http.StatusForbidden
	}
	if code, ok := core.CodeOf(err); ok {
		switch code {
		case core.CodeBadCredentials, core.CodeSessionInvalid:
			return http.StatusUnauthorized
		case core.CodeUserDisabled:
			return http.StatusForbidden
		case core.CodeBookMissing, core.CodeChapterMissing:
			return http.StatusNotFound
		case core.CodeLastAdmin:
			return http.StatusConflict
		case core.CodePasswordMismatch:
			return http.StatusBadRequest
		case core.CodeCoverMissing:
			return http.StatusNotFound
		}
	}
	if errors.Is(err, context.Canceled) {
		return http.StatusRequestTimeout
	}
	return http.StatusInternalServerError
}

// decodeBody 读取 JSON 请求体，空体视为空对象。
func decodeBody(r *http.Request) (map[string]any, error) {
	var body map[string]any
	dec := json.NewDecoder(io.LimitReader(r.Body, 1<<20))
	if err := dec.Decode(&body); err != nil {
		if errors.Is(err, io.EOF) {
			return map[string]any{}, nil
		}
		return nil, err
	}
	if body == nil {
		body = map[string]any{}
	}
	return body, nil
}

func bodyString(body map[string]any, key string) string {
	v, ok := body[key].(string)
	if !ok {
		return ""
	}
	return v
}

func bodyInt64(body map[string]any, key string) int64 {
	v, ok := body[key].(float64)
	if !ok {
		return 0
	}
	return int64(v)
}

func bodyBool(body map[string]any, key string) bool {
	v, ok := body[key].(bool)
	return ok && v
}

// 会话默认有效期。
const sessionTTL = 30 * 24 * time.Hour
