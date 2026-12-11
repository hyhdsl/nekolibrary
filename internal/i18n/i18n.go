// Package i18n 提供极简的文案目录：key 常量 + 两种语言的 map。
//
// 文案只服务表现层（CLI/Web）；core 只产出 code，不拼展示文本。
package i18n

import (
	"fmt"
	"os"
	"strings"
)

// Lang 是语言标识。
type Lang string

// 支持的语言。
const (
	ZH Lang = "zh-CN"
	EN Lang = "en"
)

// Default 是默认语言。
const Default = ZH

// Parse 解析语言标签，兼容 zh / zh-CN / cn / en / en-US。
func Parse(s string) (Lang, bool) {
	switch strings.ToLower(strings.TrimSpace(s)) {
	case "zh", "zh-cn", "zh_cn", "cn", "chinese", "中文":
		return ZH, true
	case "en", "en-us", "en_us", "english":
		return EN, true
	default:
		return "", false
	}
}

// Detect 依次看显式参数、NEKOLIBRARY_LANG、LC_ALL/LANG，最后回退默认语言。
func Detect(explicit string) Lang {
	if explicit != "" {
		if l, ok := Parse(explicit); ok {
			return l
		}
	}
	for _, key := range []string{"NEKOLIBRARY_LANG", "LC_ALL", "LANG"} {
		if v := os.Getenv(key); v != "" {
			if l, ok := Parse(v); ok {
				return l
			}
		}
	}
	return Default
}

