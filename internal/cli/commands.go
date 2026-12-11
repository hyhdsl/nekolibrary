package cli

import (
	"context"
	"errors"
	"flag"
	"fmt"
	"io"
	"path/filepath"
	"sort"
	"strconv"
	"strings"
	"text/tabwriter"
	"time"

	"github.com/hyhdsl/nekolibrary/internal/config"
	"github.com/hyhdsl/nekolibrary/internal/core"
	"github.com/hyhdsl/nekolibrary/internal/i18n"
	"github.com/hyhdsl/nekolibrary/internal/version"
)

// Command 是一条可执行命令；Name 用空格分隔层级。
type Command struct {
	Name  string
	Usage string
	Run   func(*Session, []string) error
}

var commandTable map[string]*Command
var commandList []*Command

// commandAliases 是快捷别名；只在执行时解析，help 仍显示规范命令名。
var commandAliases = map[string]string{
	"scan": "library scan",
	"ping": "db ping",
	"ls":   "ls",
}

// ErrorText 按命令行里的 --lang（或环境变量）渲染错误文案，供 main 打印。
func ErrorText(args []string, err error) string {
	langFlag, _ := extractLangFlag(args)
	session := NewSession(context.Background(), config.Load(), i18n.Detect(langFlag), io.Discard, io.Discard)
	defer session.Close()
	return session.T(i18n.MsgErrorPrefix) + session.FormatError(err)
}

func init() {
	commandList = []*Command{
		{Name: "version", Run: cmdVersion},
		{Name: "help", Usage: "help [group]", Run: cmdHelp},
		{Name: "lang", Usage: "lang zh-CN|en", Run: cmdLang},
		{Name: "migrate", Run: cmdMigrate},
		{Name: "db ping", Run: cmdPing},
		{Name: "settings list", Run: cmdSettingsList},
		{Name: "settings get", Usage: "settings get <name>", Run: cmdSettingsGet},
		{Name: "settings set", Usage: "settings set <name> <value>", Run: cmdSettingsSet},
		{Name: "settings del", Usage: "settings del <name>", Run: cmdSettingsDel},
		{Name: "users create", Usage: "users create --username <u> --password <p> [--role admin|user]", Run: cmdUsersCreate},
		{Name: "users list", Run: cmdUsersList},
		{Name: "users role", Usage: "users role <username> admin|user", Run: cmdUsersRole},
		{Name: "users enable", Usage: "users enable <username>", Run: cmdUsersEnable},
		{Name: "users disable", Usage: "users disable <username>", Run: cmdUsersDisable},
		{Name: "users revoke", Usage: "users revoke <username>", Run: cmdUsersRevoke},
		{Name: "users delete", Usage: "users delete <username>", Run: cmdUsersDelete},
		{Name: "books list", Run: cmdBooksList},
		{Name: "books show", Usage: "books show <id>", Run: cmdBooksShow},
		{Name: "books edit", Usage: "books edit <id> [--title T] [--author A] [--language L] [--identifier I] [--description D]", Run: cmdBooksEdit},
		{Name: "books delete", Usage: "books delete <id> --yes", Run: cmdBooksDelete},
		{Name: "books reset", Usage: "books reset <id> [field]", Run: cmdBooksReset},
		{Name: "covers set", Usage: "covers set <id> <file>", Run: cmdCoversSet},
		{Name: "covers clear", Usage: "covers clear <id>", Run: cmdCoversClear},
		{Name: "covers extract", Usage: "covers extract <id>", Run: cmdCoversExtract},
		{Name: "covers path", Usage: "covers path <id>", Run: cmdCoversPath},
		{Name: "library scan", Usage: "library scan [--root DIR] [--dry-run]", Run: cmdLibraryScan},
		{Name: "library prune", Usage: "library prune [--root DIR]", Run: cmdLibraryPrune},
		{Name: "users passwd", Usage: "users passwd <username> --password <p>", Run: cmdUsersPasswd},
		{Name: "db info", Run: cmdDBInfo},
		{Name: "backup", Usage: "backup [--out FILE]", Run: cmdBackup},
		{Name: "ls", Usage: "ls [book-id]", Run: cmdListShort},
		{Name: "use root", Usage: "use root <path>", Run: cmdUseRoot},
		{Name: "use db", Usage: "use db sqlite|mysql [path|dsn]", Run: cmdUseDB},
		{Name: "history", Usage: "history [n]", Run: cmdHistory},
	}

	commandTable = make(map[string]*Command, len(commandList))
	for _, c := range commandList {
		commandTable[c.Name] = c
	}
}

