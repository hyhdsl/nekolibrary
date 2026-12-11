package store

import (
	"context"
	"embed"
	"fmt"
	"io/fs"
	"sort"
	"strconv"
	"strings"
)

//go:embed migrations
var migrationsFS embed.FS

type migration struct {
	version int
	name    string
	path    string
}

// Migrate 按版本号顺序应用尚未执行的迁移，返回本次应用的条数。
//
// 迁移文件按方言分目录：migrations/sqlite 与 migrations/mysql，两侧版本号必须一致。
func (s *Store) Migrate(ctx context.Context) (int, error) {
	if _, err := s.db.ExecContext(ctx, s.dialect.SchemaMigrationsDDL()); err != nil {
		return 0, fmt.Errorf("store: 创建 schema_migrations 失败: %w", err)
	}

	done, err := s.appliedVersions(ctx)
	if err != nil {
		return 0, err
	}

	files, err := migrationFiles(s.dialect.Name())
	if err != nil {
		return 0, err
	}

	count := 0
	for _, m := range files {
		if done[m.version] {
			continue
		}
		body, readErr := migrationsFS.ReadFile(m.path)
		if readErr != nil {
			return count, fmt.Errorf("store: 读取迁移 %s 失败: %w", m.path, readErr)
		}
		if applyErr := s.applyMigration(ctx, m, string(body)); applyErr != nil {
			return count, applyErr
		}
		count++
	}
	return count, nil
}

// SchemaVersion 返回已应用的最大版本号，未迁移过则为 0。
func (s *Store) SchemaVersion(ctx context.Context) (int, error) {
	if _, err := s.db.ExecContext(ctx, s.dialect.SchemaMigrationsDDL()); err != nil {
		return 0, fmt.Errorf("store: 创建 schema_migrations 失败: %w", err)
	}
	var v int
	err := s.db.QueryRowContext(ctx, "SELECT COALESCE(MAX(version), 0) FROM schema_migrations").Scan(&v)
	if err != nil {
		return 0, fmt.Errorf("store: 读取 schema 版本失败: %w", err)
	}
	return v, nil
}

func (s *Store) appliedVersions(ctx context.Context) (map[int]bool, error) {
	rows, err := s.db.QueryContext(ctx, "SELECT version FROM schema_migrations")
	if err != nil {
		return nil, fmt.Errorf("store: 读取迁移记录失败: %w", err)
	}
	defer rows.Close()

	done := make(map[int]bool, 8)
	for rows.Next() {
		var v int
		if err := rows.Scan(&v); err != nil {
			return nil, fmt.Errorf("store: 解析迁移记录失败: %w", err)
		}
		done[v] = true
	}
	return done, rows.Err()
}

// applyMigration 执行单个迁移。SQLite 用事务保证原子性；
// MySQL 的 DDL 会隐式提交，事务无意义，因此直接顺序执行。
func (s *Store) applyMigration(ctx context.Context, m migration, body string) error {
	if _, err := s.db.ExecContext(ctx, body); err != nil {
		return fmt.Errorf("store: 执行迁移 %s 失败: %w", m.name, err)
	}
	stmt := "INSERT INTO schema_migrations (version) VALUES (" + s.dialect.Placeholder(1) + ")"
	if _, err := s.db.ExecContext(ctx, stmt, m.version); err != nil {
		return fmt.Errorf("store: 记录迁移版本 %d 失败: %w", m.version, err)
	}
	return nil
}

// migrationFiles 列出某方言下的迁移文件，按版本升序。
func migrationFiles(dialect string) ([]migration, error) {
	dir := "migrations/" + dialect
	entries, err := fs.ReadDir(migrationsFS, dir)
	if err != nil {
		return nil, fmt.Errorf("store: 读取迁移目录 %s 失败: %w", dir, err)
	}

	out := make([]migration, 0, len(entries))
	for _, e := range entries {
		if e.IsDir() || !strings.HasSuffix(e.Name(), ".sql") {
			continue
		}
		version, err := parseVersion(e.Name())
		if err != nil {
			return nil, err
		}
		out = append(out, migration{
			version: version,
			name:    e.Name(),
			path:    dir + "/" + e.Name(),
		})
	}

	sort.Slice(out, func(i, j int) bool { return out[i].version < out[j].version })
	return out, nil
}

func parseVersion(filename string) (int, error) {
	idx := strings.Index(filename, "_")
	if idx <= 0 {
		return 0, fmt.Errorf("store: 迁移文件名需形如 0001_xxx.sql，实际为 %q", filename)
	}
	v, err := strconv.Atoi(filename[:idx])
	if err != nil || v <= 0 {
		return 0, fmt.Errorf("store: 迁移文件名版本号无效: %q", filename)
	}
	return v, nil
}