// 文案 key。新增文案时在这里加常量，编译期即可发现拼写问题。
const (
	MsgBanner        = "cli.banner"
	MsgStatusLine    = "cli.status_line"
	MsgPrompt        = "cli.prompt"
	MsgUnset         = "cli.unset"
	MsgErrorPrefix   = "cli.error_prefix"
	MsgUnknownCmd    = "cli.unknown_command"
	MsgUnknownSubcmd = "cli.unknown_subcommand"
	MsgUsage         = "cli.usage"

	MsgMigrateDone = "cli.migrate.done"
	MsgPingOK      = "cli.ping.ok"

	MsgSettingsWritten = "cli.settings.written"
	MsgSettingsDeleted = "cli.settings.deleted"

	MsgUserCreated     = "cli.user.created"
	MsgUserRoleChanged = "cli.user.role_changed"
	MsgUserEnabled     = "cli.user.enabled"
	MsgUserDisabled    = "cli.user.disabled"
	MsgUserRevoked     = "cli.user.revoked"
	MsgUserDeleted     = "cli.user.deleted"

	MsgBooksHeader = "cli.books.header"
	MsgBooksRow    = "cli.books.row"
	MsgBookTitle   = "cli.books.title"
	MsgBookAuthor  = "cli.books.author"
	MsgBookLang    = "cli.books.language"
	MsgBookFiles   = "cli.books.files"
	MsgBookFileRow = "cli.books.file_row"
	MsgBookChaps   = "cli.books.chapters"
	MsgBookChapRow = "cli.books.chapter_row"

	MsgScanResult = "cli.scan.result"
	MsgScanItem   = "cli.scan.item_error"

	MsgUseRoot = "cli.use.root"
	MsgUseSQL  = "cli.use.db_sqlite"
	MsgUseMySQ = "cli.use.db_mysql"

	MsgHelpGroupGeneral = "cli.help.group.general"
	MsgHelpGroupOps     = "cli.help.group.ops"
	MsgHelpGroupSetting = "cli.help.group.settings"
	MsgHelpGroupUser    = "cli.help.group.users"
	MsgHelpGroupBooks   = "cli.help.group.books"
	MsgHelpGroupLib     = "cli.help.group.library"
	MsgHelpGroupUse     = "cli.help.group.use"

	MsgRoleAdmin = "cli.role.admin"
	MsgRoleUser  = "cli.role.user"

	MsgUsersHeader = "cli.users.header"
	MsgUsersRow    = "cli.users.row"

	MsgBookUpdated       = "cli.books.updated"
	MsgBookDeleted       = "cli.books.deleted"
	MsgBookDeleteConfirm = "err.book_delete_confirm"
	MsgPruneDone         = "cli.prune.done"
	MsgUserPasswordReset = "cli.user.password_reset"
	MsgDBInfoHead        = "cli.db.info.head"
	MsgDBInfoLine        = "cli.db.info.line"
	MsgDBInfoFile        = "cli.db.info.file"
	MsgBackupDone        = "cli.backup.done"

	MsgBookReset      = "cli.books.reset"
	MsgCoverSet       = "cli.covers.set"
	MsgCoverCleared   = "cli.covers.cleared"
	MsgCoverExtracted = "cli.covers.extracted"
	MsgCoverPath      = "cli.covers.path"
	MsgCoverNone      = "cli.covers.none"

	MsgLangSwitched = "cli.lang.switched"

	// Web 面板文案
	WebAppName      = "web.app.name"
	WebNavBooks     = "web.nav.books"
	WebNavContinue  = "web.nav.continue"
	WebNavMe        = "web.nav.me"
	WebNavAdmin     = "web.nav.admin"
	WebThemeLight   = "web.theme.light"
	WebThemeDark    = "web.theme.dark"
	WebThemeAuto    = "web.theme.auto"
	WebLogin        = "web.login"
	WebLogout       = "web.logout"
	WebLoginTitle   = "web.login.title"
	WebLoginSub     = "web.login.subtitle"
	WebLoginUser    = "web.login.username"
	WebLoginPass    = "web.login.password"
	WebLoginSubmit  = "web.login.submit"
	WebLoginHint    = "web.login.hint"
	WebShelfTitle   = "web.shelf.title"
	WebShelfCount   = "web.shelf.count"
	WebShelfEmpty   = "web.shelf.empty"
	WebShelfEmptyIn = "web.shelf.empty_hint"
	WebShelfOpen    = "web.shelf.open"
	WebShelfRead    = "web.shelf.read"
	WebBookBack     = "web.book.back"
	WebBookChaps    = "web.book.chapters"
	WebBookNoChaps  = "web.book.no_chapters"
	WebBookRead     = "web.book.read"
	WebBookChars    = "web.book.chars"
	WebBookFormat   = "web.book.format"
	WebReaderPrev   = "web.reader.prev"
	WebReaderNext   = "web.reader.next"
	WebReaderPos    = "web.reader.pos"
	WebReaderPagePos = "web.reader.pagepos"
	WebReaderEmpty  = "web.reader.empty"
	WebReaderMark   = "web.reader.mark"
	WebMeTitle      = "web.me.title"
	WebMeUsername   = "web.me.username"
	WebMeEmail      = "web.me.email"
	WebMeRole       = "web.me.role"
	WebMeNoEmail    = "web.me.no_email"
	WebRoleAdmin    = "web.role.admin"
	WebRoleUser     = "web.role.user"
	WebCommonError  = "web.common.error"
	WebErrorTitle   = "web.error.title"
	WebErrorHint    = "web.error.hint"
	WebErrorBack    = "web.error.back"
	WebContinueEmpty = "web.continue.empty"
	WebContinueCount = "web.continue.count"
	WebAdminTitle   = "web.admin.title"
	WebAdminNote    = "web.admin.note"
	WebAdminPlanned = "web.admin.planned"
	WebFontSmaller  = "web.font.smaller"
	WebFontLarger   = "web.font.larger"
	WebPDFLoading   = "web.pdf.loading"
	WebPDFPrev      = "web.pdf.prev"
	WebPDFNext      = "web.pdf.next"
	WebPDFJump      = "web.pdf.jump"
	WebPDFOnly      = "web.pdf.only"
	WebPDFFit       = "web.pdf.fit"
	WebPDFFitWidth  = "web.pdf.fitwidth"
	WebEngine       = "web.engine"
	WebEngineAuto   = "web.engine.auto"
	WebEngineText   = "web.engine.text"
	WebEngineEpub   = "web.engine.epub"
	WebEnginePdf    = "web.engine.pdf"
	WebEngineFallback = "web.engine.fallback"
	WebEngineUnsupported = "web.engine.unsupported"
)

// ErrKeyPrefix 是错误码转文案 key 的前缀。
const ErrKeyPrefix = "err."

// T 返回指定语言的文案；缺失时回退到中文，再回退到 key 本身。
func T(lang Lang, key string, args ...any) string {
	msg, ok := lookup(lang, key)
	if !ok {
		msg, ok = lookup(ZH, key)
	}
	if !ok {
		return key
	}
	if len(args) == 0 {
		return msg
	}
	return fmt.Sprintf(msg, args...)
}

// Lookup 判断某个 key 在指定语言里是否存在。
func Lookup(lang Lang, key string) (string, bool) { return lookup(lang, key) }

func lookup(lang Lang, key string) (string, bool) {
	catalog, ok := catalogs[lang]
	if !ok {
		catalog = catalogs[ZH]
	}
	msg, ok := catalog[key]
	return msg, ok
}

var catalogs = map[Lang]map[string]string{
	ZH: catalogZH,
	EN: catalogEN,
}