// summaryKey 由命令名推出文案 key，例如 books list -> cli.cmd.books.list。
func (c *Command) summaryKey() string { return "cli.cmd." + strings.ReplaceAll(c.Name, " ", ".") }

func (c *Command) groupKey() string {
	switch strings.Fields(c.Name)[0] {
	case "migrate", "db":
		return i18n.MsgHelpGroupOps
	case "settings":
		return i18n.MsgHelpGroupSetting
	case "users":
		return i18n.MsgHelpGroupUser
	case "books":
		return i18n.MsgHelpGroupBooks
	case "library":
		return i18n.MsgHelpGroupLib
	case "use":
		return i18n.MsgHelpGroupUse
	default:
		return i18n.MsgHelpGroupGeneral
	}
}

func usageError(s *Session, usage string) error {
	return errors.New(s.T(i18n.MsgUsage, usage))
}

func cmdVersion(s *Session, _ []string) error {
	fmt.Fprintln(s.out, version.Full())
	return nil
}

func cmdLang(s *Session, args []string) error {
	if len(args) < 1 {
		return usageError(s, "lang zh-CN|en")
	}
	lang, ok := i18n.Parse(args[0])
	if !ok {
		return errors.New(s.T("err.invalid_lang", args[0]))
	}
	s.SetLang(lang)
	fmt.Fprintf(s.out, s.T(i18n.MsgLangSwitched)+"\n", s.Lang())
	return nil
}

func cmdHelp(s *Session, args []string) error {
	filter := ""
	if len(args) > 0 {
		filter = args[0]
	}

	w := tabwriter.NewWriter(s.out, 0, 4, 2, ' ', 0)
	lastGroup := ""
	for _, c := range commandList {
		if filter != "" && !strings.HasPrefix(c.Name, filter) {
			continue
		}
		group := s.T(c.groupKey())
		if group != lastGroup {
			fmt.Fprintf(w, "\n[%s]\n", group)
			lastGroup = group
		}
		usage := c.Usage
		if usage == "" {
			usage = c.Name
		}
		fmt.Fprintf(w, "  %s\t%s\n", usage, s.T(c.summaryKey()))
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
	fmt.Fprintf(s.out, s.T(i18n.MsgMigrateDone)+"\n", applied, v)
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
	fmt.Fprintf(s.out, s.T(i18n.MsgPingOK)+"\n", v)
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
		return usageError(s, "settings get <name>")
	}
	svc, err := s.Service()
	if err != nil {
		return err
	}
	item, err := svc.GetSetting(s.ctx, args[0])
	if errors.Is(err, core.ErrSettingNotFound) {
		return errors.New(s.T("err.setting_not_found", args[0]))
	}
	if err != nil {
		return err
	}
	fmt.Fprintln(s.out, item.Value)
	return nil
}

func cmdSettingsSet(s *Session, args []string) error {
	if len(args) < 2 {
		return usageError(s, "settings set <name> <value>")
	}
	svc, err := s.Service()
	if err != nil {
		return err
	}
	if err := svc.SetSetting(s.ctx, args[0], strings.Join(args[1:], " ")); err != nil {
		return err
	}
	fmt.Fprintf(s.out, s.T(i18n.MsgSettingsWritten)+"\n", args[0])
	return nil
}

func cmdSettingsDel(s *Session, args []string) error {
	if len(args) < 1 {
		return usageError(s, "settings del <name>")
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
		return errors.New(s.T("err.setting_not_found", args[0]))
	}
	fmt.Fprintf(s.out, s.T(i18n.MsgSettingsDeleted)+"\n", args[0])
	return nil
}

