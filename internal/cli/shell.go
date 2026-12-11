package cli

import (
	"bufio"
	"fmt"
	"io"
	"strings"

	"github.com/hyhdsl/nekolibrary/internal/i18n"
)

// runShell 是 diskpart 式交互循环：读一行、执行一行，错误不退出。
func runShell(s *Session, in io.Reader) error {
	scanner := bufio.NewScanner(in)
	scanner.Buffer(make([]byte, 0, 64*1024), 1024*1024)

	fmt.Fprintln(s.out, s.T(i18n.MsgBanner))
	fmt.Fprintf(s.out, s.T(i18n.MsgStatusLine)+"\n", s.cfg.Driver, orUnset(s))

	for {
		fmt.Fprint(s.out, s.T(i18n.MsgPrompt))
		if !scanner.Scan() {
			fmt.Fprintln(s.out)
			return nil
		}

		line := strings.TrimSpace(scanner.Text())
		if line == "" {
			continue
		}
		AppendHistory(line)

		switch strings.ToLower(line) {
		case "exit", "quit", "q":
			return nil
		case "clear", "cls":
			fmt.Fprint(s.out, "\x1b[2J\x1b[H")
			continue
		}

		if err := s.Execute(line); err != nil {
			fmt.Fprintln(s.errOut, s.T(i18n.MsgErrorPrefix)+s.FormatError(err))
		}
	}
}

func orUnset(s *Session) string {
	if strings.TrimSpace(s.cfg.LibraryRoot) == "" {
		return s.T(i18n.MsgUnset)
	}
	return s.cfg.LibraryRoot
}
