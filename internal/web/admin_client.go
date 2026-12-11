package web

import (
	"context"
	"fmt"
	"net/http"
)

// AdminStats 是管理概览统计。
type AdminStats struct {
	Books      int64            `json:"books"`
	Users      int64            `json:"users"`
	Chapters   int64            `json:"chapters"`
	Files      int64            `json:"files"`
	WithCover  int64            `json:"withCover"`
	TotalBytes int64            `json:"totalBytes"`
	Formats    map[string]int64 `json:"formats"`
}

// AdminUser 是用户管理列表项。
type AdminUser struct {
	ID          string `json:"id"`
	Username    string `json:"username"`
	DisplayName string `json:"displayName"`
	Email       string `json:"email"`
	Role        string `json:"role"`
	Active      bool   `json:"active"`
	CreatedAt   string `json:"createdAt"`
	LastLoginAt string `json:"lastLoginAt"`
}

// AdminBook 是书籍管理列表项。
type AdminBook struct {
	ID          int64    `json:"id"`
	Title       string   `json:"title"`
	Author      string   `json:"author"`
	Language    string   `json:"language"`
	Description string   `json:"description"`
	CoverPath   string   `json:"coverPath"`
	Formats     []string `json:"formats"`
	Chapters    int      `json:"chapters"`
	Bytes       int64    `json:"bytes"`
	Size        string   `json:"-"`
}

// ScanResult 是书库扫描结果。
type ScanResult struct {
	Scanned          int    `json:"scanned"`
	Imported         int    `json:"imported"`
	Updated          int    `json:"updated"`
	SkippedUnchanged int    `json:"skippedUnchanged"`
	SkippedDuplicate int    `json:"skippedDuplicate"`
	Failed           int    `json:"failed"`
	Errors           []struct {
		Path    string `json:"path"`
		Message string `json:"message"`
	} `json:"errors"`
	Items []ScanItem `json:"items"`
}

// ScanItem 是扫描结果里的单个文件。
type ScanItem struct {
	Path   string `json:"path"`
	Title  string `json:"title"`
	Status string `json:"status"`
	BookID int64  `json:"bookId"`
}


// AdminRoot 读取书库根目录与启动默认值。
func (c *Client) AdminRoot(ctx context.Context, token string) (root, configRoot string, err error) {
	var out struct {
		Root       string `json:"root"`
		ConfigRoot string `json:"configRoot"`
	}
	err = c.do(ctx, http.MethodGet, "/internal/admin/settings/root", token, nil, &out)
	return out.Root, out.ConfigRoot, err
}

// SetAdminRoot 保存书库根目录。
func (c *Client) SetAdminRoot(ctx context.Context, token, root string) (string, error) {
	var out struct {
		Root string `json:"root"`
	}
	err := c.do(ctx, http.MethodPut, "/internal/admin/settings/root", token, map[string]string{"root": root}, &out)
	return out.Root, err
}

func (c *Client) AdminStats(ctx context.Context, token string) (AdminStats, error) {
	var out AdminStats
	err := c.do(ctx, http.MethodGet, "/internal/admin/stats", token, nil, &out)
	return out, err
}

func (c *Client) AdminUsers(ctx context.Context, token string) ([]AdminUser, error) {
	var out struct {
		Users []AdminUser `json:"users"`
	}
	if err := c.do(ctx, http.MethodGet, "/internal/admin/users?limit=500", token, nil, &out); err != nil {
		return nil, err
	}
	return out.Users, nil
}

func (c *Client) AdminUpdateUser(ctx context.Context, token, username string, role *string, active *bool) (AdminUser, error) {
	body := map[string]any{}
	if role != nil {
		body["role"] = *role
	}
	if active != nil {
		body["active"] = *active
	}
	var out AdminUser
	path := fmt.Sprintf("/internal/admin/users/%s", username)
	err := c.do(ctx, http.MethodPatch, path, token, body, &out)
	return out, err
}

func (c *Client) AdminResetPassword(ctx context.Context, token, username, password string) error {
	path := fmt.Sprintf("/internal/admin/users/%s/reset-password", username)
	return c.do(ctx, http.MethodPost, path, token, map[string]string{"password": password}, nil)
}

func (c *Client) AdminBooks(ctx context.Context, token string) ([]AdminBook, error) {
	var out struct {
		Books []AdminBook `json:"books"`
	}
	if err := c.do(ctx, http.MethodGet, "/internal/admin/books?limit=500", token, nil, &out); err != nil {
		return nil, err
	}
	return out.Books, nil
}

func (c *Client) AdminUpdateBook(ctx context.Context, token string, id int64, fields map[string]string) (AdminBook, error) {
	var out AdminBook
	path := fmt.Sprintf("/internal/admin/books/%d", id)
	err := c.do(ctx, http.MethodPatch, path, token, fields, &out)
	return out, err
}

func (c *Client) AdminDeleteBook(ctx context.Context, token string, id int64) error {
	return c.do(ctx, http.MethodDelete, fmt.Sprintf("/internal/admin/books/%d", id), token, nil, nil)
}

func (c *Client) Scan(ctx context.Context, token, root string, dryRun bool) (ScanResult, error) {
	var out ScanResult
	body := map[string]any{"root": root, "dryRun": dryRun}
	err := c.do(ctx, http.MethodPost, "/internal/scan", token, body, &out)
	return out, err
}