func cmdUsersCreate(s *Session, args []string) error {
	flags := flag.NewFlagSet("users create", flag.ContinueOnError)
	flags.SetOutput(s.errOut)
	username := flags.String("username", "", "login name")
	password := flags.String("password", "", "initial password")
	role := flags.String("role", string(core.RoleUser), "admin or user")
	displayName := flags.String("display-name", "", "display name")
	email := flags.String("email", "", "email")
	if err := flags.Parse(args); err != nil {
		return err
	}
	if *username == "" || *password == "" {
		return usageError(s, "users create --username <u> --password <p> [--role admin]")
	}

	parsedRole, err := core.ParseRole(*role)
	if err != nil {
		return errors.New(s.T("err.invalid_role", *role))
	}
	svc, err := s.Service()
	if err != nil {
		return err
	}
	user, err := svc.CreateUser(s.ctx, s.Actor(), core.NewUser{
		Username: *username, Password: *password,
		DisplayName: *displayName, Email: *email, Role: parsedRole,
	})
	if err != nil {
		return err
	}
	fmt.Fprintf(s.out, s.T(i18n.MsgUserCreated)+"\n", user.Username, user.ID.String(), user.Role)
	return nil
}

func cmdUsersList(s *Session, _ []string) error {
	svc, err := s.Service()
	if err != nil {
		return err
	}
	users, err := svc.ListUsers(s.ctx, s.Actor(), 200, 0)
	if err != nil {
		return err
	}
	w := tabwriter.NewWriter(s.out, 0, 4, 2, ' ', 0)
	fmt.Fprintln(w, s.T(i18n.MsgUsersHeader))
	for _, u := range users {
		fmt.Fprintf(w, s.T(i18n.MsgUsersRow)+"\n",
			u.ID.String(), u.Username, u.Role, u.IsActive, u.CreatedAt.Format("2006-01-02 15:04"))
	}
	return w.Flush()
}

func cmdUsersRole(s *Session, args []string) error {
	if len(args) < 2 {
		return usageError(s, "users role <username> admin|user")
	}
	role, err := core.ParseRole(args[1])
	if err != nil {
		return errors.New(s.T("err.invalid_role", args[1]))
	}
	svc, err := s.Service()
	if err != nil {
		return err
	}
	user, err := svc.SetUserRole(s.ctx, s.Actor(), args[0], role)
	if err != nil {
		return err
	}
	fmt.Fprintf(s.out, s.T(i18n.MsgUserRoleChanged)+"\n", user.Username, user.Role)
	return nil
}

func cmdUsersEnable(s *Session, args []string) error  { return setUserActive(s, args, true) }
func cmdUsersDisable(s *Session, args []string) error { return setUserActive(s, args, false) }

func setUserActive(s *Session, args []string, active bool) error {
	if len(args) < 1 {
		return usageError(s, "users enable|disable <username>")
	}
	svc, err := s.Service()
	if err != nil {
		return err
	}
	user, err := svc.SetUserActive(s.ctx, s.Actor(), args[0], active)
	if err != nil {
		return err
	}
	key := i18n.MsgUserDisabled
	if active {
		key = i18n.MsgUserEnabled
	}
	fmt.Fprintf(s.out, s.T(key)+"\n", user.Username)
	return nil
}

func cmdUsersRevoke(s *Session, args []string) error {
	if len(args) < 1 {
		return usageError(s, "users revoke <username>")
	}
	svc, err := s.Service()
	if err != nil {
		return err
	}
	n, err := svc.RevokeUserSessions(s.ctx, s.Actor(), args[0])
	if err != nil {
		return err
	}
	fmt.Fprintf(s.out, s.T(i18n.MsgUserRevoked)+"\n", n, args[0])
	return nil
}

func cmdUsersDelete(s *Session, args []string) error {
	if len(args) < 1 {
		return usageError(s, "users delete <username>")
	}
	svc, err := s.Service()
	if err != nil {
		return err
	}
	if err := svc.DeleteUser(s.ctx, s.Actor(), args[0]); err != nil {
		return err
	}
	fmt.Fprintf(s.out, s.T(i18n.MsgUserDeleted)+"\n", args[0])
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
	fmt.Fprintln(w, s.T(i18n.MsgBooksHeader))
	for _, b := range books {
		detail, err := svc.BookDetail(s.ctx, b.ID)
		if err != nil {
			return err
		}
		author := b.Author
		if author == "" {
			author = "-"
		}
		fmt.Fprintf(w, s.T(i18n.MsgBooksRow), b.ID, b.Title, author, len(detail.Files), len(detail.Chapters))
	}
	return w.Flush()
}

