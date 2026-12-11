package cli

import (
	"errors"
	"flag"
	"fmt"
	"strconv"
	"strings"
	"text/tabwriter"

	"github.com/hyhdsl/nekolibrary/internal/config"
	"github.com/hyhdsl/nekolibrary/internal/core"
	"github.com/hyhdsl/nekolibrary/internal/version"
)

// Command 是一条可执行命令；Name 用空格分隔层级。
type Command struct {
	Name    string
	Usage   string
	Summary string
	Run     func(*Session, []string) error
}

var commandTable map[string]*Command
var commandList []*Command

func init() {
	commandList = []*Command{
		{Name: "version", Summary: "打印版本", Run: cmdVersion},
		{Name: "help", Usage: "help [组名]", Summary: "显示命令列表", Run: cmdHelp},
		{Name: "migrate", Summary: "执行数据库迁移", Run: cmdMigrate},
		{Name: "db ping", Summary: "检查数据库连通性与 schema 版本", Run: cmdPing},
		{Name: "settings list", Summary: "列出全局设置", Run: cmdSettingsList},
		{Name: "settings get", Usage: "settings get <name>", Summary: "读取设置项", Run: cmdSettingsGet},
		{Name: "settings set", Usage: "settings set <name> <value>", Summary: "写入设置项", Run: cmdSettingsSet},
		{Name: "settings del", Usage: "settings del <name>", Summary: "删除设置项", Run: cmdSettingsDel},
		{Name: "users create", Usage: "users create --username <u> --password <p> [--role admin|user]", Summary: "创建账号", Run: cmdUsersCreate},
		{Name: "users list", Summary: "列出账号", Run: cmdUsersList},
		{Name: "users role", Usage: "users role <username> admin|user", Summary: "修改角色", Run: cmdUsersRole},
		{Name: "users enable", Usage: "users enable <username>", Summary: "启用账号", Run: cmdUsersEnable},
		{Name: "users disable", Usage: "users disable <username>", Summary: "停用账号并注销会话", Run: cmdUsersDisable},
		{Name: "users revoke", Usage: "users revoke <username>", Summary: "注销该用户全部会话", Run: cmdUsersRevoke},
		{Name: "users delete", Usage: "users delete <username>", Summary: "删除账号", Run: cmdUsersDelete},
		{Name: "books list", Summary: "列出已索引的书", Run: cmdBooksList},
		{Name: "books show", Usage: "books show <id>", Summary: "查看书的结构", Run: cmdBooksShow},
		{Name: "library scan", Usage: "library scan [--root DIR] [--dry-run]", Summary: "索引书库", Run: cmdLibraryScan},
		{Name: "ls", Usage: "ls [book-id]", Summary: "简表：不带参数列书，带 id 列章节", Run: cmdListShort},
		{Name: "use root", Usage: "use root <path>", Summary: "切换书库根目录", Run: cmdUseRoot},
		{Name: "use db", Usage: "use db sqlite|mysql [path|dsn]", Summary: "切换数据库后端", Run: cmdUseDB},
		{Name: "history", Usage: "history [n]", Summary: "查看命令历史", Run: cmdHistory},
	}

	commandTable = make(map[string]*Command, len(commandList))
	for _, c := range commandList {
		commandTable[c.Name] = c
	}
}

func cmdVersion(_ *Session, _ []string) error {
	fmt.Println(version.Full())
	return nil
}

func cmdHelp(s *Session, args []string) error {
	group := ""
	if len(args) > 0 {
		group = args[0]
	}

	w := tabwriter.NewWriter(s.out, 0, 4, 2, ' ', 0)
	lastGroup := ""
	for _, c := range commandList {
		if group != "" && !strings.HasPrefix(c.Name, group) {
			continue
		}
		parts := strings.Fields(c.Name)
		current := parts[0]
		current = "通用"
		if len(parts) > 1 {
			current = parts[0]
		}
		if current != lastGroup {
			fmt.Fprintf(w, "\n[%s]\n", current)
			lastGroup = current
		}
		usage := c.Usage
		if usage == "" {
			usage = c.Name
		}
		fmt.Fprintf(w, "  %s\t%s\n", usage, c.Summary)
	}
	return w.Flush()
}

