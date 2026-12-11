package web

import (
	"compress/gzip"
	"io"
	"net/http"
	"net/http/httptest"
	"net/url"
	"strings"
	"testing"

	"github.com/hyhdsl/nekolibrary/internal/i18n"
)

func fakeHelper(t *testing.T) *httptest.Server {
	t.Helper()
	mux := http.NewServeMux()
	mux.HandleFunc("POST /internal/login", func(w http.ResponseWriter, r *http.Request) {
		w.Header().Set("Content-Type", "application/json")
		_, _ = w.Write([]byte(`{"token":"tok","user":{"id":"u1","username":"alice","role":"admin"}}`))
	})
	mux.HandleFunc("GET /internal/me", func(w http.ResponseWriter, r *http.Request) {
		if r.Header.Get("Authorization") != "Bearer tok" {
			w.WriteHeader(http.StatusUnauthorized)
			_, _ = w.Write([]byte(`{"code":"session_invalid","message":"nope"}`))
			return
		}
		_, _ = w.Write([]byte(`{"id":"u1","username":"alice","email":"alice@example.com","role":"admin","active":true}`))
	})
	mux.HandleFunc("GET /internal/books", func(w http.ResponseWriter, r *http.Request) {
		_, _ = w.Write([]byte(`{"items":[{"id":1,"title":"山与海","author":"大食懒","coverPath":""}]}`))
	})
	mux.HandleFunc("GET /internal/continue", func(w http.ResponseWriter, r *http.Request) {
		_, _ = w.Write([]byte(`{"items":[{"book":{"id":1,"title":"山与海"},"progress":{"bookId":1,"chapterId":10,"percent":42}}]}`))
	})
	mux.HandleFunc("GET /internal/books/{id}", func(w http.ResponseWriter, r *http.Request) {
		_, _ = w.Write([]byte(`{"book":{"id":1,"title":"山与海","author":"大食懒"},"files":[{"id":1,"format":"TXT"}],"chapters":[{"id":10,"ordinal":1,"title":"第一章","charCount":120},{"id":11,"ordinal":2,"title":"第二章","charCount":80}]}`))
	})
	mux.HandleFunc("GET /internal/chapters/{id}/content", func(w http.ResponseWriter, r *http.Request) {
		_, _ = w.Write([]byte(`{"format":"text","mime":"text/plain","text":"第一章正文内容" }`))
	})
	mux.HandleFunc("POST /internal/progress", func(w http.ResponseWriter, r *http.Request) {
		w.WriteHeader(http.StatusNoContent)
	})
	return httptest.NewServer(mux)
}

func newTestServer(t *testing.T) (*httptest.Server, *http.Client) {
	t.Helper()
	helper := fakeHelper(t)
	t.Cleanup(helper.Close)
	web := New(Config{HelperURL: helper.URL, Lang: i18n.ZH})
	srv := httptest.NewServer(web.Handler())
	t.Cleanup(srv.Close)

	jar := newJar()
	return srv, &http.Client{
		CheckRedirect: func(*http.Request, []*http.Request) error { return http.ErrUseLastResponse },
		Jar:           jar,
	}
}

func TestRequiresLogin(t *testing.T) {
	srv, client := newTestServer(t)
	resp, err := client.Get(srv.URL + "/")
	if err != nil {
		t.Fatal(err)
	}
	defer resp.Body.Close()
	if resp.StatusCode != http.StatusSeeOther {
		t.Fatalf("status=%d want 303", resp.StatusCode)
	}
	if loc := resp.Header.Get("Location"); !strings.HasPrefix(loc, "/login?next=") {
		t.Fatalf("location=%q", loc)
	}
}

func TestLoginAndShelf(t *testing.T) {
	srv, client := newTestServer(t)
	form := url.Values{"username": {"alice"}, "password": {"secret"}, "next": {"/"}}
	resp, err := client.PostForm(srv.URL+"/login", form)
	if err != nil {
		t.Fatal(err)
	}
	if resp.StatusCode != http.StatusSeeOther {
		t.Fatalf("login status=%d", resp.StatusCode)
	}
	resp.Body.Close()

	resp, err = client.Get(srv.URL + "/")
	if err != nil {
		t.Fatal(err)
	}
	defer resp.Body.Close()
	body, _ := io.ReadAll(resp.Body)
	if resp.StatusCode != http.StatusOK {
		t.Fatalf("shelf status=%d", resp.StatusCode)
	}
	if !strings.Contains(string(body), "山与海") {
		t.Fatalf("shelf missing book title: %s", string(body)[:200])
	}
	if !strings.Contains(string(body), "书架") {
		t.Fatalf("shelf missing zh copy")
	}
}

