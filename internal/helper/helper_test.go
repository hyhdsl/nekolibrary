package helper

import (
	"bytes"
	"context"
	"encoding/json"
	"net/http"
	"net/http/httptest"
	"os"
	"path/filepath"
	"strconv"
	"strings"
	"testing"

	"github.com/hyhdsl/nekolibrary/internal/core"
)

func newHelper(t *testing.T) (*Server, *core.Service, string) {
	t.Helper()

	root := t.TempDir()
	if err := os.WriteFile(filepath.Join(root, "测试书.txt"),
		[]byte("第一章 山\n山的正文。\n第二章 海\n海的正文。\n"), 0o644); err != nil {
		t.Fatalf("写测试书: %v", err)
	}

	svc, err := core.Open(context.Background(), core.OpenOptions{
		Driver:      "sqlite",
		Path:        filepath.Join(t.TempDir(), "helper.db"),
		LibraryRoot: root,
		DataDir:     filepath.Join(t.TempDir(), "data"),
	})
	if err != nil {
		t.Fatalf("打开 core: %v", err)
	}
	t.Cleanup(func() { _ = svc.Close() })

	if _, _, err := svc.Migrate(context.Background()); err != nil {
		t.Fatalf("迁移: %v", err)
	}

	if _, err := svc.CreateUser(context.Background(), core.Actor{Username: "test", Role: core.RoleAdmin}, core.NewUser{
		Username: "admin", Password: "admin-pw", Role: core.RoleAdmin,
	}); err != nil {
		t.Fatalf("创建管理员: %v", err)
	}
	if _, err := svc.CreateUser(context.Background(), core.Actor{Username: "test", Role: core.RoleAdmin}, core.NewUser{
		Username: "reader", Password: "reader-pw", Role: core.RoleUser,
	}); err != nil {
		t.Fatalf("创建普通用户: %v", err)
	}

	return New(svc), svc, root
}

func doJSON(t *testing.T, ts *httptest.Server, method, path, token string, body any) (*http.Response, map[string]any) {
	t.Helper()

	var reader *bytes.Reader
	if body != nil {
		raw, err := json.Marshal(body)
		if err != nil {
			t.Fatalf("编码请求体: %v", err)
		}
		reader = bytes.NewReader(raw)
	} else {
		reader = bytes.NewReader(nil)
	}

	req, err := http.NewRequest(method, ts.URL+path, reader)
	if err != nil {
		t.Fatalf("构造请求: %v", err)
	}
	if token != "" {
		req.Header.Set("Authorization", "Bearer "+token)
	}
	if body != nil {
		req.Header.Set("Content-Type", "application/json")
	}

	resp, err := ts.Client().Do(req)
	if err != nil {
		t.Fatalf("请求 %s: %v", path, err)
	}
	defer func() { _ = resp.Body.Close() }()

	var payload map[string]any
	if resp.StatusCode != http.StatusNoContent {
		_ = json.NewDecoder(resp.Body).Decode(&payload)
	}
	return resp, payload
}

func login(t *testing.T, ts *httptest.Server, username, password string) string {
	t.Helper()

	resp, payload := doJSON(t, ts, http.MethodPost, "/internal/login", "", map[string]any{
		"username": username, "password": password,
	})
	if resp.StatusCode != http.StatusOK {
		t.Fatalf("登录状态 = %d，body=%v", resp.StatusCode, payload)
	}
	token, _ := payload["token"].(string)
	if token == "" {
		t.Fatal("登录响应缺少 token")
	}
	return token
}

