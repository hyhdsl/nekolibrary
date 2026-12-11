# nekolibrary

在线电子书阅读系统。**轻量优先**：Go 1.26 单二进制、SQLite 单文件为默认后端，MySQL 作为备用；开发与测试全部在 Docker 容器内执行。

License: **AGPL-3.0-only**（见 [LICENSE](LICENSE)）。

## 目录

~~~text
cmd/nekolibrary/            CLI 入口（version / migrate / db ping / settings）
internal/config/            环境变量 → 运行配置
internal/store/             数据库抽象层：方言、迁移、仓储
  migrations/{sqlite,mysql}/
internal/version/           构建号
compose.yml                 dev 容器 + MySQL 8.4
Dockerfile.dev              开发镜像（只装工具链）
scripts/dev                 在容器内执行命令的包装器
~~~

## 快速开始

~~~bash
cp .env.example .env          # 开发凭据，仅本机使用
docker compose up -d --build  # 启动 dev + mysql
scripts/dev go test ./...     # 容器内跑测试
scripts/dev go run ./cmd/nekolibrary migrate
scripts/dev go run ./cmd/nekolibrary settings set demo.theme dark
~~~

默认用 SQLite（DB_PATH=var/nekolibrary.db，该目录不入库）。要切到 MySQL，把 .env 里 DB_DRIVER 改成 mysql 即可，代码无需改动。

## CLI

两种形态：不带参数进入 diskpart 式交互 shell；带参数当一次性命令执行后退出。参数统一 -flag。

~~~text
nekolibrary                    # nekolibrary> 交互 shell
nekolibrary books list         # 一次性命令
~~~

交互 shell 内建：help（按组）、exit/quit、clear、ls [book-id]、use root <path>、use db sqlite|mysql [path|dsn]、history [n]。

### 一次性命令

~~~text
nekolibrary version                    打印版本
nekolibrary migrate                    执行数据库迁移（幂等）
nekolibrary db ping                    检查连通性与 schema 版本
nekolibrary settings list              列出设置项
nekolibrary settings get <name>
nekolibrary settings set <name> <value>
nekolibrary settings del <name>
nekolibrary books edit|delete|reset、covers set|clear|extract|path
nekolibrary library prune、users passwd、db info、backup
~~~

### 交互 shell

~~~text
nekolibrary
nekolibrary> help
nekolibrary> use root D:/books
nekolibrary> library scan
nekolibrary> ls
nekolibrary> exit
~~~

命令历史写入 ~/.nekolibrary_history；use 会重建数据库连接。

## 常用命令

~~~bash
scripts/dev go build ./...        # 编译
scripts/dev go vet ./...          # 静态检查
scripts/dev go test ./...         # 测试（SQLite 全量跑，MySQL 用例默认跳过）
scripts/dev bash                  # 进容器拿 shell
docker compose ps                 # 容器状态
docker compose down               # 停止（保留数据卷）
docker compose down -v            # 停止并清空数据卷
~~~

MySQL 集成测试（需要容器内 mysql）：

~~~bash
docker compose run --rm -T \
  -e NEKOLIBRARY_TEST_MYSQL_DSN='nekolibrary:nekolibrary_dev_only@tcp(mysql:3306)/nekolibrary?parseTime=true&multiStatements=true&charset=utf8mb4&loc=Local' \
  dev go test ./internal/store -run TestMySQLSettings -v
~~~

## 数据模型

~~~text
books        书：title / author / language / identifier / description / cover_path
book_files   文件：book_id / content_hash / format / size_bytes / path / original_name
~~~

同一本书可以有多个文件（epub/mobi/…）。content_hash 是文件字节的 SHA-256：库里存 32 字节原始摘要（SQLite BLOB / MySQL BINARY(32)），对外用 base64url（43 字符）传输。删书会级联删文件。

用户编辑不写进 books 表，而是存 book_overrides（字段级覆盖），读取时优先；重新扫描不会冲掉。封面存数据目录 covers/，用户封面优先于 EPUB 内置封面。

