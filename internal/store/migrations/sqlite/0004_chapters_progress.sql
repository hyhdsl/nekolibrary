-- 0004: 章节与阅读进度
CREATE TABLE chapters (
    id         INTEGER PRIMARY KEY AUTOINCREMENT,
    book_id    INTEGER NOT NULL REFERENCES books(id) ON DELETE CASCADE,
    ordinal    INTEGER NOT NULL,
    title      TEXT NOT NULL DEFAULT '',
    href       TEXT NOT NULL DEFAULT '',
    depth      INTEGER NOT NULL DEFAULT 0,
    char_count INTEGER NOT NULL DEFAULT 0,
    created_at INTEGER NOT NULL DEFAULT (unixepoch()),
    UNIQUE (book_id, ordinal)
) STRICT;

CREATE INDEX idx_chapters_book_id ON chapters(book_id);

CREATE TABLE reading_progress (
    user_id          BLOB NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    book_id          INTEGER NOT NULL REFERENCES books(id) ON DELETE CASCADE,
    chapter_id       INTEGER REFERENCES chapters(id) ON DELETE SET NULL,
    char_offset      INTEGER NOT NULL DEFAULT 0,
    percent_permille INTEGER NOT NULL DEFAULT 0 CHECK (percent_permille BETWEEN 0 AND 1000),
    updated_at       INTEGER NOT NULL DEFAULT (unixepoch()),
    PRIMARY KEY (user_id, book_id)
) STRICT;

CREATE INDEX idx_progress_updated_at ON reading_progress(updated_at);