func TestHelperAuthAndFlow(t *testing.T) {
	srv, _, _ := newHelper(t)
	ts := httptest.NewServer(srv.Handler())
	defer ts.Close()

	// 健康检查不需要令牌
	resp, payload := doJSON(t, ts, http.MethodGet, "/internal/health", "", nil)
	if resp.StatusCode != http.StatusOK || payload["status"] != "ok" {
		t.Fatalf("health = %d %v", resp.StatusCode, payload)
	}

	// 错误密码 -> 401 + 错误码
	resp, payload = doJSON(t, ts, http.MethodPost, "/internal/login", "", map[string]any{
		"username": "admin", "password": "wrong",
	})
	if resp.StatusCode != http.StatusUnauthorized {
		t.Fatalf("错误密码状态 = %d", resp.StatusCode)
	}
	if payload["code"] != "bad_credentials" {
		t.Fatalf("错误码 = %v，期望 bad_credentials", payload["code"])
	}

	// 无令牌访问业务接口 -> 401
	resp, _ = doJSON(t, ts, http.MethodGet, "/internal/books", "", nil)
	if resp.StatusCode != http.StatusUnauthorized {
		t.Fatalf("无令牌状态 = %d", resp.StatusCode)
	}

	adminToken := login(t, ts, "admin", "admin-pw")
	readerToken := login(t, ts, "reader", "reader-pw")

	// 普通用户不能触发扫描
	resp, _ = doJSON(t, ts, http.MethodPost, "/internal/scan", readerToken, map[string]any{})
	if resp.StatusCode != http.StatusForbidden {
		t.Fatalf("普通用户扫描状态 = %d", resp.StatusCode)
	}

	// 管理员扫描
	resp, payload = doJSON(t, ts, http.MethodPost, "/internal/scan", adminToken, map[string]any{})
	if resp.StatusCode != http.StatusOK {
		t.Fatalf("扫描状态 = %d，body=%v", resp.StatusCode, payload)
	}
	if payload["imported"] != float64(1) {
		t.Fatalf("导入数 = %v，期望 1", payload["imported"])
	}

	// 书目
	resp, payload = doJSON(t, ts, http.MethodGet, "/internal/books", readerToken, nil)
	if resp.StatusCode != http.StatusOK {
		t.Fatalf("书目状态 = %d", resp.StatusCode)
	}
	items, _ := payload["items"].([]any)
	if len(items) != 1 {
		t.Fatalf("书目数量 = %d，期望 1", len(items))
	}

	first := items[0].(map[string]any)
	bookID := int64(first["id"].(float64))

	// 详情
	resp, payload = doJSON(t, ts, http.MethodGet, "/internal/books/"+strconv.FormatInt(bookID, 10), readerToken, nil)
	if resp.StatusCode != http.StatusOK {
		t.Fatalf("详情状态 = %d", resp.StatusCode)
	}
	chapters, _ := payload["chapters"].([]any)
	if len(chapters) != 2 {
		t.Fatalf("章节数 = %d，期望 2", len(chapters))
	}
	chapterID := int64(chapters[0].(map[string]any)["id"].(float64))

	// 正文
	resp, payload = doJSON(t, ts, http.MethodGet,
		"/internal/chapters/"+strconv.FormatInt(chapterID, 10)+"/content?bookId="+strconv.FormatInt(bookID, 10), readerToken, nil)
	if resp.StatusCode != http.StatusOK {
		t.Fatalf("正文状态 = %d", resp.StatusCode)
	}
	text, _ := payload["text"].(string)
	if !strings.Contains(text, "山的正文") {
		t.Fatalf("正文 = %q", text)
	}

	// 写进度 -> 204
	resp, _ = doJSON(t, ts, http.MethodPost, "/internal/progress", readerToken, map[string]any{
		"bookId": bookID, "chapterId": chapterID, "charOffset": 3, "percentPermille": 250,
	})
	if resp.StatusCode != http.StatusNoContent {
		t.Fatalf("写进度状态 = %d", resp.StatusCode)
	}

	// 继续阅读
	resp, payload = doJSON(t, ts, http.MethodGet, "/internal/continue", readerToken, nil)
	if resp.StatusCode != http.StatusOK {
		t.Fatalf("继续阅读状态 = %d", resp.StatusCode)
	}
	cont, _ := payload["items"].([]any)
	if len(cont) != 1 {
		t.Fatalf("继续阅读数量 = %d，期望 1", len(cont))
	}
}

