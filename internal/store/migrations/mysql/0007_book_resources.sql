-- 0007: EPUB 资源清单（渲染引擎读取原书资源用）
CREATE TABLE book_resources (
    id          BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
    book_id     BIGINT UNSIGNED NOT NULL,
    href        VARCHAR(512) NOT NULL,
    media_type  VARCHAR(255) NOT NULL DEFAULT '',
    properties  VARCHAR(255) NOT NULL DEFAULT '',
    position    INT NOT NULL DEFAULT 0,
    UNIQUE KEY uk_book_resources_href (book_id, href),
    KEY idx_book_resources_book (book_id, position),
    CONSTRAINT fk_book_resources_book FOREIGN KEY (book_id) REFERENCES books(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
