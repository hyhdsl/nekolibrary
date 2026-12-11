package main

import (
	"context"
	"errors"
	"flag"
	"fmt"
	"os"
	"strings"
	"text/tabwriter"

	"github.com/hyhdsl/nekolibrary/internal/config"
	"github.com/hyhdsl/nekolibrary/internal/store"
	"github.com/hyhdsl/nekolibrary/internal/version"
)

func main() {
	if err := run(context.Background(), os.Args[1:]); err != nil {
		fmt.Fprintln(os.Stderr, "错误:", err)
		os.Exit(1)
	}
}

func run(ctx context.Context, args []string) error {
	if len(args) == 0 {
		usage()
		return nil
	}

	switch args[0] {
	case "version", "--version", "-v":
		fmt.Println(version.Full())
		return nil
	case "help", "--help", "-h":
		usage()
		return nil
	case "migrate":
		return cmdMigrate(ctx, args[1:])
	case "db":
		return cmdDB(ctx, args[1:])
	case "settings":
		return cmdSettings(ctx, args[1:])
	default:
		usage()
		return fmt.Errorf("未知命令 %q", args[0])
	}
}

func usage() {
	lines := []string{
		"nekolibrary - 在线电子书阅读系统",
		"",
		"用法:",
		"  nekolibrary version                打印版本",
		"  nekolibrary migrate                执行数据库迁移",
		"  nekolibrary db ping                检查数据库连通性与 schema 版本",
		"  nekolibrary settings list          列出设置项",
		"  nekolibrary settings get <name>    读取设置项",
		"  nekolibrary settings set <name> <value>",
		"  nekolibrary settings del <name>",
		"",
		"数据库通过环境变量配置：DB_DRIVER=sqlite|mysql、DB_PATH、DB_DSN 等。",
	}
	for _, line := range lines {
		fmt.Fprintln(os.Stderr, line)
	}
}

func openStore(ctx context.Context) (*store.Store, error) {
	cfg := config.Load()
	return store.Open(ctx, store.Config{
		Driver:       cfg.Driver,
		Path:         cfg.Path,
		DSN:          cfg.DSN,
		MaxOpenConns: cfg.MaxOpenConns,
	})
}

func cmdMigrate(ctx context.Context, args []string) error {
	flags := flag.NewFlagSet("migrate", flag.ExitOnError)
	if err := flags.Parse(args); err != nil {
		return err
	}

	s, err := openStore(ctx)
	if err != nil {
		return err
	}
	defer func() { _ = s.Close() }()

	applied, err := s.Migrate(ctx)
	if err != nil {
		return err
	}
	v, err := s.SchemaVersion(ctx)
	if err != nil {
		return err
	}

	fmt.Printf("方言=%s 本次应用=%d 当前版本=%d\n", s.Dialect().Name(), applied, v)
	return nil
}

func cmdDB(ctx context.Context, args []string) error {
	if len(args) == 0 || args[0] != "ping" {
		return errors.New("用法: nekolibrary db ping")
	}

	s, err := openStore(ctx)
	if err != nil {
		return err
	}
	defer func() { _ = s.Close() }()

	var one int
	if err := s.DB().QueryRowContext(ctx, "SELECT 1").Scan(&one); err != nil {
		return fmt.Errorf("ping 失败: %w", err)
	}

	v, err := s.SchemaVersion(ctx)
	if err != nil {
		return err
	}
	fmt.Printf("ok 方言=%s schema版本=%d\n", s.Dialect().Name(), v)
	return nil
}

func cmdSettings(ctx context.Context, args []string) error {
	if len(args) == 0 {
		return errors.New("用法: nekolibrary settings list|get|set|del")
	}

	s, err := openStore(ctx)
	if err != nil {
		return err
	}
	defer func() { _ = s.Close() }()

	switch args[0] {
	case "list":
		items, err := s.ListSettings(ctx)
		if err != nil {
			return err
		}
		w := tabwriter.NewWriter(os.Stdout, 0, 4, 2, ' ', 0)
		for _, item := range items {
			fmt.Fprintf(w, "%s\t%s\t%s\n", item.Name, item.Value, item.UpdatedAt.Format("2006-01-02 15:04:05"))
		}
		return w.Flush()

	case "get":
		if len(args) < 2 {
			return errors.New("用法: nekolibrary settings get <name>")
		}
		item, err := s.GetSetting(ctx, args[1])
		if errors.Is(err, store.ErrSettingNotFound) {
			return fmt.Errorf("设置项不存在: %s", args[1])
		}
		if err != nil {
			return err
		}
		fmt.Println(item.Value)
		return nil

	case "set":
		if len(args) < 3 {
			return errors.New("用法: nekolibrary settings set <name> <value>")
		}
		if err := s.SetSetting(ctx, args[1], strings.Join(args[2:], " ")); err != nil {
			return err
		}
		fmt.Printf("已写入 %s\n", args[1])
		return nil

	case "del":
		if len(args) < 2 {
			return errors.New("用法: nekolibrary settings del <name>")
		}
		ok, err := s.DeleteSetting(ctx, args[1])
		if err != nil {
			return err
		}
		if !ok {
			return fmt.Errorf("设置项不存在: %s", args[1])
		}
		fmt.Printf("已删除 %s\n", args[1])
		return nil

	default:
		return fmt.Errorf("未知子命令 %q（可用 list/get/set/del）", args[0])
	}
}
