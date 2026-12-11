-- 0005: 书籍文件补充索引所需元信息
ALTER TABLE book_files ADD COLUMN cover_href VARCHAR(1024) NOT NULL DEFAULT '';
ALTER TABLE book_files ADD COLUMN page_count BIGINT NOT NULL DEFAULT 0;
ALTER TABLE book_files ADD COLUMN file_mtime BIGINT NOT NULL DEFAULT 0;

CREATE INDEX idx_book_files_path ON book_files(path(255));