func cmdBooksShow(s *Session, args []string) error {
	if len(args) < 1 {
		return usageError(s, "books show <id>")
	}
	id, err := strconv.ParseInt(args[0], 10, 64)
	if err != nil {
		return errors.New(s.T("err.invalid_book_id", args[0]))
	}
	svc, err := s.Service()
	if err != nil {
		return err
	}
	detail, err := svc.BookDetail(s.ctx, id)
	if err != nil {
		return err
	}

	fmt.Fprintf(s.out, s.T(i18n.MsgBookTitle)+"\n", detail.Book.Title)
	if detail.Book.Author != "" {
		fmt.Fprintf(s.out, s.T(i18n.MsgBookAuthor)+"\n", detail.Book.Author)
	}
	if detail.Book.Language != "" {
		fmt.Fprintf(s.out, s.T(i18n.MsgBookLang)+"\n", detail.Book.Language)
	}
	fmt.Fprintln(s.out, s.T(i18n.MsgBookFiles))
	for _, f := range detail.Files {
		fmt.Fprintf(s.out, s.T(i18n.MsgBookFileRow)+"\n",
			f.Format, f.Path, f.SizeBytes, f.CoverHref, f.PageCount)
	}
	fmt.Fprintln(s.out, s.T(i18n.MsgBookChaps))
	for _, c := range detail.Chapters {
		fmt.Fprintf(s.out, s.T(i18n.MsgBookChapRow)+"\n", c.Ordinal, c.Title, c.CharCount)
	}
	return nil
}

func cmdLibraryScan(s *Session, args []string) error {
	flags := flag.NewFlagSet("library scan", flag.ContinueOnError)
	flags.SetOutput(s.errOut)
	root := flags.String("root", s.cfg.LibraryRoot, "library root")
	dryRun := flags.Bool("dry-run", false, "count only")
	if err := flags.Parse(args); err != nil {
		return err
	}

	svc, err := s.Service()
	if err != nil {
		return err
	}
	report, err := svc.Scan(s.ctx, s.Actor(), *root, *dryRun)
	if err != nil {
		return err
	}
	fmt.Fprintf(s.out, s.T(i18n.MsgScanResult)+"\n",
		report.Scanned, report.Imported, report.Updated,
		report.SkippedUnchanged, report.SkippedDuplicate, report.Failed)
	for _, e := range report.Errors {
		fmt.Fprintf(s.errOut, s.T(i18n.MsgScanItem)+"\n", e.Error())
	}
	return nil
}

func cmdBooksEdit(s *Session, args []string) error {
	if len(args) < 1 {
		return usageError(s, "books edit <id> [--title T] [--author A] [--language L] [--identifier I] [--description D]")
	}
	id, err := strconv.ParseInt(args[0], 10, 64)
	if err != nil {
		return errors.New(s.T("err.invalid_book_id", args[0]))
	}

	svc, err := s.Service()
	if err != nil {
		return err
	}
	detail, err := svc.BookDetail(s.ctx, id)
	if err != nil {
		return err
	}
	book := detail.Book

	flags := flag.NewFlagSet("books edit", flag.ContinueOnError)
	flags.SetOutput(s.errOut)
	title := flags.String("title", book.Title, "title")
	author := flags.String("author", book.Author, "author")
	language := flags.String("language", book.Language, "language")
	identifier := flags.String("identifier", book.Identifier, "identifier")
	description := flags.String("description", book.Description, "description")
	if err := flags.Parse(args[1:]); err != nil {
		return err
	}

	values := map[string]*string{
		"title": title, "author": author, "language": language,
		"identifier": identifier, "description": description,
	}

	var toSet []string
	flags.Visit(func(f *flag.Flag) {
		if _, ok := values[f.Name]; ok {
			toSet = append(toSet, f.Name)
		}
	})
	if len(toSet) == 0 {
		return usageError(s, "books edit <id> [--title T] [--author A] [--language L] [--identifier I] [--description D]")
	}

	for _, name := range toSet {
		if _, err := svc.SetBookOverride(s.ctx, s.Actor(), id, name, *values[name]); err != nil {
			return err
		}
	}
	fmt.Fprintf(s.out, s.T(i18n.MsgBookUpdated)+"\n", id)
	return nil
}

