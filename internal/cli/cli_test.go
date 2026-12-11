package cli

import (
	"bytes"
	"context"
	"os"
	"path/filepath"
	"strings"
	"testing"

	"github.com/hyhdsl/nekolibrary/internal/config"
	"github.com/hyhdsl/nekolibrary/internal/core"
	"github.com/hyhdsl/nekolibrary/internal/i18n"
)

func newTestSession(t *testing.T) (*Session, *bytes.Buffer) {
	t.Helper()

	var out bytes.Buffer
	cfg := config.Config{
		Driver: "sqlite",
		Path:   filepath.Join(t.TempDir(), "cli.db"),
	}
	session := NewSession(context.Background(), cfg, i18n.ZH, &out, &out)
	t.Cleanup(session.Close)
	return session, &out
}

func TestSplitArgs(t *testing.T) {
	cases := []struct {
		in   string
		want []string
	}{
		{"books list", []string{"books", "list"}},
		{"settings set site.name 猫町 图书馆", []string{"settings", "set", "site.name", "猫町", "图书馆"}},
		{`settings set site.name "猫町 图书馆"`, []string{"settings", "set", "site.name", "猫町 图书馆"}},
		{"  ", nil},
		{`users create --username 'a b' --password "p w"`, []string{"users", "create", "--username", "a b", "--password", "p w"}},
	}
	for _, c := range cases {
		got := SplitArgs(c.in)
		if strings.Join(got, "|") != strings.Join(c.want, "|") {
			t.Fatalf("SplitArgs(%q) = %#v，期望 %#v", c.in, got, c.want)
		}
	}
}

func TestExecuteSettings(t *testing.T) {
	session, out := newTestSession(t)

	if err := session.Execute("migrate"); err != nil {
		t.Fatalf("migrate: %v", err)
	}
	if err := session.Execute("settings set site.name 猫町图书馆"); err != nil {
		t.Fatalf("settings set: %v", err)
	}
	out.Reset()
	if err := session.Execute("settings get site.name"); err != nil {
		t.Fatalf("settings get: %v", err)
	}
	if !strings.Contains(out.String(), "猫町图书馆") {
		t.Fatalf("输出 = %q", out.String())
	}
}

func TestExecuteUnknownCommand(t *testing.T) {
	session, _ := newTestSession(t)
	err := session.Execute("nosuchcmd foo")
	if err == nil || !strings.Contains(err.Error(), "未知命令") {
		t.Fatalf("错误 = %v，期望未知命令", err)
	}
}

func TestExecuteLibraryScanAndList(t *testing.T) {
	session, out := newTestSession(t)

	root := t.TempDir()
	if err := os.WriteFile(filepath.Join(root, "山.txt"),
		[]byte("第一章 山\n正文。\n第二章 海\n正文。\n"), 0o644); err != nil {
		t.Fatalf("写 txt: %v", err)
	}

	if err := session.Execute("migrate"); err != nil {
		t.Fatalf("migrate: %v", err)
	}
	if err := session.Execute("library scan --root " + root); err != nil {
		t.Fatalf("library scan: %v", err)
	}
	out.Reset()
	if err := session.Execute("ls"); err != nil {
		t.Fatalf("ls: %v", err)
	}
	if !strings.Contains(out.String(), "山") {
		t.Fatalf("ls 输出 = %q", out.String())
	}

	out.Reset()
	if err := session.Execute("ls 1"); err != nil {
		t.Fatalf("ls 1: %v", err)
	}
	if !strings.Contains(out.String(), "第一章") {
		t.Fatalf("ls 1 输出 = %q", out.String())
	}
}

func TestUseRoot(t *testing.T) {
	session, _ := newTestSession(t)
	target := filepath.Join(t.TempDir(), "books")

	if err := session.Execute("use root " + target); err != nil {
		t.Fatalf("use root: %v", err)
	}
	if session.Config().LibraryRoot != target {
		t.Fatalf("LibraryRoot = %q，期望 %q", session.Config().LibraryRoot, target)
	}
}

func TestShellReadsUntilExit(t *testing.T) {
	session, out := newTestSession(t)

	in := strings.NewReader("settings set a b\nexit\n")
	if err := runShell(session, in); err != nil {
		t.Fatalf("runShell: %v", err)
	}
	if !strings.Contains(out.String(), "nekolibrary>") {
		t.Fatalf("提示符未出现: %q", out.String())
	}
}
func TestEnglishOutput(t *testing.T) {
	var out bytes.Buffer
	cfg := config.Config{Driver: "sqlite", Path: filepath.Join(t.TempDir(), "en.db")}
	session := NewSession(context.Background(), cfg, i18n.EN, &out, &out)
	t.Cleanup(session.Close)

	if err := session.Execute("migrate"); err != nil {
		t.Fatalf("migrate: %v", err)
	}
	out.Reset()
	if err := session.Execute("settings set site.name Library"); err != nil {
		t.Fatalf("settings set: %v", err)
	}
	if !strings.Contains(out.String(), "wrote") {
		t.Fatalf("英文写入文案 = %q", out.String())
	}

	out.Reset()
	if err := runShell(session, strings.NewReader("exit\n")); err != nil {
		t.Fatalf("runShell: %v", err)
	}
	if !strings.Contains(out.String(), "interactive mode") {
		t.Fatalf("英文 banner = %q", out.String())
	}
}

func TestFormatErrorUsesLanguage(t *testing.T) {
	session, _ := newTestSession(t)

	session.SetLang(i18n.EN)
	if got := session.FormatError(core.ErrBadCredentials); !strings.Contains(got, "invalid username") {
		t.Fatalf("英文错误 = %q", got)
	}
	session.SetLang(i18n.ZH)
	if got := session.FormatError(core.ErrBadCredentials); !strings.Contains(got, "用户名") {
		t.Fatalf("中文错误 = %q", got)
	}
}

func TestLangCommand(t *testing.T) {
	session, out := newTestSession(t)
	if err := session.Execute("lang en"); err != nil {
		t.Fatalf("lang en: %v", err)
	}
	if session.Lang() != i18n.EN {
		t.Fatalf("语言 = %q，期望 en", session.Lang())
	}
	out.Reset()
	if err := session.Execute("lang zh-CN"); err != nil {
		t.Fatalf("lang zh-CN: %v", err)
	}
	if session.Lang() != i18n.ZH {
		t.Fatalf("语言 = %q，期望 zh-CN", session.Lang())
	}
}
