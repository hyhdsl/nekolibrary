package store

// Dialect 收敛 SQLite 与 MySQL 之间的必要差异。
//
// 设计原则：只抽象真正不同、且无法写成统一 SQL 的部分；业务查询保持一份。
type Dialect interface {
	// Name 返回方言名，与 Config.Driver 一致，也用于选择迁移目录。
	Name() string
	// DriverName 返回 database/sql 的驱动名。
	DriverName() string
	// DSN 返回已经拼好的连接串。
	DSN() string
	// Placeholder 返回第 n 个（从 1 开始）参数占位符。
	Placeholder(n int) string
	// NowExpr 返回「当前时间（unix 秒）」的 SQL 表达式。
	NowExpr() string
	// SettingUpsertSQL 返回 settings 表的写入或覆盖语句。
	SettingUpsertSQL() string
	// UserSettingUpsertSQL 返回 user_settings 表的写入或覆盖语句。
	UserSettingUpsertSQL() string
	// ProgressUpsertSQL 返回 reading_progress 表的写入或覆盖语句。
	ProgressUpsertSQL() string
	// BookOverrideUpsertSQL 返回 book_overrides 表的写入或覆盖语句。
	BookOverrideUpsertSQL() string
	// SchemaMigrationsDDL 返回建 schema_migrations 表的语句。
	SchemaMigrationsDDL() string
}

func newDialect(cfg Config) (Dialect, error) {
	switch cfg.Driver {
	case "sqlite":
		return sqliteDialect{path: cfg.Path}, nil
	case "mysql":
		return mysqlDialect{dsn: cfg.DSN}, nil
	default:
		return nil, ErrUnsupportedDialect
	}
}
