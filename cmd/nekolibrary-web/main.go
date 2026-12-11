// Command nekolibrary-web 是面向浏览器的 Web 面板。
//
// 它只与 helper 的 HTTP 接口通信，不直接访问数据库或 core。
package main

import (
	"log"
	"net/http"
	"os"
	"time"

	"github.com/hyhdsl/nekolibrary/internal/i18n"
	"github.com/hyhdsl/nekolibrary/internal/web"
)

func main() {
	addr := env("WEB_ADDR", "127.0.0.1:7080")
	helperURL := env("NEKOLIBRARY_HELPER_URL", "http://127.0.0.1:7070")

	srv := web.New(web.Config{
		HelperURL: helperURL,
		Lang:      i18n.Detect(""),
		Version:   web.Version,
	})

	httpServer := &http.Server{
		Addr:              addr,
		Handler:           srv.Handler(),
		ReadHeaderTimeout: 5 * time.Second,
		ReadTimeout:       30 * time.Second,
		WriteTimeout:      60 * time.Second,
		IdleTimeout:       120 * time.Second,
	}

	log.Printf("nekolibrary-web listening on %s (helper=%s)", addr, helperURL)
	if err := httpServer.ListenAndServe(); err != nil && err != http.ErrServerClosed {
		log.Fatal(err)
	}
}

func env(key, fallback string) string {
	if v := os.Getenv(key); v != "" {
		return v
	}
	return fallback
}
