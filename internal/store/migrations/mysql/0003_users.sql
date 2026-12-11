-- 0003: 用户、会话、个人设置
CREATE TABLE users (
    id            BINARY(16) NOT NULL PRIMARY KEY,
    username      VARCHAR(64) NOT NULL,
    display_name  VARCHAR(128) NOT NULL DEFAULT '',
    email         VARCHAR(191) NOT NULL DEFAULT '',
    role          VARCHAR(16) NOT NULL DEFAULT 'user',
    password_hash VARCHAR(255) NOT NULL,
    is_active     TINYINT(1) NOT NULL DEFAULT 1,
    created_at    BIGINT NOT NULL DEFAULT (UNIX_TIMESTAMP()),
    updated_at    BIGINT NOT NULL DEFAULT (UNIX_TIMESTAMP()),
    last_login_at BIGINT NOT NULL DEFAULT 0,
    UNIQUE KEY uk_users_username (username),
    KEY idx_users_email (email),
    CONSTRAINT chk_users_role CHECK (role IN ('admin', 'user')),
    CONSTRAINT chk_users_active CHECK (is_active IN (0, 1))
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

CREATE TABLE sessions (
    id         BINARY(16) NOT NULL PRIMARY KEY,
    user_id    BINARY(16) NOT NULL,
    token_hash BINARY(32) NOT NULL,
    user_agent VARCHAR(255) NOT NULL DEFAULT '',
    created_at BIGINT NOT NULL DEFAULT (UNIX_TIMESTAMP()),
    expires_at BIGINT NOT NULL,
    UNIQUE KEY uk_sessions_token (token_hash),
    KEY idx_sessions_user_id (user_id),
    KEY idx_sessions_expires_at (expires_at),
    CONSTRAINT fk_sessions_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

CREATE TABLE user_settings (
    user_id    BINARY(16) NOT NULL,
    name       VARCHAR(191) NOT NULL,
    value      TEXT NOT NULL,
    updated_at BIGINT NOT NULL DEFAULT (UNIX_TIMESTAMP()),
    PRIMARY KEY (user_id, name),
    CONSTRAINT fk_user_settings_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
