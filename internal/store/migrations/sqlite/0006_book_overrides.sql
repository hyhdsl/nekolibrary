-- 0006: 书籍元数据覆盖（用户编辑优先于解析结果）
CREATE TABLE book_overrides (
    book_id    INTEGER NOT NULL REFERENCES books(id) ON DELETE CASCADE,
    field      TEXT NOT NULL,
    value      TEXT NOT NULL DEFAULT '',
    updated_at INTEGER NOT NULL DEFAULT (unixepoch()),
    PRIMARY KEY (book_id, field),
    CHECK (field IN ('title', 'author', 'language', 'identifier', 'description'))
) STRICT;