func cmdMigrate(s *Session, _ []string) error {
	svc, err := s.Service()
	if err != nil {
		return err
	}
	applied, v, err := svc.Migrate(s.ctx)
	if err != nil {
		return err
	}
	fmt.Fprintf(s.out, "本次应用=%d 当前版本=%d\n", applied, v)
	return nil
}

func cmdPing(s *Session, _ []string) error {
	svc, err := s.Service()
	if err != nil {
		return err
	}
	if err := svc.Ping(s.ctx); err != nil {
		return err
	}
	v, err := svc.SchemaVersion(s.ctx)
	if err != nil {
		return err
	}
	fmt.Fprintf(s.out, "ok schema版本=%d\n", v)
	return nil
}

func cmdSettingsList(s *Session, _ []string) error {
	svc, err := s.Service()
	if err != nil {
		return err
	}
	items, err := svc.ListSettings(s.ctx)
	if err != nil {
		return err
	}
	w := tabwriter.NewWriter(s.out, 0, 4, 2, ' ', 0)
	for _, item := range items {
		fmt.Fprintf(w, "%s\t%s\t%s\n", item.Name, item.Value, item.UpdatedAt.Format("2006-01-02 15:04:05"))
	}
	return w.Flush()
}

func cmdSettingsGet(s *Session, args []string) error {
	if len(args) < 1 {
		return errors.New("用法: settings get <name>")
	}
	svc, err := s.Service()
	if err != nil {
		return err
	}
	item, err := svc.GetSetting(s.ctx, args[0])
	if errors.Is(err, core.ErrSettingNotFound) {
		return fmt.Errorf("设置项不存在: %s", args[0])
	}
	if err != nil {
		return err
	}
	fmt.Fprintln(s.out, item.Value)
	return nil
}

func cmdSettingsSet(s *Session, args []string) error {
	if len(args) < 2 {
		return errors.New("用法: settings set <name> <value>")
	}
	svc, err := s.Service()
	if err != nil {
		return err
	}
	if err := svc.SetSetting(s.ctx, args[0], strings.Join(args[1:], " ")); err != nil {
		return err
	}
	fmt.Fprintf(s.out, "已写入 %s\n", args[0])
	return nil
}

func cmdSettingsDel(s *Session, args []string) error {
	if len(args) < 1 {
		return errors.New("用法: settings del <name>")
	}
	svc, err := s.Service()
	if err != nil {
		return err
	}
	ok, err := svc.DeleteSetting(s.ctx, args[0])
	if err != nil {
		return err
	}
	if !ok {
		return fmt.Errorf("设置项不存在: %s", args[0])
	}
	fmt.Fprintf(s.out, "已删除 %s\n", args[0])
	return nil
}

func cmdUsersCreate(s *Session, args []string) error {
	flags := flag.NewFlagSet("users create", flag.ContinueOnError)
	flags.SetOutput(s.errOut)
	username := flags.String("username", "", "登录名")
	password := flags.String("password", "", "初始密码")
	role := flags.String("role", string(core.RoleUser), "角色：admin 或 user")
	displayName := flags.String("display-name", "", "昵称")
	email := flags.String("email", "", "邮箱")
	if err := flags.Parse(args); err != nil {
		return err
	}
	if *username == "" || *password == "" {
		return errors.New("用法: users create --username <u> --password <p> [--role admin]")
	}

	parsedRole, err := core.ParseRole(*role)
	if err != nil {
		return err
	}
	svc, err := s.Service()
	if err != nil {
		return err
	}
	user, err := svc.CreateUser(s.ctx, core.NewUser{
		Username: *username, Password: *password,
		DisplayName: *displayName, Email: *email, Role: parsedRole,
	})
	if err != nil {
		return err
	}
	fmt.Fprintf(s.out, "已创建用户 %s（id=%s，角色=%s）\n", user.Username, user.ID.String(), user.Role)
	return nil
}