func cmdBooksDelete(s *Session, args []string) error {
	if len(args) < 1 {
		return usageError(s, "books delete <id> --yes")
	}
	id, err := strconv.ParseInt(args[0], 10, 64)
	if err != nil {
		return errors.New(s.T("err.invalid_book_id", args[0]))
	}

	flags := flag.NewFlagSet("books delete", flag.ContinueOnError)
	flags.SetOutput(s.errOut)
	yes := flags.Bool("yes", false, "confirm deletion")
	if err := flags.Parse(args[1:]); err != nil {
		return err
	}
	if !*yes {
		return errors.New(s.T(i18n.MsgBookDeleteConfirm, id))
	}

	svc, err := s.Service()
	if err != nil {
		return err
	}
	if err := svc.DeleteBook(s.ctx, s.Actor(), id); err != nil {
		return err
	}
	fmt.Fprintf(s.out, s.T(i18n.MsgBookDeleted)+"\n", id)
	return nil
}

func cmdLibraryPrune(s *Session, args []string) error {
	flags := flag.NewFlagSet("library prune", flag.ContinueOnError)
	flags.SetOutput(s.errOut)
	root := flags.String("root", s.cfg.LibraryRoot, "library root")
	if err := flags.Parse(args); err != nil {
		return err
	}

	svc, err := s.Service()
	if err != nil {
		return err
	}
	report, err := svc.PruneLibrary(s.ctx, s.Actor(), *root)
	if err != nil {
		return err
	}
	fmt.Fprintf(s.out, s.T(i18n.MsgPruneDone)+"\n",
		report.Checked, report.Missing, report.RemovedFiles, report.RemovedBooks)
	return nil
}

func cmdUsersPasswd(s *Session, args []string) error {
	if len(args) < 1 {
		return usageError(s, "users passwd <username> --password <p>")
	}

	flags := flag.NewFlagSet("users passwd", flag.ContinueOnError)
	flags.SetOutput(s.errOut)
	password := flags.String("password", "", "new password")
	if err := flags.Parse(args[1:]); err != nil {
		return err
	}
	if *password == "" {
		return usageError(s, "users passwd <username> --password <p>")
	}

	svc, err := s.Service()
	if err != nil {
		return err
	}
	if err := svc.ResetUserPassword(s.ctx, s.Actor(), args[0], *password); err != nil {
		return err
	}
	fmt.Fprintf(s.out, s.T(i18n.MsgUserPasswordReset)+"\n", args[0])
	return nil
}

func cmdDBInfo(s *Session, _ []string) error {
	svc, err := s.Service()
	if err != nil {
		return err
	}
	info, err := svc.Info(s.ctx, s.Actor())
	if err != nil {
		return err
	}

	fmt.Fprintf(s.out, s.T(i18n.MsgDBInfoHead)+"\n", info.Dialect, info.SchemaVersion)

	names := make([]string, 0, len(info.Counts))
	for name := range info.Counts {
		names = append(names, name)
	}
	sort.Strings(names)

	w := tabwriter.NewWriter(s.out, 0, 4, 2, ' ', 0)
	for _, name := range names {
		fmt.Fprintf(w, s.T(i18n.MsgDBInfoLine)+"\n", name, info.Counts[name])
	}
	if err := w.Flush(); err != nil {
		return err
	}
	if info.DataFile != "" {
		fmt.Fprintf(s.out, s.T(i18n.MsgDBInfoFile)+"\n", info.DataFile, info.DataFileBytes)
	}
	return nil
}

func cmdBackup(s *Session, args []string) error {
	flags := flag.NewFlagSet("backup", flag.ContinueOnError)
	flags.SetOutput(s.errOut)
	out := flags.String("out", "", "destination file")
	if err := flags.Parse(args); err != nil {
		return err
	}

	dest := *out
	if dest == "" {
		dest = filepath.Join("var", "backup-"+time.Now().Format("20060102-150405")+".db")
	}

	svc, err := s.Service()
	if err != nil {
		return err
	}
	if err := svc.Backup(s.ctx, s.Actor(), dest); err != nil {
		return err
	}
	fmt.Fprintf(s.out, s.T(i18n.MsgBackupDone)+"\n", dest)
	return nil
}

func cmdBooksReset(s *Session, args []string) error {
	if len(args) < 1 {
		return usageError(s, "books reset <id> [field]")
	}
	id, err := strconv.ParseInt(args[0], 10, 64)
	if err != nil {
		return errors.New(s.T("err.invalid_book_id", args[0]))
	}

	fields := []string{"title", "author", "language", "identifier", "description"}
	if len(args) > 1 {
		fields = args[1:2]
	}

	svc, err := s.Service()
	if err != nil {
		return err
	}
	for _, field := range fields {
		if _, err := svc.ClearBookOverride(s.ctx, s.Actor(), id, field); err != nil {
			return err
		}
	}
	fmt.Fprintf(s.out, s.T(i18n.MsgBookReset)+"\n", id)
	return nil
}