func TestHelperMeAndCover(t *testing.T) {
	srv, svc, root := newHelper(t)
	ts := httptest.NewServer(srv.Handler())
	defer ts.Close()

	if err := os.WriteFile(filepath.Join(root, "封面书.txt"), []byte("第一章\n正文。\n"), 0o644); err != nil {
		t.Fatalf("写书: %v", err)
	}

	adminToken := login(t, ts, "admin", "admin-pw")
	readerToken := login(t, ts, "reader", "reader-pw")

	resp, payload := doJSON(t, ts, http.MethodGet, "/internal/me", readerToken, nil)
	if resp.StatusCode != http.StatusOK || payload["username"] != "reader" {
		t.Fatalf("me = %d %v", resp.StatusCode, payload)
	}

	resp, payload = doJSON(t, ts, http.MethodPatch, "/internal/me/profile", readerToken, map[string]any{
		"displayName": "读者", "email": "r@example.com",
	})
	if resp.StatusCode != http.StatusOK || payload["displayName"] != "读者" {
		t.Fatalf("profile = %d %v", resp.StatusCode, payload)
	}

	resp, _ = doJSON(t, ts, http.MethodPut, "/internal/me/settings/reader.font_size", readerToken, map[string]any{"value": "18"})
	if resp.StatusCode != http.StatusNoContent {
		t.Fatalf("set setting = %d", resp.StatusCode)
	}
	resp, payload = doJSON(t, ts, http.MethodGet, "/internal/me/settings", readerToken, nil)
	if resp.StatusCode != http.StatusOK {
		t.Fatalf("list settings = %d", resp.StatusCode)
	}
	items, _ := payload["items"].([]any)
	if len(items) != 1 {
		t.Fatalf("设置数 = %d", len(items))
	}

	resp, _ = doJSON(t, ts, http.MethodGet, "/internal/me/sessions", readerToken, nil)
	if resp.StatusCode != http.StatusOK {
		t.Fatalf("sessions = %d", resp.StatusCode)
	}
	var sessItems []any
	_, payload = doJSON(t, ts, http.MethodGet, "/internal/me/sessions", readerToken, nil)
	sessItems, _ = payload["items"].([]any)
	if len(sessItems) < 1 {
		t.Fatalf("会话数 = %d", len(sessItems))
	}
	firstID := sessItems[0].(map[string]any)["id"].(string)
	resp, _ = doJSON(t, ts, http.MethodDelete, "/internal/me/sessions/"+firstID, readerToken, nil)
	if resp.StatusCode != http.StatusNoContent {
		t.Fatalf("revoke session = %d", resp.StatusCode)
	}

	// 刚注销的可能是当前令牌自己的会话，重新登录拿一个新令牌
	readerToken = login(t, ts, "reader", "reader-pw")

	// 扫描 + 设置封面后通过 HTTP 取图
	resp, _ = doJSON(t, ts, http.MethodPost, "/internal/scan", adminToken, map[string]any{})
	if resp.StatusCode != http.StatusOK {
		t.Fatalf("scan = %d", resp.StatusCode)
	}
	_, payload = doJSON(t, ts, http.MethodGet, "/internal/books", readerToken, nil)
	books, _ := payload["items"].([]any)
	if len(books) < 1 {
		t.Fatalf("书目为空")
	}
	bookID := int64(books[0].(map[string]any)["id"].(float64))

	pngPath := filepath.Join(t.TempDir(), "c.png")
	if err := os.WriteFile(pngPath, []byte("\x89PNG\r\n\x1a\n"), 0o644); err != nil {
		t.Fatalf("写 png: %v", err)
	}
	if _, err := svc.SetBookCover(context.Background(), core.Actor{Username: "test", Role: core.RoleAdmin}, bookID, pngPath); err != nil {
		t.Fatalf("SetBookCover: %v", err)
	}

	req, _ := http.NewRequest(http.MethodGet, ts.URL+"/internal/books/"+strconv.FormatInt(bookID, 10)+"/cover", nil)
	req.Header.Set("Authorization", "Bearer "+readerToken)
	coverResp, err := ts.Client().Do(req)
	if err != nil {
		t.Fatalf("取封面: %v", err)
	}
	defer func() { _ = coverResp.Body.Close() }()
	if coverResp.StatusCode != http.StatusOK || coverResp.Header.Get("Content-Type") != "image/png" {
		t.Fatalf("封面响应 = %d %q", coverResp.StatusCode, coverResp.Header.Get("Content-Type"))
	}

	// 改密：旧密码错误 400，正确后会话全部失效
	resp, _ = doJSON(t, ts, http.MethodPost, "/internal/me/password", adminToken, map[string]any{
		"oldPassword": "wrong", "newPassword": "x1",
	})
	if resp.StatusCode != http.StatusBadRequest {
		t.Fatalf("错误旧密码状态 = %d", resp.StatusCode)
	}
	resp, _ = doJSON(t, ts, http.MethodPost, "/internal/me/password", adminToken, map[string]any{
		"oldPassword": "admin-pw", "newPassword": "admin-pw2",
	})
	if resp.StatusCode != http.StatusNoContent {
		t.Fatalf("改密状态 = %d", resp.StatusCode)
	}
	resp, _ = doJSON(t, ts, http.MethodGet, "/internal/me", adminToken, nil)
	if resp.StatusCode != http.StatusUnauthorized {
		t.Fatalf("改密后旧令牌状态 = %d", resp.StatusCode)
	}
}
