// Package version 保存构建信息，供 CLI 与 Web 面板展示。
package version

import "runtime"

// 这两个变量由构建时通过 -ldflags "-X ..." 注入。
var (
	Version = "dev"
	Commit  = "none"
)

// Full 返回可读的版本串，例如：v0.1.0 (abc1234, go1.26.11)。
func Full() string {
	return Version + " (" + Commit + ", " + runtime.Version() + ")"
}