func cmdUsersList(s *Session, _ []string) error {
	svc, err := s.Service()
	if err != nil {
		return err
	}
	users, err := svc.ListUsers(s.ctx, 200, 0)
	if err != nil {
		return err
	}
	w := tabwriter.NewWriter(s.out, 0, 4, 2, ' ', 0)
	fmt.Fprintln(w, "ID\tUSERNAME\tROLE\tACTIVE\tCREATED")
	for _, u := range users {
		fmt.Fprintf(w, "%s\t%s\t%s\t%t\t%s\n",
			u.ID.String(), u.Username, u.Role, u.IsActive, u.CreatedAt.Format("2006-01-02 15:04"))
	}
	return w.Flush()
}

func cmdUsersRole(s *Session, args []string) error {
	if len(args) < 2 {
		return errors.New("用法: users role <username> admin|user")
	}
	role, err := core.ParseRole(args[1])
	if err != nil {
		return err
	}
	svc, err := s.Service()
	if err != nil {
		return err
	}
	user, err := svc.SetUserRole(s.ctx, args[0], role)
	if err != nil {
		return err
	}
	fmt.Fprintf(s.out, "已把 %s 的角色设为 %s\n", user.Username, user.Role)
	return nil
}

func cmdUsersEnable(s *Session, args []string) error  { return setUserActive(s, args, true) }
func cmdUsersDisable(s *Session, args []string) error { return setUserActive(s, args, false) }

func setUserActive(s *Session, args []string, active bool) error {
	if len(args) < 1 {
		return errors.New("用法: users enable|disable <username>")
	}
	svc, err := s.Service()
	if err != nil {
		return err
	}
	user, err := svc.SetUserActive(s.ctx, args[0], active)
	if err != nil {
		return err
	}
	state := "启用"
	if !active {
		state = "停用"
	}
	fmt.Fprintf(s.out, "已%s用户 %s\n", state, user.Username)
	return nil
}

func cmdUsersRevoke(s *Session, args []string) error {
	if len(args) < 1 {
		return errors.New("用法: users revoke <username>")
	}
	svc, err := s.Service()
	if err != nil {
		return err
	}
	n, err := svc.RevokeUserSessions(s.ctx, args[0])
	if err != nil {
		return err
	}
	fmt.Fprintf(s.out, "已注销 %s 的 %d 个会话\n", args[0], n)
	return nil
}

func cmdUsersDelete(s *Session, args []string) error {
	if len(args) < 1 {
		return errors.New("用法: users delete <username>")
	}
	svc, err := s.Service()
	if err != nil {
		return err
	}
	if err := svc.DeleteUser(s.ctx, args[0]); err != nil {
		return err
	}
	fmt.Fprintf(s.out, "已删除用户 %s\n", args[0])
	return nil
}

