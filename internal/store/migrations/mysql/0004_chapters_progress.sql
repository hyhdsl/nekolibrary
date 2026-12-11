-- 0004: 章节与阅读进度
CREATE TABLE chapters (
    id         BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
    book_id    BIGINT UNSIGNED NOT NULL,
    ordinal    INT NOT NULL,
    title      VARCHAR(512) NOT NULL DEFAULT '',
    href       VARCHAR(1024) NOT NULL DEFAULT '',
    depth      INT NOT NULL DEFAULT 0,
    char_count INT NOT NULL DEFAULT 0,
    created_at BIGINT NOT NULL DEFAULT (UNIX_TIMESTAMP()),
    UNIQUE KEY uk_chapters_book_ordinal (book_id, ordinal),
    CONSTRAINT fk_chapters_book FOREIGN KEY (book_id) REFERENCES books(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

CREATE TABLE reading_progress (
    user_id          BINARY(16) NOT NULL,
    book_id          BIGINT UNSIGNED NOT NULL,
    chapter_id       BIGINT UNSIGNED NULL,
    char_offset      BIGINT NOT NULL DEFAULT 0,
    percent_permille INT NOT NULL DEFAULT 0,
    updated_at       BIGINT NOT NULL DEFAULT (UNIX_TIMESTAMP()),
    PRIMARY KEY (user_id, book_id),
    KEY idx_progress_updated_at (updated_at),
    CONSTRAINT chk_progress_permille CHECK (percent_permille BETWEEN 0 AND 1000),
    CONSTRAINT fk_progress_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    CONSTRAINT fk_progress_book FOREIGN KEY (book_id) REFERENCES books(id) ON DELETE CASCADE,
    CONSTRAINT fk_progress_chapter FOREIGN KEY (chapter_id) REFERENCES chapters(id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