func TestEnglishLocale(t *testing.T) {
	srv, client := newTestServer(t)
	resp, err := client.PostForm(srv.URL+"/login", url.Values{"username": {"alice"}, "password": {"x"}})
	if err != nil {
		t.Fatal(err)
	}
	resp.Body.Close()

	req, _ := http.NewRequest(http.MethodGet, srv.URL+"/", nil)
	req.Header.Set("Accept-Language", "en-US,en;q=0.9")
	req.AddCookie(&http.Cookie{Name: langCookie, Value: "en"})
	resp, err = client.Do(req)
	if err != nil {
		t.Fatal(err)
	}
	defer resp.Body.Close()
	body, _ := io.ReadAll(resp.Body)
	if !strings.Contains(string(body), "Books") {
		t.Fatalf("english copy missing: %s", string(body)[:300])
	}
}

func TestGzip(t *testing.T) {
	srv, client := newTestServer(t)
	resp, err := client.PostForm(srv.URL+"/login", url.Values{"username": {"alice"}, "password": {"x"}})
	if err != nil {
		t.Fatal(err)
	}
	resp.Body.Close()

	req, _ := http.NewRequest(http.MethodGet, srv.URL+"/", nil)
	req.Header.Set("Accept-Encoding", "gzip")
	resp, err = client.Do(req)
	if err != nil {
		t.Fatal(err)
	}
	defer resp.Body.Close()
	if resp.Header.Get("Content-Encoding") != "gzip" {
		t.Fatalf("expect gzip, got %q", resp.Header.Get("Content-Encoding"))
	}
	zr, err := gzip.NewReader(resp.Body)
	if err != nil {
		t.Fatal(err)
	}
	defer zr.Close()
	body, _ := io.ReadAll(zr)
	if !strings.Contains(string(body), "山与海") {
		t.Fatalf("gzip body missing title")
	}
}

func TestReader(t *testing.T) {
	srv, client := newTestServer(t)
	resp, err := client.PostForm(srv.URL+"/login", url.Values{"username": {"alice"}, "password": {"x"}})
	if err != nil {
		t.Fatal(err)
	}
	resp.Body.Close()

	resp, err = client.Get(srv.URL + "/read/1/10")
	if err != nil {
		t.Fatal(err)
	}
	defer resp.Body.Close()
	body, _ := io.ReadAll(resp.Body)
	if resp.StatusCode != http.StatusOK {
		t.Fatalf("reader status=%d", resp.StatusCode)
	}
	if !strings.Contains(string(body), "第一章正文内容") {
		t.Fatalf("reader missing content: %s", string(body)[:300])
	}
}

func TestThemeSwitch(t *testing.T) {
	srv, client := newTestServer(t)
	resp, err := client.Get(srv.URL + "/theme/dark?next=/")
	if err != nil {
		t.Fatal(err)
	}
	defer resp.Body.Close()
	if resp.StatusCode != http.StatusSeeOther {
		t.Fatalf("status=%d", resp.StatusCode)
	}
	found := false
	for _, c := range resp.Cookies() {
		if c.Name == themeCookie && c.Value == "dark" {
			found = true
		}
	}
	if !found {
		t.Fatalf("theme cookie not set")
	}
}

// newJar 是极简 CookieJar，避免测试里再引第三方库。
type jar struct {
	cookies map[string]*http.Cookie
}

func newJar() *jar { return &jar{cookies: map[string]*http.Cookie{}} }

func (j *jar) SetCookies(_ *url.URL, cookies []*http.Cookie) {
	for _, c := range cookies {
		if c.MaxAge < 0 {
			delete(j.cookies, c.Name)
			continue
		}
		j.cookies[c.Name] = c
	}
}

func (j *jar) Cookies(_ *url.URL) []*http.Cookie {
	out := make([]*http.Cookie, 0, len(j.cookies))
	for _, c := range j.cookies {
		out = append(out, c)
	}
	return out
}