func cmdBooksList(s *Session, _ []string) error {
	svc, err := s.Service()
	if err != nil {
		return err
	}
	books, err := svc.ListBooks(s.ctx, 200, 0)
	if err != nil {
		return err
	}
	w := tabwriter.NewWriter(s.out, 0, 4, 2, ' ', 0)
	fmt.Fprintln(w, "ID\tTITLE\tAUTHOR\tFILES\tCHAPTERS")
	for _, b := range books {
		detail, err := svc.BookDetail(s.ctx, b.ID)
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

func cmdBooksShow(s *Session, args []string) error {
	if len(args) < 1 {
		return errors.New("用法: books show <id>")
	}
	id, err := strconv.ParseInt(args[0], 10, 64)
	if err != nil {
		return fmt.Errorf("书籍 id 必须是数字: %w", err)
	}
	svc, err := s.Service()
	if err != nil {
		return err
	}
	detail, err := svc.BookDetail(s.ctx, id)
	if err != nil {
		return err
	}

	out := s.out
	fmt.Fprintf(out, "书名: %s\n", detail.Book.Title)
	if detail.Book.Author != "" {
		fmt.Fprintf(out, "作者: %s\n", detail.Book.Author)
	}
	if detail.Book.Language != "" {
		fmt.Fprintf(out, "语言: %s\n", detail.Book.Language)
	}
	fmt.Fprintln(out, "文件:")
	for _, f := range detail.Files {
		fmt.Fprintf(out, "  [%s] %s  %d 字节  封面=%q  页数=%d\n",
			f.Format, f.Path, f.SizeBytes, f.CoverHref, f.PageCount)
	}
	fmt.Fprintln(out, "章节:")
	for _, c := range detail.Chapters {
		fmt.Fprintf(out, "  %3d  %s  (%d 字)\n", c.Ordinal, c.Title, c.CharCount)
	}
	return nil
}

func cmdLibraryScan(s *Session, args []string) error {
	flags := flag.NewFlagSet("library scan", flag.ContinueOnError)
	flags.SetOutput(s.errOut)
	root := flags.String("root", s.cfg.LibraryRoot, "书库根目录（默认取 LIBRARY_ROOT）")
	dryRun := flags.Bool("dry-run", false, "只统计不写库")
	if err := flags.Parse(args); err != nil {
		return err
	}

	svc, err := s.Service()
	if err != nil {
		return err
	}
	report, err := svc.Scan(s.ctx, *root, *dryRun)
	if err != nil {
		return err
	}
	fmt.Fprintf(s.out, "扫描=%d 新导入=%d 更新=%d 未变=%d 重复跳过=%d 失败=%d\n",
		report.Scanned, report.Imported, report.Updated,
		report.SkippedUnchanged, report.SkippedDuplicate, report.Failed)
	for _, e := range report.Errors {
		fmt.Fprintf(s.errOut, "  ! %s\n", e.Error())
	}
	return nil
}

func cmdListShort(s *Session, args []string) error {
	svc, err := s.Service()
	if err != nil {
		return err
	}

	if len(args) == 0 {
		books, err := svc.ListBooks(s.ctx, 200, 0)
		if err != nil {
			return err
		}
		w := tabwriter.NewWriter(s.out, 0, 4, 2, ' ', 0)
		for _, b := range books {
			fmt.Fprintf(w, "%d\t%s\n", b.ID, b.Title)
		}
		return w.Flush()
	}

	id, err := strconv.ParseInt(args[0], 10, 64)
	if err != nil {
		return fmt.Errorf("书籍 id 必须是数字: %w", err)
	}
	detail, err := svc.BookDetail(s.ctx, id)
	if err != nil {
		return err
	}
	w := tabwriter.NewWriter(s.out, 0, 4, 2, ' ', 0)
	for _, c := range detail.Chapters {
		fmt.Fprintf(w, "%d\t%s\t%d\n", c.Ordinal, c.Title, c.CharCount)
	}
	return w.Flush()
}

func cmdUseRoot(s *Session, args []string) error {
	if len(args) < 1 {
		return errors.New("用法: use root <path>")
	}
	root := args[0]
	if err := s.Reconfigure(func(c *config.Config) { c.LibraryRoot = root }); err != nil {
		return err
	}
	fmt.Fprintf(s.out, "书库根目录 -> %s\n", root)
	return nil
}

func cmdUseDB(s *Session, args []string) error {
	if len(args) < 1 {
		return errors.New("用法: use db sqlite|mysql [path|dsn]")
	}
	driver := strings.ToLower(args[0])
	target := ""

	switch driver {
	case "sqlite":
		if len(args) >= 2 {
			target = args[1]
		}
		if err := s.Reconfigure(func(c *config.Config) {
			c.Driver = "sqlite"
			if target != "" {
				c.Path = target
			}
			c.DSN = ""
		}); err != nil {
			return err
		}
		fmt.Fprintf(s.out, "数据库 -> sqlite（%s）\n", s.cfg.Path)
		return nil

	case "mysql":
		if len(args) >= 2 {
			target = args[1]
		}
		if target == "" {
			return errors.New("用法: use db mysql <dsn>")
		}
		if err := s.Reconfigure(func(c *config.Config) {
			c.Driver = "mysql"
			c.DSN = target
		}); err != nil {
			return err
		}
		fmt.Fprintln(s.out, "数据库 -> mysql")
		return nil

	default:
		return fmt.Errorf("未知数据库类型 %q（可选 sqlite / mysql）", driver)
	}
}

func cmdHistory(s *Session, args []string) error {
	n := 20
	if len(args) > 0 {
		if v, err := strconv.Atoi(args[0]); err == nil {
			n = v
		}
	}
	lines, err := ReadHistory(n)
	if err != nil {
		return err
	}
	for _, line := range lines {
		fmt.Fprintln(s.out, line)
	}
	return nil
}
