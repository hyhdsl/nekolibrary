package main

import (
	"context"
	"errors"
	"flag"
	"fmt"
	"os"
	"strconv"
	"strings"
	"text/tabwriter"

	"github.com/hyhdsl/nekolibrary/internal/config"
	"github.com/hyhdsl/nekolibrary/internal/core"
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
		return cmdMigrate(ctx)
	case "db":
		return cmdDB(ctx, args[1:])
	case "settings":
		return cmdSettings(ctx, args[1:])
	case "users":
		return cmdUsers(ctx, args[1:])
	case "books":
		return cmdBooks(ctx, args[1:])
	case "library":
		return cmdLibrary(ctx, args[1:])
	default:
		usage()
		return fmt.Errorf("未知命令 %q", args[0])
	}
}

func usage() {
	lines := []string{
		"nekolibrary - 在线电子书阅读系统（CLI：管理与索引）",
		"",
		"用法:",
		"  nekolibrary version                       打印版本",
		"  nekolibrary migrate                       执行数据库迁移",
		"  nekolibrary db ping                       检查数据库连通性与 schema 版本",
		"  nekolibrary settings list                 列出全局设置",
		"  nekolibrary settings get <name>",
		"  nekolibrary settings set <name> <value>",
		"  nekolibrary settings del <name>",
		"  nekolibrary users create --username <u> --password <p> [--role admin|user]",
		"  nekolibrary users list",
		"  nekolibrary users role <username> admin|user",
		"  nekolibrary users enable|disable <username>",
		"  nekolibrary users revoke <username>       强制该用户全部会话失效",
		"  nekolibrary users delete <username>",
		"  nekolibrary books list                    列出已索引的书",
		"  nekolibrary books show <id>               查看书的结构",
		"  nekolibrary library scan [--root DIR] [--dry-run]",
		"",
		"CLI 只经 core 用例层，不直接操作数据库；阅读界面由 Web 面板负责。",
		"书库根目录来自 LIBRARY_ROOT 或 --root；只索引不搬运文件。",
	}
	for _, line := range lines {
		fmt.Fprintln(os.Stderr, line)
	}
}

// openService 是 CLI 访问业务的唯一入口。
func openService(ctx context.Context) (*core.Service, error) {
	cfg := config.Load()
	return core.Open(ctx, core.OpenOptions{
		Driver:       cfg.Driver,
		DSN:          cfg.DSN,
		Path:         cfg.Path,
		MaxOpenConns: cfg.MaxOpenConns,
		LibraryRoot:  cfg.LibraryRoot,
	})
}

func cmdMigrate(ctx context.Context) error {
	svc, err := openService(ctx)
	if err != nil {
		return err
	}
	defer func() { _ = svc.Close() }()

	applied, version, err := svc.Migrate(ctx)
	if err != nil {
		return err
	}
	fmt.Printf("本次应用=%d 当前版本=%d\n", applied, version)
	return nil
}

func cmdDB(ctx context.Context, args []string) error {
	if len(args) == 0 || args[0] != "ping" {
		return errors.New("用法: nekolibrary db ping")
	}

	svc, err := openService(ctx)
	if err != nil {
		return err
	}
	defer func() { _ = svc.Close() }()

	if err := svc.Ping(ctx); err != nil {
		return err
	}
	version, err := svc.SchemaVersion(ctx)
	if err != nil {
		return err
	}
	fmt.Printf("ok schema版本=%d\n", version)
	return nil
}

