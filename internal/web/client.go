package web

import (
	"bytes"
	"context"
	"encoding/json"
	"fmt"
	"io"
	"net/http"
	"net/url"
	"time"
)

// Book 是 helper 返回的书目摘要。
type Book struct {
	ID          int64  `json:"id"`
	Title       string `json:"title"`
	Author      string `json:"author"`
	Language    string `json:"language"`
	Identifier  string `json:"identifier"`
	Description string `json:"description"`
	CoverPath   string `json:"coverPath"`
}

// File 是一本书的原始文件。
type File struct {
	ID           int64  `json:"id"`
	Format       string `json:"format"`
	SizeBytes    int64  `json:"sizeBytes"`
	Path         string `json:"path"`
	OriginalName string `json:"originalName"`
	CoverHref    string `json:"coverHref"`
	PageCount    int    `json:"pageCount"`
	ContentHash  string `json:"contentHash"`
}

// Chapter 是章节结构。
type Chapter struct {
	ID        int64  `json:"id"`
	Ordinal   int    `json:"ordinal"`
	Title     string `json:"title"`
	Href      string `json:"href"`
	Depth     int    `json:"depth"`
	CharCount int    `json:"charCount"`
}

// Detail 是书籍详情。
type Detail struct {
	Book     Book      `json:"book"`
	Files    []File    `json:"files"`
	Chapters []Chapter `json:"chapters"`
}

// Progress 是阅读进度。
type Progress struct {
	BookID          int64   `json:"bookId"`
	ChapterID       *int64  `json:"chapterId,omitempty"`
	CharOffset      int     `json:"charOffset"`
	PercentPermille int     `json:"percentPermille"`
	Percent         float64 `json:"percent"`
	UpdatedAt       string  `json:"updatedAt"`
}

// ContinueItem 是「继续阅读」的一项。
type ContinueItem struct {
	Book     Book     `json:"book"`
	Progress Progress `json:"progress"`
}

// User 是当前登录用户。
type User struct {
	ID          string `json:"id"`
	Username    string `json:"username"`
	DisplayName string `json:"displayName"`
	Email       string `json:"email"`
	Role        string `json:"role"`
	Active      bool   `json:"active"`
}

// ChapterContent 是一章正文。
type ChapterContent struct {
	Format string `json:"format"`
	MIME   string `json:"mime"`
	Text   string `json:"text"`
	Raw    string `json:"raw"`
}

// APIError 是 helper 返回的结构化错误。
type APIError struct {
	Status  int    `json:"-"`
	Code    string `json:"code"`
	Message string `json:"message"`
}

func (e *APIError) Error() string {
	if e.Code != "" {
		return fmt.Sprintf("helper: %s (%d)", e.Code, e.Status)
	}
	return fmt.Sprintf("helper: %d", e.Status)
}

// Client 访问 helper 的 /internal 接口。
type Client struct {
	base   string
	client *http.Client
}

// NewClient 构造 helper 客户端。
func NewClient(base string) *Client {
	return &Client{
		base:   base,
		client: &http.Client{Timeout: 30 * time.Second},
	}
}

func (c *Client) do(ctx context.Context, method, path, token string, in, out any) error {
	var body io.Reader
	if in != nil {
		raw, err := json.Marshal(in)
		if err != nil {
			return err
		}
		body = bytes.NewReader(raw)
	}

	req, err := http.NewRequestWithContext(ctx, method, c.base+path, body)
	if err != nil {
		return err
	}
	if in != nil {
		req.Header.Set("Content-Type", "application/json")
	}
	if token != "" {
		req.Header.Set("Authorization", "Bearer "+token)
	}

	resp, err := c.client.Do(req)
	if err != nil {
		return err
	}
	defer resp.Body.Close()

	if resp.StatusCode >= 400 {
		e := &APIError{Status: resp.StatusCode}
		var payload struct {
			Code    string `json:"code"`
			Message string `json:"message"`
		}
		if err := json.NewDecoder(resp.Body).Decode(&payload); err == nil {
			e.Code = payload.Code
			e.Message = payload.Message
		}
		return e
	}
	if out != nil && resp.StatusCode != http.StatusNoContent {
		return json.NewDecoder(resp.Body).Decode(out)
	}
	return nil
}

// Login 用账号密码换会话令牌。
func (c *Client) Login(ctx context.Context, username, password string) (string, User, error) {
	var res struct {
		Token string `json:"token"`
		User  User   `json:"user"`
	}
	err := c.do(ctx, http.MethodPost, "/internal/login", "",
		map[string]string{"username": username, "password": password}, &res)
	return res.Token, res.User, err
}

// Me 读取当前用户。
func (c *Client) Me(ctx context.Context, token string) (User, error) {
	var u User
	err := c.do(ctx, http.MethodGet, "/internal/me", token, nil, &u)
	return u, err
}

// Books 读取书目分页。
func (c *Client) Books(ctx context.Context, token string, limit, offset int) ([]Book, error) {
	var res struct {
		Items []Book `json:"items"`
	}
	path := fmt.Sprintf("/internal/books?limit=%d&offset=%d", limit, offset)
	err := c.do(ctx, http.MethodGet, path, token, nil, &res)
	return res.Items, err
}

// Continue 读取继续阅读列表。
func (c *Client) Continue(ctx context.Context, token string, limit int) ([]ContinueItem, error) {
	var res struct {
		Items []ContinueItem `json:"items"`
	}
	path := fmt.Sprintf("/internal/continue?limit=%d", limit)
	err := c.do(ctx, http.MethodGet, path, token, nil, &res)
	return res.Items, err
}

