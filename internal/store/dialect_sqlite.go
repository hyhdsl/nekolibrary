package store

import "path/filepath"

type sqliteDialect struct {
	path string
}

func (d sqliteDialect) Name() string { return "sqlite" }

func (d sqliteDialect) DriverName() string { return "sqlite" }

// DSN 使用 modernc.org/sqlite 的 _pragma 参数：WAL 提升并发读，busy_timeout 抗写锁。
func (d sqliteDialect) DSN() string {
	p := filepath.ToSlash(d.path)
	return "file:" + p +
		"?_pragma=busy_timeout(5000)" +
		"&_pragma=journal_mode(WAL)" +
		"&_pragma=foreign_keys(1)"
}

func (d sqliteDialect) Placeholder(n int) string { return "?" }

// DataFile 返回 SQLite 数据文件路径。
func (d sqliteDialect) DataFile() (string, bool) { return d.path, true }

func (d sqliteDialect) NowExpr() string { return "unixepoch()" }

func (d sqliteDialect) SettingUpsertSQL() string {
	return "INSERT INTO settings (name, value, updated_at) VALUES (?, ?, unixepoch()) " +
		"ON CONFLICT(name) DO UPDATE SET value = excluded.value, updated_at = excluded.updated_at"
}

func (d sqliteDialect) UserSettingUpsertSQL() string {
	return "INSERT INTO user_settings (user_id, name, value, updated_at) VALUES (?, ?, ?, unixepoch()) " +
		"ON CONFLICT(user_id, name) DO UPDATE SET value = excluded.value, updated_at = excluded.updated_at"
}

func (d sqliteDialect) ProgressUpsertSQL() string {
	return "INSERT INTO reading_progress (user_id, book_id, chapter_id, char_offset, percent_permille, updated_at) " +
		"VALUES (?, ?, ?, ?, ?, unixepoch()) " +
		"ON CONFLICT(user_id, book_id) DO UPDATE SET " +
		"chapter_id = excluded.chapter_id, char_offset = excluded.char_offset, " +
		"percent_permille = excluded.percent_permille, updated_at = excluded.updated_at"
}

func (d sqliteDialect) BookOverrideUpsertSQL() string {
	return "INSERT INTO book_overrides (book_id, field, value, updated_at) VALUES (?, ?, ?, unixepoch()) " +
		"ON CONFLICT(book_id, field) DO UPDATE SET value = excluded.value, updated_at = excluded.updated_at"
}

func (d sqliteDialect) SchemaMigrationsDDL() string {
	return "CREATE TABLE IF NOT EXISTS schema_migrations (" +
		"version INTEGER PRIMARY KEY, " +
		"applied_at INTEGER NOT NULL DEFAULT (unixepoch()))"
}
