package store

import (
	"errors"
	"strings"
)

// Config 描述一个数据库连接的建立方式。
type Config struct {
	// Driver 取 sqlite 或 mysql。
	Driver string
	// Path 为 sqlite 数据库文件路径。
	Path string
	// DSN 为 mysql 连接串；sqlite 下忽略。
	DSN string
	// MaxOpenConns 为 0 表示使用驱动默认值。
	MaxOpenConns int
}

func (c Config) normalized() (Config, error) {
	c.Driver = strings.ToLower(strings.TrimSpace(c.Driver))
	switch c.Driver {
	case "sqlite", "sqlite3":
		c.Driver = "sqlite"
		if strings.TrimSpace(c.Path) == "" {
			return c, errors.New("store: sqlite 需要配置 Path")
		}
	case "mysql":
		if strings.TrimSpace(c.DSN) == "" {
			return c, errors.New("store: mysql 需要配置 DSN")
		}
	default:
		return c, errors.New("store: 不支持的 Driver " + c.Driver + "（可选 sqlite / mysql）")
	}
	return c, nil
}
