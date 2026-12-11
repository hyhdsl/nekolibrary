-- 0006: 书籍元数据覆盖（用户编辑优先于解析结果）
CREATE TABLE book_overrides (
    book_id    BIGINT UNSIGNED NOT NULL,
    field      VARCHAR(32) NOT NULL,
    value      TEXT NOT NULL,
    updated_at BIGINT NOT NULL DEFAULT (UNIX_TIMESTAMP()),
    PRIMARY KEY (book_id, field),
    CONSTRAINT chk_book_overrides_field
        CHECK (field IN ('title', 'author', 'language', 'identifier', 'description')),
    CONSTRAINT fk_book_overrides_book FOREIGN KEY (book_id) REFERENCES books(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