func cmdCoversSet(s *Session, args []string) error {
	if len(args) < 2 {
		return usageError(s, "covers set <id> <file>")
	}
	id, err := strconv.ParseInt(args[0], 10, 64)
	if err != nil {
		return errors.New(s.T("err.invalid_book_id", args[0]))
	}

	svc, err := s.Service()
	if err != nil {
		return err
	}
	path, err := svc.SetBookCover(s.ctx, s.Actor(), id, args[1])
	if err != nil {
		return err
	}
	fmt.Fprintf(s.out, s.T(i18n.MsgCoverSet)+"\n", path)
	return nil
}

func cmdCoversClear(s *Session, args []string) error {
	if len(args) < 1 {
		return usageError(s, "covers clear <id>")
	}
	id, err := strconv.ParseInt(args[0], 10, 64)
	if err != nil {
		return errors.New(s.T("err.invalid_book_id", args[0]))
	}

	svc, err := s.Service()
	if err != nil {
		return err
	}
	if err := svc.ClearBookCover(s.ctx, s.Actor(), id); err != nil {
		return err
	}
	fmt.Fprintf(s.out, s.T(i18n.MsgCoverCleared)+"\n", id)
	return nil
}

func cmdCoversExtract(s *Session, args []string) error {
	if len(args) < 1 {
		return usageError(s, "covers extract <id>")
	}
	id, err := strconv.ParseInt(args[0], 10, 64)
	if err != nil {
		return errors.New(s.T("err.invalid_book_id", args[0]))
	}

	svc, err := s.Service()
	if err != nil {
		return err
	}
	path, err := svc.ExtractBookCover(s.ctx, s.Actor(), id)
	if err != nil {
		return err
	}
	fmt.Fprintf(s.out, s.T(i18n.MsgCoverExtracted)+"\n", path)
	return nil
}

func cmdCoversPath(s *Session, args []string) error {
	if len(args) < 1 {
		return usageError(s, "covers path <id>")
	}
	id, err := strconv.ParseInt(args[0], 10, 64)
	if err != nil {
		return errors.New(s.T("err.invalid_book_id", args[0]))
	}

	svc, err := s.Service()
	if err != nil {
		return err
	}
	path, mime, ok := svc.CoverFile(s.ctx, id)
	if !ok {
		return errors.New(s.T(i18n.MsgCoverNone, id))
	}
	fmt.Fprintf(s.out, s.T(i18n.MsgCoverPath)+"\n", path, mime)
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
		return errors.New(s.T("err.invalid_book_id", args[0]))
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
		return usageError(s, "use root <path>")
	}
	root := args[0]
	if err := s.Reconfigure(func(c *config.Config) { c.LibraryRoot = root }); err != nil {
		return err
	}
	fmt.Fprintf(s.out, s.T(i18n.MsgUseRoot)+"\n", root)
	return nil
}

func cmdUseDB(s *Session, args []string) error {
	if len(args) < 1 {
		return usageError(s, "use db sqlite|mysql [path|dsn]")
	}
	driver := strings.ToLower(args[0])
	target := ""
	if len(args) >= 2 {
		target = args[1]
	}

	switch driver {
	case "sqlite":
		if err := s.Reconfigure(func(c *config.Config) {
			c.Driver = "sqlite"
			if target != "" {
				c.Path = target
			}
			c.DSN = ""
		}); err != nil {
			return err
		}
		fmt.Fprintf(s.out, s.T(i18n.MsgUseSQL)+"\n", s.cfg.Path)
		return nil

	case "mysql":
		if target == "" {
			return usageError(s, "use db mysql <dsn>")
		}
		if err := s.Reconfigure(func(c *config.Config) {
			c.Driver = "mysql"
			c.DSN = target
		}); err != nil {
			return err
		}
		fmt.Fprintln(s.out, s.T(i18n.MsgUseMySQ))
		return nil

	default:
		return errors.New(s.T("err.invalid_db_driver", args[0]))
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
