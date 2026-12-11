// Package cli 实现 nekolibrary 的命令分发与交互式 shell。
//
// 一次性命令与交互 shell 共用同一张命令表，参数风格统一为 -flag；
// 所有展示文案都经 i18n 目录，core 只返回错误码。
package cli

import (
	"context"
	"errors"
	"fmt"
	"io"
	"os"
	"path/filepath"
	"strings"
	"unicode"

	"github.com/hyhdsl/nekolibrary/internal/config"
	"github.com/hyhdsl/nekolibrary/internal/core"
	"github.com/hyhdsl/nekolibrary/internal/i18n"
)

// Session 保存一次运行或一个交互会话的状态。
type Session struct {
	ctx    context.Context
	cfg    config.Config
	lang   i18n.Lang
	out    io.Writer
	errOut io.Writer
	svc    *core.Service
}

// NewSession 创建会话，不立即连接数据库。
func NewSession(ctx context.Context, cfg config.Config, lang i18n.Lang, out, errOut io.Writer) *Session {
	return &Session{ctx: ctx, cfg: cfg, lang: lang, out: out, errOut: errOut}
}

// Config 返回当前配置副本。
func (s *Session) Config() config.Config { return s.cfg }

// Lang 返回当前语言。
func (s *Session) Lang() i18n.Lang { return s.lang }

// SetLang 切换语言。
func (s *Session) SetLang(l i18n.Lang) { s.lang = l }

// T 翻译一个文案 key。
func (s *Session) T(key string, args ...any) string { return i18n.T(s.lang, key, args...) }

// Actor 返回本机管理员身份；CLI 是受信任的本地进程。
func (s *Session) Actor() core.Actor {
	return core.Actor{Username: "local", Role: core.RoleAdmin}
}

// Service 懒加载数据库连接。
func (s *Session) Service() (*core.Service, error) {
	if s.svc != nil {
		return s.svc, nil
	}
	svc, err := core.Open(s.ctx, core.OpenOptions{
		Driver:       s.cfg.Driver,
		DSN:          s.cfg.DSN,
		Path:         s.cfg.Path,
		MaxOpenConns: s.cfg.MaxOpenConns,
		LibraryRoot:  s.cfg.LibraryRoot,
		DataDir:      s.cfg.DataDir,
	})
	if err != nil {
		return nil, err
	}
	s.svc = svc
	return svc, nil
}

// Close 关闭可能已建立的连接。
func (s *Session) Close() {
	if s.svc != nil {
		_ = s.svc.Close()
		s.svc = nil
	}
}

// Reconfigure 修改配置并重建连接，用于交互模式下的 use 命令。
func (s *Session) Reconfigure(apply func(*config.Config)) error {
	s.Close()
	apply(&s.cfg)
	_, err := s.Service()
	return err
}

// Run 是 CLI 的唯一入口：无参数进交互 shell，有参数执行一次性命令。
func Run(ctx context.Context, args []string, in io.Reader, out, errOut io.Writer) error {
	cfg := config.Load()

	langFlag, rest := extractLangFlag(args)
	session := NewSession(ctx, cfg, i18n.Detect(langFlag), out, errOut)
	defer session.Close()

	if len(rest) == 0 {
		return runShell(session, in)
	}
	return session.Execute(strings.Join(rest, " "))
}

// extractLangFlag 摘出 --lang，返回其值与剩余参数。
func extractLangFlag(args []string) (string, []string) {
	var (
		lang string
		rest []string
	)
	for i := 0; i < len(args); i++ {
		arg := args[i]
		switch {
		case arg == "--lang" || arg == "-lang":
			if i+1 < len(args) {
				lang = args[i+1]
				i++
			}
		case strings.HasPrefix(arg, "--lang="):
			lang = strings.TrimPrefix(arg, "--lang=")
		case strings.HasPrefix(arg, "-lang="):
			lang = strings.TrimPrefix(arg, "-lang=")
		default:
			rest = append(rest, arg)
		}
	}
	return lang, rest
}

// Execute 解析并执行一行命令。
func (s *Session) Execute(line string) error {
	tokens := SplitArgs(line)
	if len(tokens) == 0 {
		return nil
	}

	for n := 3; n >= 1; n-- {
		if len(tokens) < n {
			continue
		}
		key := strings.Join(tokens[:n], " ")
		if alias, ok := commandAliases[key]; ok {
			key = alias
		}
		if cmd, ok := commandTable[key]; ok {
			return cmd.Run(s, tokens[n:])
		}
	}
	return fmt.Errorf("%s", s.T(i18n.MsgUnknownCmd, tokens[0]))
}

// FormatError 把错误渲染成当前语言的文案。
func (s *Session) FormatError(err error) string {
	if err == nil {
		return ""
	}
	if code, ok := core.CodeOf(err); ok {
		key := i18n.ErrKeyPrefix + string(code)
		if _, exists := i18n.Lookup(s.lang, key); exists {
			return i18n.T(s.lang, key, core.ArgsOf(err)...)
		}
	}
	return err.Error()
}

// SplitArgs 按空白切分，支持单双引号包裹。
func SplitArgs(line string) []string {
	var (
		out   []string
		cur   strings.Builder
		quote rune
	)

	flush := func() {
		if cur.Len() > 0 {
			out = append(out, cur.String())
			cur.Reset()
		}
	}

	for _, r := range line {
		switch {
		case quote != 0:
			if r == quote {
				quote = 0
				continue
			}
			cur.WriteRune(r)
		case r == '"' || r == '\'':
			quote = r
		case unicode.IsSpace(r):
			flush()
		default:
			cur.WriteRune(r)
		}
	}
	flush()
	return out
}

// historyPath 返回交互命令历史的落盘位置。
func historyPath() string {
	if home, err := os.UserHomeDir(); err == nil && home != "" {
		return filepath.Join(home, ".nekolibrary_history")
	}
	return filepath.Join("var", "nekolibrary_history")
}

// AppendHistory 追加一行历史，失败不影响命令执行。
func AppendHistory(line string) {
	line = strings.TrimSpace(line)
	if line == "" {
		return
	}
	path := historyPath()
	if dir := filepath.Dir(path); dir != "" {
		_ = os.MkdirAll(dir, 0o755)
	}
	f, err := os.OpenFile(path, os.O_CREATE|os.O_APPEND|os.O_WRONLY, 0o644)
	if err != nil {
		return
	}
	defer func() { _ = f.Close() }()
	_, _ = f.WriteString(line + "\n")
}

// ReadHistory 读取最近 n 行历史。
func ReadHistory(n int) ([]string, error) {
	if n <= 0 {
		n = 20
	}
	raw, err := os.ReadFile(historyPath())
	if err != nil {
		if errors.Is(err, os.ErrNotExist) {
			return nil, nil
		}
		return nil, err
	}

	lines := strings.Split(strings.TrimRight(string(raw), "\n"), "\n")
	if len(lines) > n {
		lines = lines[len(lines)-n:]
	}
	return lines, nil
}
