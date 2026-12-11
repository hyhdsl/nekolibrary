// Package config 从环境变量读取运行配置，并提供轻量默认值。
package config

import (
	"fmt"
	"os"
	"strconv"
)

// Config 是进程启动所需的全部外部配置。
type Config struct {
	// Driver 取 sqlite 或 mysql。
	Driver string
	// Path 仅在 sqlite 下使用。
	Path string
	// DSN 仅在 mysql 下使用；为空时由 DB_* 拼装。
	DSN string
	// LibraryRoot 是用户提供的书库根目录，扫描时以它为基准。
	LibraryRoot string
	// DataDir 存应用数据（封面等派生文件）；默认 var。
	DataDir string
	// MaxOpenConns 为 0 表示交给驱动默认值。
	MaxOpenConns int
}

// Load 读取环境变量；缺失项使用开发默认值。
func Load() Config {
	c := Config{
		Driver: env("DB_DRIVER", "sqlite"),
		Path:   env("DB_PATH", "var/nekolibrary.db"),
		DSN:    os.Getenv("DB_DSN"),

		LibraryRoot: os.Getenv("LIBRARY_ROOT"),
		DataDir:     env("NEKOLIBRARY_DATA_DIR", "var"),
	}
	if n, err := strconv.Atoi(os.Getenv("DB_MAX_OPEN_CONNS")); err == nil {
		c.MaxOpenConns = n
	}
	if c.Driver == "mysql" && c.DSN == "" {
		c.DSN = fmt.Sprintf(
			"%s:%s@tcp(%s:%s)/%s?parseTime=true&charset=utf8mb4&loc=Local&multiStatements=true",
			env("DB_USER", "nekolibrary"),
			os.Getenv("DB_PASSWORD"),
			env("DB_HOST", "mysql"),
			env("DB_PORT", "3306"),
			env("DB_NAME", "nekolibrary"),
		)
	}
	return c
}

func env(key, fallback string) string {
	if v := os.Getenv(key); v != "" {
		return v
	}
	return fallback
}