func cmdSettings(ctx context.Context, args []string) error {
	if len(args) == 0 {
		return errors.New("用法: nekolibrary settings list|get|set|del")
	}

	svc, err := openService(ctx)
	if err != nil {
		return err
	}
	defer func() { _ = svc.Close() }()

	switch args[0] {
	case "list":
		items, err := svc.ListSettings(ctx)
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
		item, err := svc.GetSetting(ctx, args[1])
		if errors.Is(err, core.ErrSettingNotFound) {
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
		if err := svc.SetSetting(ctx, args[1], strings.Join(args[2:], " ")); err != nil {
			return err
		}
		fmt.Printf("已写入 %s\n", args[1])
		return nil

	case "del":
		if len(args) < 2 {
			return errors.New("用法: nekolibrary settings del <name>")
		}
		ok, err := svc.DeleteSetting(ctx, args[1])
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

func cmdUsers(ctx context.Context, args []string) error {
	if len(args) == 0 {
		return errors.New("用法: nekolibrary users create|list|role|enable|disable|revoke|delete")
	}

	svc, err := openService(ctx)
	if err != nil {
		return err
	}
	defer func() { _ = svc.Close() }()

	switch args[0] {
	case "create":
		return usersCreate(ctx, svc, args[1:])
	case "list":
		return usersList(ctx, svc)
	case "role":
		return usersSetRole(ctx, svc, args[1:])
	case "enable":
		return usersSetActive(ctx, svc, args[1:], true)
	case "disable":
		return usersSetActive(ctx, svc, args[1:], false)
	case "revoke":
		return usersRevoke(ctx, svc, args[1:])
	case "delete":
		return usersDelete(ctx, svc, args[1:])
	default:
		return fmt.Errorf("未知子命令 %q", args[0])
	}
}

func usersCreate(ctx context.Context, svc *core.Service, args []string) error {
	flags := flag.NewFlagSet("users create", flag.ExitOnError)
	username := flags.String("username", "", "登录名")
	password := flags.String("password", "", "初始密码")
	role := flags.String("role", string(core.RoleUser), "角色：admin 或 user")
	displayName := flags.String("display-name", "", "昵称")
	email := flags.String("email", "", "邮箱")
	if err := flags.Parse(args); err != nil {
		return err
	}
	if *username == "" || *password == "" {
		return errors.New("用法: nekolibrary users create --username <u> --password <p> [--role admin]")
	}

	parsedRole, err := core.ParseRole(*role)
	if err != nil {
		return err
	}

	user, err := svc.CreateUser(ctx, core.NewUser{
		Username:    *username,
		Password:    *password,
		DisplayName: *displayName,
		Email:       *email,
		Role:        parsedRole,
	})
	if err != nil {
		return err
	}
	fmt.Printf("已创建用户 %s（id=%s，角色=%s）\n", user.Username, user.ID.String(), user.Role)
	return nil
}

func usersList(ctx context.Context, svc *core.Service) error {
	users, err := svc.ListUsers(ctx, 200, 0)
	if err != nil {
		return err
	}

	w := tabwriter.NewWriter(os.Stdout, 0, 4, 2, ' ', 0)
	fmt.Fprintln(w, "ID\tUSERNAME\tROLE\tACTIVE\tCREATED")
	for _, u := range users {
		fmt.Fprintf(w, "%s\t%s\t%s\t%t\t%s\n",
			u.ID.String(), u.Username, u.Role, u.IsActive, u.CreatedAt.Format("2006-01-02 15:04"))
	}
	return w.Flush()
}

func usersSetRole(ctx context.Context, svc *core.Service, args []string) error {
	if len(args) < 2 {
		return errors.New("用法: nekolibrary users role <username> admin|user")
	}
	role, err := core.ParseRole(args[1])
	if err != nil {
		return err
	}
	user, err := svc.SetUserRole(ctx, args[0], role)
	if err != nil {
		return err
	}
	fmt.Printf("已把 %s 的角色设为 %s\n", user.Username, user.Role)
	return nil
}

func usersSetActive(ctx context.Context, svc *core.Service, args []string, active bool) error {
	if len(args) < 1 {
		return errors.New("用法: nekolibrary users enable|disable <username>")
	}
	user, err := svc.SetUserActive(ctx, args[0], active)
	if err != nil {
		return err
	}
	state := "启用"
	if !active {
		state = "停用"
	}
	fmt.Printf("已%s用户 %s\n", state, user.Username)
	return nil
}

func usersRevoke(ctx context.Context, svc *core.Service, args []string) error {
	if len(args) < 1 {
		return errors.New("用法: nekolibrary users revoke <username>")
	}
	n, err := svc.RevokeUserSessions(ctx, args[0])
	if err != nil {
		return err
	}
	fmt.Printf("已注销 %s 的 %d 个会话\n", args[0], n)
	return nil
}

func usersDelete(ctx context.Context, svc *core.Service, args []string) error {
	if len(args) < 1 {
		return errors.New("用法: nekolibrary users delete <username>")
	}
	if err := svc.DeleteUser(ctx, args[0]); err != nil {
		return err
	}
	fmt.Printf("已删除用户 %s\n", args[0])
	return nil
}

func cmdBooks(ctx context.Context, args []string) error {
	if len(args) >= 1 && args[0] == "show" {
		return booksShow(ctx, args[1:])
	}
	if len(args) == 0 || args[0] != "list" {
		return errors.New("用法: nekolibrary books list|show <id>")
	}

	svc, err := openService(ctx)
	if err != nil {
		return err
	}
	defer func() { _ = svc.Close() }()

	books, err := svc.ListBooks(ctx, 200, 0)
	if err != nil {
		return err
	}

	w := tabwriter.NewWriter(os.Stdout, 0, 4, 2, ' ', 0)
	fmt.Fprintln(w, "ID\tTITLE\tAUTHOR\tFILES\tCHAPTERS")
	for _, b := range books {
		detail, err := svc.BookDetail(ctx, b.ID)
		if err != nil {
			return err
		}
		author := b.Author
		if author == "" {
			author = "-"
		}
		fmt.Fprintf(w, "%d\t%s\t%s\t%d\t%d\n", b.ID, b.Title, author, len(detail.Files), len(detail.Chapters))
	}
	return w.Flush()
}

func booksShow(ctx context.Context, args []string) error {
	if len(args) < 1 {
		return errors.New("用法: nekolibrary books show <id>")
	}
	id, err := strconv.ParseInt(args[0], 10, 64)
	if err != nil {
		return fmt.Errorf("书籍 id 必须是数字: %w", err)
	}

	svc, err := openService(ctx)
	if err != nil {
		return err
	}
	defer func() { _ = svc.Close() }()

	detail, err := svc.BookDetail(ctx, id)
	if err != nil {
		return err
	}

	fmt.Printf("书名: %s\n", detail.Book.Title)
	if detail.Book.Author != "" {
		fmt.Printf("作者: %s\n", detail.Book.Author)
	}
	if detail.Book.Language != "" {
		fmt.Printf("语言: %s\n", detail.Book.Language)
	}
	if detail.Book.Identifier != "" {
		fmt.Printf("标识: %s\n", detail.Book.Identifier)
	}

	fmt.Println("文件:")
	for _, f := range detail.Files {
		fmt.Printf("  [%s] %s  %d 字节  封面=%q  页数=%d\n",
			f.Format, f.Path, f.SizeBytes, f.CoverHref, f.PageCount)
	}

	fmt.Println("章节:")
	for _, c := range detail.Chapters {
		fmt.Printf("  %3d  %s  (%d 字)\n", c.Ordinal, c.Title, c.CharCount)
	}
	return nil
}

func cmdLibrary(ctx context.Context, args []string) error {
	if len(args) == 0 || args[0] != "scan" {
		return errors.New("用法: nekolibrary library scan [--root DIR] [--dry-run]")
	}

	flags := flag.NewFlagSet("library scan", flag.ExitOnError)
	root := flags.String("root", config.Load().LibraryRoot, "书库根目录（默认取 LIBRARY_ROOT）")
	dryRun := flags.Bool("dry-run", false, "只统计不写库")
	if err := flags.Parse(args[1:]); err != nil {
		return err
	}

	svc, err := openService(ctx)
	if err != nil {
		return err
	}
	defer func() { _ = svc.Close() }()

	report, err := svc.Scan(ctx, *root, *dryRun)
	if err != nil {
		return err
	}

	fmt.Printf("扫描=%d 新导入=%d 更新=%d 未变=%d 重复跳过=%d 失败=%d\n",
		report.Scanned, report.Imported, report.Updated,
		report.SkippedUnchanged, report.SkippedDuplicate, report.Failed)
	for _, e := range report.Errors {
		fmt.Fprintf(os.Stderr, "  ! %s\n", e.Error())
	}
	return nil
}
