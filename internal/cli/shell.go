package cli

import (
	"bufio"
	"fmt"
	"io"
	"strings"
)

// runShell 是 diskpart 式交互循环：读一行、执行一行，错误不退出。
func runShell(s *Session, in io.Reader) error {
	scanner := bufio.NewScanner(in)
	scanner.Buffer(make([]byte, 0, 64*1024), 1024*1024)

	fmt.Fprintln(s.out, "nekolibrary 交互模式：help 查看命令，exit 退出。")
	fmt.Fprintf(s.out, "数据库=%s 书库=%s\n", s.cfg.Driver, orUnset(s.cfg.LibraryRoot))

	for {
		fmt.Fprint(s.out, "nekolibrary> ")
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
			fmt.Fprintln(s.errOut, "错误:", err)
		}
	}
}

func orUnset(v string) string {
	if strings.TrimSpace(v) == "" {
		return "(未设置)"
	}
	return v
}