## 运行基线

- **部署**：Debian 12.10（bookworm）+ Docker Compose；**开发**：Windows + Docker，同一套 compose
- 宿主机不装 Go，构建与运维命令都在容器内执行
- 生产目录：/opt/nekolibrary（代码与 compose）、/etc/nekolibrary（配置）、/var/lib/nekolibrary（数据库与备份）
- 书库路径由用户指定，系统只读索引
- 详细开发/部署说明见 private__docs/12-development.md（仓库外）

## 架构与边界

~~~text
浏览器 ──HTTP──> Web 面板 ──内部 HTTP──> helper ──调用──> core ──> store / library
CLI ──调用──> core
~~~

| 层 | 职责 | 禁止 |
| --- | --- | --- |
| internal/core | 用例编排（扫描、书目、正文、进度、登录、用户、设置） | 不解析文件、不写 SQL |
| internal/library | EPUB/TXT/PDF 解析与正文读取 | 不碰数据库 |
| internal/store | 仓储、方言、迁移 | 不解析文件 |
| cmd/nekolibrary | 管理与索引 CLI | 不直接 import store/library，不做阅读器 |

这些规则由 internal/boundary 的测试强制：用 go/parser 检查各包 import，越界即失败。

## 国际化

core 只返回错误码（bad_credentials、last_admin…），CLI 按语言渲染文案；文案在 internal/i18n 的 Go map 里（zh-CN / en）。

~~~bash
nekolibrary --lang en books list
NEKOLIBRARY_LANG=en nekolibrary
nekolibrary> lang en
~~~

优先级：--lang > NEKOLIBRARY_LANG > LC_ALL > LANG > zh-CN。缺 key 时回退中文，再回退 key 本身。

源码里不写中文硬编码：内部错误与日志一律英文，界面文案只存在于 internal/i18n 的中文目录；internal/boundary 的字面量测试会拦住违规（CJK 标题识别等数据 token 有白名单）。

## helper 内部服务

Web 面板只与 helper 通信，helper 再调用 core。

~~~bash
docker compose up -d helper     # 监听 127.0.0.1:7070
curl -s 127.0.0.1:7070/internal/health
~~~

| 方法 | 路径 | 鉴权 |
| --- | --- | --- |
| GET | /internal/health | 无 |
| POST | /internal/login | 无 |
| GET | /internal/books、/internal/books/{id} | 登录 |
| GET | /internal/chapters/{id}/content?bookId= | 登录 |
| GET | /internal/continue | 登录 |
| POST | /internal/progress | 登录 |
| POST | /internal/scan | 管理员 |
| GET/PATCH | /internal/me、/internal/me/profile | 登录 |
| POST | /internal/me/password | 登录 |
| GET/PUT/DELETE | /internal/me/settings[/{name}] | 登录 |
| GET/DELETE | /internal/me/sessions[/{id}] | 登录 |
| GET | /internal/books/{id}/cover | 登录 |

鉴权用 `Authorization: Bearer <token>` 或 Cookie `nekolibrary_session`；错误体是 {code, message}，code 与 core 错误码一致。

## Web 面板

已实现骨架（文本阅读引擎）：服务端渲染（html/template + embed）、会话 Cookie、gzip、封面代理、亮/暗主题、中英双语。

~~~bash
docker compose up -d helper web    # helper 127.0.0.1:17070，web http://127.0.0.1:17080
# 说明：Windows 保留 7002-7101 端口段，所以宿主机映射用 17070/17080，容器内仍是 7070/7080
~~~

- 语言：Accept-Language 或 cookie nekolibrary_lang（zh-CN / en），文案全部走 internal/i18n
- 主题：cookie nekolibrary_theme（light / dark / auto），默认跟随系统
- 页面：/login、/（书架 + 继续阅读）、/books/{id}、/read/{book}/{chapter}、/me、/covers/{id}
- Web 只调 helper 的 /internal 接口，不碰 store/library/core（boundary 测试强制）