// Detail 读取书籍详情。
func (c *Client) Detail(ctx context.Context, token string, bookID int64) (Detail, error) {
	var d Detail
	err := c.do(ctx, http.MethodGet, fmt.Sprintf("/internal/books/%d", bookID), token, nil, &d)
	return d, err
}

// ChapterContent 读取一章正文。
func (c *Client) ChapterContent(ctx context.Context, token string, bookID, chapterID int64) (ChapterContent, error) {
	var cc ChapterContent
	path := fmt.Sprintf("/internal/chapters/%d/content?bookId=%d", chapterID, bookID)
	err := c.do(ctx, http.MethodGet, path, token, nil, &cc)
	return cc, err
}

// SetProgress 写入阅读进度。
func (c *Client) SetProgress(ctx context.Context, token string, p Progress) error {
	return c.do(ctx, http.MethodPost, "/internal/progress", token, p, nil)
}


// Setting 是一条个人设置。
type Setting struct {
	Name  string `json:"name"`
	Value string `json:"value"`
}

// Settings 读取当前用户的个人设置。
func (c *Client) Settings(ctx context.Context, token string) ([]Setting, error) {
	var res struct {
		Items []Setting `json:"items"`
	}
	err := c.do(ctx, http.MethodGet, "/internal/me/settings", token, nil, &res)
	return res.Items, err
}

// SetSetting 写入一条个人设置。
func (c *Client) SetSetting(ctx context.Context, token, name, value string) error {
	path := "/internal/me/settings/" + url.PathEscape(name)
	return c.do(ctx, http.MethodPut, path, token, map[string]string{"value": value}, nil)
}

// GetBytes 读取 helper 的原始响应体（清单、书内资源等）。
func (c *Client) GetBytes(ctx context.Context, token, path string) ([]byte, string, error) {
	req, err := http.NewRequestWithContext(ctx, http.MethodGet, c.base+path, nil)
	if err != nil {
		return nil, "", err
	}
	if token != "" {
		req.Header.Set("Authorization", "Bearer "+token)
	}
	resp, err := c.client.Do(req)
	if err != nil {
		return nil, "", err
	}
	defer resp.Body.Close()
	if resp.StatusCode >= 400 {
		e := &APIError{Status: resp.StatusCode}
		var payload struct {
			Code string `json:"code"`
		}
		_ = json.NewDecoder(resp.Body).Decode(&payload)
		e.Code = payload.Code
		return nil, "", e
	}
	raw, err := io.ReadAll(resp.Body)
	if err != nil {
		return nil, "", err
	}
	return raw, resp.Header.Get("Content-Type"), nil
}



// GetProgress 读取当前用户在某本书上的进度。
func (c *Client) GetProgress(ctx context.Context, token string, bookID int64) (Progress, error) {
	var p Progress
	err := c.do(ctx, http.MethodGet, fmt.Sprintf("/internal/progress?bookId=%d", bookID), token, nil, &p)
	return p, err
}

// PutCover 上传封面图片字节。
func (c *Client) PutCover(ctx context.Context, token string, bookID int64, data []byte, contentType string) error {
	req, err := http.NewRequestWithContext(ctx, http.MethodPut,
		fmt.Sprintf("%s/internal/books/%d/cover", c.base, bookID), bytes.NewReader(data))
	if err != nil {
		return err
	}
	if contentType == "" {
		contentType = "image/png"
	}
	req.Header.Set("Content-Type", contentType)
	if token != "" {
		req.Header.Set("Authorization", "Bearer "+token)
	}
	resp, err := c.client.Do(req)
	if err != nil {
		return err
	}
	defer resp.Body.Close()
	if resp.StatusCode >= 400 {
		return &APIError{Status: resp.StatusCode}
	}
	return nil
}

// BookFile 取原始文件字节流，调用方负责关闭。
func (c *Client) BookFile(ctx context.Context, token string, bookID int64, format string) (*http.Response, error) {
	path := fmt.Sprintf("/internal/books/%d/file?format=%s", bookID, url.QueryEscape(format))
	req, err := http.NewRequestWithContext(ctx, http.MethodGet, c.base+path, nil)
	if err != nil {
		return nil, err
	}
	if token != "" {
		req.Header.Set("Authorization", "Bearer "+token)
	}
	resp, err := c.client.Do(req)
	if err != nil {
		return nil, err
	}
	if resp.StatusCode >= 400 {
		e := &APIError{Status: resp.StatusCode}
		var payload struct {
			Code string `json:"code"`
		}
		_ = json.NewDecoder(resp.Body).Decode(&payload)
		e.Code = payload.Code
		resp.Body.Close()
		return nil, e
	}
	return resp, nil
}

// Cover 取封面响应体，调用方负责关闭。
func (c *Client) Cover(ctx context.Context, token string, bookID int64) (*http.Response, error) {
	req, err := http.NewRequestWithContext(ctx, http.MethodGet,
		fmt.Sprintf("%s/internal/books/%d/cover", c.base, bookID), nil)
	if err != nil {
		return nil, err
	}
	if token != "" {
		req.Header.Set("Authorization", "Bearer "+token)
	}
	resp, err := c.client.Do(req)
	if err != nil {
		return nil, err
	}
	if resp.StatusCode >= 400 {
		e := &APIError{Status: resp.StatusCode}
		var payload struct {
			Code string `json:"code"`
		}
		_ = json.NewDecoder(resp.Body).Decode(&payload)
		e.Code = payload.Code
		resp.Body.Close()
		return nil, e
	}
	return resp, nil
}
