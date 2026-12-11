-- 0002: 书籍与书籍文件
CREATE TABLE books (
    id          BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
    title       VARCHAR(512) NOT NULL,
    author      VARCHAR(512) NOT NULL DEFAULT '',
    language    VARCHAR(32) NOT NULL DEFAULT '',
    identifier  VARCHAR(191) NOT NULL DEFAULT '',
    description TEXT NOT NULL,
    cover_path  VARCHAR(1024) NOT NULL DEFAULT '',
    created_at  BIGINT NOT NULL DEFAULT (UNIX_TIMESTAMP()),
    updated_at  BIGINT NOT NULL DEFAULT (UNIX_TIMESTAMP()),
    KEY idx_books_identifier (identifier)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

CREATE TABLE book_files (
    id            BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
    book_id       BIGINT UNSIGNED NOT NULL,
    content_hash  BINARY(32) NOT NULL,
    format        VARCHAR(16) NOT NULL,
    size_bytes    BIGINT NOT NULL,
    path          VARCHAR(1024) NOT NULL,
    original_name VARCHAR(512) NOT NULL DEFAULT '',
    created_at    BIGINT NOT NULL DEFAULT (UNIX_TIMESTAMP()),
    UNIQUE KEY uk_book_files_hash (content_hash),
    KEY idx_book_files_book_id (book_id),
    CONSTRAINT fk_book_files_book FOREIGN KEY (book_id) REFERENCES books(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
