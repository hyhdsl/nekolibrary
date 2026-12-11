package store

type mysqlDialect struct {
	dsn string
}

func (d mysqlDialect) Name() string { return "mysql" }

func (d mysqlDialect) DriverName() string { return "mysql" }

func (d mysqlDialect) DSN() string { return d.dsn }

func (d mysqlDialect) Placeholder(n int) string { return "?" }

func (d mysqlDialect) NowExpr() string { return "UNIX_TIMESTAMP()" }

func (d mysqlDialect) SettingUpsertSQL() string {
	return "INSERT INTO settings (name, value, updated_at) VALUES (?, ?, UNIX_TIMESTAMP()) AS new " +
		"ON DUPLICATE KEY UPDATE value = new.value, updated_at = new.updated_at"
}

func (d mysqlDialect) UserSettingUpsertSQL() string {
	return "INSERT INTO user_settings (user_id, name, value, updated_at) VALUES (?, ?, ?, UNIX_TIMESTAMP()) AS new " +
		"ON DUPLICATE KEY UPDATE value = new.value, updated_at = new.updated_at"
}

func (d mysqlDialect) ProgressUpsertSQL() string {
	return "INSERT INTO reading_progress (user_id, book_id, chapter_id, char_offset, percent_permille, updated_at) " +
		"VALUES (?, ?, ?, ?, ?, UNIX_TIMESTAMP()) AS new " +
		"ON DUPLICATE KEY UPDATE chapter_id = new.chapter_id, char_offset = new.char_offset, " +
		"percent_permille = new.percent_permille, updated_at = new.updated_at"
}

func (d mysqlDialect) BookOverrideUpsertSQL() string {
	return "INSERT INTO book_overrides (book_id, field, value, updated_at) VALUES (?, ?, ?, UNIX_TIMESTAMP()) AS new " +
		"ON DUPLICATE KEY UPDATE value = new.value, updated_at = new.updated_at"
}

func (d mysqlDialect) SchemaMigrationsDDL() string {
	return "CREATE TABLE IF NOT EXISTS schema_migrations (" +
		"version INT NOT NULL PRIMARY KEY, " +
		"applied_at BIGINT NOT NULL DEFAULT (UNIX_TIMESTAMP())) " +
		"ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci"
}
