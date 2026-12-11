package main

import (
	"context"
	"errors"
	"log"
	"net/http"
	"os"
	"os/signal"
	"syscall"
	"time"

	"github.com/hyhdsl/nekolibrary/internal/config"
	"github.com/hyhdsl/nekolibrary/internal/core"
	"github.com/hyhdsl/nekolibrary/internal/helper"
)

func main() {
	addr := os.Getenv("HELPER_ADDR")
	if addr == "" {
		addr = "127.0.0.1:7070"
	}

	cfg := config.Load()
	svc, err := core.Open(context.Background(), core.OpenOptions{
		Driver:       cfg.Driver,
		DSN:          cfg.DSN,
		Path:         cfg.Path,
		MaxOpenConns: cfg.MaxOpenConns,
		LibraryRoot:  cfg.LibraryRoot,
		DataDir:      cfg.DataDir,
	})
	if err != nil {
		log.Fatalf("helper: open database: %v", err)
	}
	defer func() { _ = svc.Close() }()

	if pw, action, bootErr := svc.EnsureBuiltinAdmin(context.Background()); bootErr != nil {
		log.Printf("helper: ensure builtin admin: %v", bootErr)
	} else if action != "" {
		if pw != "" {
			log.Printf("nekolibrary: %s; username=admin password=%s (change it with the CLI)", action, pw)
		} else {
			log.Printf("nekolibrary: %s", action)
		}
	}

	srv := &http.Server{
		Addr:              addr,
		Handler:           helper.New(svc).Handler(),
		ReadHeaderTimeout: 5 * time.Second,
	}

	stop := make(chan os.Signal, 1)
	signal.Notify(stop, os.Interrupt, syscall.SIGTERM)
	go func() {
		<-stop
		ctx, cancel := context.WithTimeout(context.Background(), 5*time.Second)
		defer cancel()
		_ = srv.Shutdown(ctx)
	}()

	log.Printf("nekolibrary-helper listening on %s", addr)
	if err := srv.ListenAndServe(); err != nil && !errors.Is(err, http.ErrServerClosed) {
		log.Fatalf("helper: %v", err)
	}
}