阅读引擎规划：文本（已实现）→ Readium navigator（EPUB）→ pdf.js（PDF），由 reader.engine 设置全局切换；navigator/pdf.js 只作为阅读页按需加载的独立 chunk。

## 安全

仓库启用 gitleaks：CI 在每次 push/PR 扫全历史；本地用 scripts/gitleaks 跑（docker 化）。可选 pre-commit 钩子在 .githooks/，用 git config core.hooksPath .githooks 启用。

## 用例层

CLI 与将来的 Web 面板共用 internal/core 的用例，不各自写编排逻辑：

~~~text
Scan / BookDetail / ChapterContent / SetProgress / GetProgress / ContinueReading
Login / Authenticate / Logout
~~~

- ChapterContent 返回「纯文本 + 原始片段 + MIME」：EPUB 取 XHTML，TXT 按 char: 偏移截取，PDF 暂不支持正文。
- 登录用 Argon2id 校验密码、服务端会话，令牌明文只在登录结果里出现一次。
- CLI 定位是管理与索引（migrate / users / library scan / books list|show / settings），不做终端阅读器。

## 书库扫描

书库位置由你决定：系统只读 LIBRARY_ROOT 指向的目录，递归索引下级文件，**不复制、不移动**原始文件。

~~~bash
export LIBRARY_ROOT=/path/to/books
scripts/dev go run ./cmd/nekolibrary library scan          # 增量索引
scripts/dev go run ./cmd/nekolibrary library scan --dry-run
scripts/dev go run ./cmd/nekolibrary books list
~~~

- 支持 EPUB / TXT / PDF。EPUB 解析 spine + nav/NCX 生成章节与封面路径；TXT 支持 UTF-8 与 GB18030，按「第X章」切分；PDF 只取页数、整本一章。
- 增量扫描：size + mtime 未变直接跳过；内容哈希重复的文件不重复登记。
- 相对路径存进 book_files.path，书库整体搬家后重扫即可。

## 章节与阅读进度

~~~text
chapters         id / book_id / ordinal / title / href / depth / char_count
reading_progress user_id + book_id（复合主键）/ chapter_id / char_offset / percent_permille
~~~

- 章节只存结构（标题、路径、层级、字数），正文不入库，阅读时从原文件解析。
- 导入时先用事务整体替换这本书的章节。
- 进度每 (user, book) 一行覆盖写，挂在书上；换格式用千分比回填，不会丢位置。

## 用户与认证

单租户多用户：管理员与普通用户同一张表，靠 role 区分（admin / user）。

~~~text
users          id(UUIDv7) / username / display_name / email / role / password_hash / is_active / last_login_at
sessions       id / user_id / token_hash(SHA-256) / user_agent / expires_at
user_settings  (user_id, name) 复合主键
~~~

- 用户 id 是 UUIDv7，库内 16 字节（BLOB / BINARY(16)），对外标准文本。
- 密码用 Argon2id（64MiB / 3 轮 / 2 并行），只存 PHC 串。
- 会话令牌 32 字节随机，库里只存 SHA-256；Cookie 由 Web 面板接入时设置 HttpOnly。
- 不能移除最后一个启用的管理员。

~~~bash
scripts/dev go run ./cmd/nekolibrary users create --username admin --password 改我 --role admin
scripts/dev go run ./cmd/nekolibrary users list
~~~

## 约定

- 源码通过 bind mount 挂进容器，镜像只提供工具链；改代码不需要重建镜像。
- CGO 关闭，SQLite 用 modernc.org/sqlite 纯 Go 实现。
- 数据库差异只收敛在 Dialect（连接串、占位符、upsert、迁移表 DDL），业务 SQL 一份。
- 迁移 SQL 按方言分目录，版本号两侧必须一致（有测试强制）。
- .env 与 var/ 不入版本库。

## 网络（本机实测）

- Docker 走 daemon 镜像站（~/.docker/daemon.json，docker.m.daocloud.io 置首）。
- 容器内 GOPROXY=https://goproxy.cn,direct（建在 Dockerfile.dev 里），proxy.golang.org 本机不可达。
