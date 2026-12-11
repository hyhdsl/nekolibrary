package core

import (
	"errors"
	"fmt"
)

// Code 是结构化错误码；表现层按 code 查文案，core 不拼展示文本。
type Code string

// 错误码清单。
const (
	CodeBadCredentials   = "bad_credentials"
	CodeUserDisabled     = "user_disabled"
	CodeSessionInvalid   = "session_invalid"
	CodeNoReadableFile   = "no_readable_file"
	CodeLastAdmin        = "last_admin"
	CodeNoLibraryRoot    = "no_library_root"
	CodeInvalidRole      = "invalid_role"
	CodeDBUnavailable    = "db_unavailable"
	CodeSettingMissing   = "setting_not_found"
	CodeUserMissing      = "user_not_found"
	CodeChapterMissing   = "chapter_not_found"
	CodeBookMissing      = "book_not_found"
	CodeForbidden        = "forbidden"
	CodeCoverMissing     = "cover_unavailable"
	CodeResourceMissing  = "resource_not_found"
	CodePasswordMismatch = "password_mismatch"
)

// CodedError 携带错误码与可选参数，Msg 是给日志看的回退文本。
type CodedError struct {
	Code Code
	Args []any
	Msg  string
}

func (e *CodedError) Error() string {
	if e.Msg != "" {
		return e.Msg
	}
	return string(e.Code)
}

// Is 让 errors.Is 按 code 匹配，即使被 fmt.Errorf 包裹也能命中。
func (e *CodedError) Is(target error) bool {
	other, ok := target.(*CodedError)
	return ok && other.Code == e.Code
}

// codeError 构造带参数的 CodedError。
func codeError(code Code, msg string, args ...any) *CodedError {
	return &CodedError{Code: code, Args: args, Msg: msg}
}

// CodeOf 取出错误链上的错误码。
func CodeOf(err error) (Code, bool) {
	var ce *CodedError
	if errors.As(err, &ce) {
		return ce.Code, true
	}
	return "", false
}

// ArgsOf 取出错误链上 CodedError 的参数。
func ArgsOf(err error) []any {
	var ce *CodedError
	if errors.As(err, &ce) {
		return ce.Args
	}
	return nil
}

// wrap 把错误包上 code，保留原始原因。
func wrap(code Code, cause error, msg string) error {
	return fmt.Errorf("%w: %v", codeError(code, msg), cause)
}
