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

	"github.com/hyhdsl/nekolibrary/internal/auth"
	"github.com/hyhdsl/nekolibrary/internal/config"
	"github.com/hyhdsl/nekolibrary/internal/core"
	"github.com/hyhdsl/nekolibrary/internal/library"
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
	case "users":
		return cmdUsers(ctx, args[1:])
	case "library":
		return cmdLibrary(ctx, args[1:])
	case "books":
		return cmdBooks(ctx, args[1:])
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
		"  nekolibrary library scan [--root DIR] [--dry-run]",
		"",
		"书库根目录来自 LIBRARY_ROOT 或 --root；只索引不搬运文件。",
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

func cmdUsers(ctx context.Context, args []string) error {
	if len(args) == 0 {
		return errors.New("用法: nekolibrary users create|list|role|enable|disable|revoke|delete")
	}

	s, err := openStore(ctx)
	if err != nil {
		return err
	}
	defer func() { _ = s.Close() }()

	switch args[0] {
	case "create":
		return usersCreate(ctx, s, args[1:])
	case "list":
		return usersList(ctx, s)
	case "role":
		return usersSetRole(ctx, s, args[1:])
	case "enable":
		return usersSetActive(ctx, s, args[1:], true)
	case "disable":
		return usersSetActive(ctx, s, args[1:], false)
	case "revoke":
		return usersRevoke(ctx, s, args[1:])
	case "delete":
		return usersDelete(ctx, s, args[1:])
	default:
		return fmt.Errorf("未知子命令 %q", args[0])
	}
}

func usersCreate(ctx context.Context, s *store.Store, args []string) error {
	flags := flag.NewFlagSet("users create", flag.ExitOnError)
	username := flags.String("username", "", "登录名")
	password := flags.String("password", "", "初始密码")
	role := flags.String("role", string(store.RoleUser), "角色：admin 或 user")
	displayName := flags.String("display-name", "", "昵称")
	email := flags.String("email", "", "邮箱")
	if err := flags.Parse(args); err != nil {
		return err
	}

	if *username == "" || *password == "" {
		return errors.New("用法: nekolibrary users create --username <u> --password <p> [--role admin]")
	}

	hashed, err := auth.HashPassword(*password)
	if err != nil {
		return err
	}

	id, err := s.CreateUser(ctx, store.User{
		Username:     *username,
		DisplayName:  *displayName,
		Email:        *email,
		Role:         store.Role(*role),
		PasswordHash: hashed,
	})
	if err != nil {
		return err
	}

	fmt.Printf("已创建用户 %s（id=%s，角色=%s）\n", *username, id.String(), *role)
	return nil
}

func usersList(ctx context.Context, s *store.Store) error {
	users, err := s.ListUsers(ctx, 200, 0)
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

func usersSetRole(ctx context.Context, s *store.Store, args []string) error {
	if len(args) < 2 {
		return errors.New("用法: nekolibrary users role <username> admin|user")
	}
	role := store.Role(args[1])
	if !role.Valid() {
		return fmt.Errorf("角色只能是 admin 或 user，收到 %q", args[1])
	}

	u, err := s.GetUserByUsername(ctx, args[0])
	if err != nil {
		return err
	}
	if role != store.RoleAdmin {
		if err := lastAdminGuard(ctx, s, u); err != nil {
			return err
		}
	}
	if err := s.SetUserRole(ctx, u.ID, role); err != nil {
		return err
	}
	fmt.Printf("已把 %s 的角色设为 %s\n", u.Username, role)
	return nil
}

func usersSetActive(ctx context.Context, s *store.Store, args []string, active bool) error {
	if len(args) < 1 {
		return errors.New("用法: nekolibrary users enable|disable <username>")
	}

	u, err := s.GetUserByUsername(ctx, args[0])
	if err != nil {
		return err
	}
	if !active {
		if err := lastAdminGuard(ctx, s, u); err != nil {
			return err
		}
	}
	if err := s.SetUserActive(ctx, u.ID, active); err != nil {
		return err
	}

	state := "启用"
	if !active {
		state = "停用"
	}
	fmt.Printf("已%s用户 %s\n", state, u.Username)
	return nil
}

func usersRevoke(ctx context.Context, s *store.Store, args []string) error {
	if len(args) < 1 {
		return errors.New("用法: nekolibrary users revoke <username>")
	}

	u, err := s.GetUserByUsername(ctx, args[0])
	if err != nil {
		return err
	}
	n, err := s.DeleteUserSessions(ctx, u.ID)
	if err != nil {
		return err
	}
	fmt.Printf("已注销 %s 的 %d 个会话\n", u.Username, n)
	return nil
}

func usersDelete(ctx context.Context, s *store.Store, args []string) error {
	if len(args) < 1 {
		return errors.New("用法: nekolibrary users delete <username>")
	}

	u, err := s.GetUserByUsername(ctx, args[0])
	if err != nil {
		return err
	}
	if err := lastAdminGuard(ctx, s, u); err != nil {
		return err
	}

	ok, err := s.DeleteUser(ctx, u.ID)
	if err != nil {
		return err
	}
	if !ok {
		return store.ErrUserNotFound
	}
	fmt.Printf("已删除用户 %s\n", u.Username)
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
	if *root == "" {
		return errors.New("缺少书库根目录：设置 LIBRARY_ROOT 或传 --root")
	}

	s, err := openStore(ctx)
	if err != nil {
		return err
	}
	defer func() { _ = s.Close() }()

	report, err := library.Scan(ctx, s, library.ScanOptions{Root: *root, DryRun: *dryRun})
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

func cmdBooks(ctx context.Context, args []string) error {
	if len(args) >= 1 && args[0] == "show" {
		return booksShow(ctx, args[1:])
	}
	if len(args) == 0 || args[0] != "list" {
		return errors.New("用法: nekolibrary books list|show <id>")
	}

	s, err := openStore(ctx)
	if err != nil {
		return err
	}
	defer func() { _ = s.Close() }()

	books, err := s.ListBooks(ctx, 200, 0)
	if err != nil {
		return err
	}

	w := tabwriter.NewWriter(os.Stdout, 0, 4, 2, ' ', 0)
	fmt.Fprintln(w, "ID\tTITLE\tAUTHOR\tFILES\tCHAPTERS")
	for _, b := range books {
		files, err := s.ListBookFiles(ctx, b.ID)
		if err != nil {
			return err
		}
		chapters, err := s.CountChapters(ctx, b.ID)
		if err != nil {
			return err
		}
		author := b.Author
		if author == "" {
			author = "-"
		}
		fmt.Fprintf(w, "%d\t%s\t%s\t%d\t%d\n", b.ID, b.Title, author, len(files), chapters)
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

	s, err := openStore(ctx)
	if err != nil {
		return err
	}
	defer func() { _ = s.Close() }()

	svc := core.New(s, core.Options{LibraryRoot: config.Load().LibraryRoot})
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

// lastAdminGuard 阻止把最后一个启用的管理员降级、停用或删除。
func lastAdminGuard(ctx context.Context, s *store.Store, u store.User) error {
	if u.Role != store.RoleAdmin || !u.IsActive {
		return nil
	}
	n, err := s.CountAdmins(ctx)
	if err != nil {
		return err
	}
	if n <= 1 {
		return errors.New("不能移除最后一个启用的管理员")
	}
	return nil
}
