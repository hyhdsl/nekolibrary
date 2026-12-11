-- 0007: EPUB 资源清单（渲染引擎读取原书资源用）
CREATE TABLE book_resources (
    id          INTEGER PRIMARY KEY AUTOINCREMENT,
    book_id     INTEGER NOT NULL REFERENCES books(id) ON DELETE CASCADE,
    href        TEXT NOT NULL,
    media_type  TEXT NOT NULL DEFAULT '',
    properties  TEXT NOT NULL DEFAULT '',
    position    INTEGER NOT NULL DEFAULT 0,
    UNIQUE (book_id, href)
) STRICT;

CREATE INDEX idx_book_resources_book ON book_resources(book_id, position);
