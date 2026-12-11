package i18n

func init() {
	for k, v := range map[string]string{
		"web.admin.scan.changeRoot": "Change root",
		"web.admin.scan.rootConfig": "Configured default: ",
		"web.admin.scan.rootHint": "Leave empty to restore the configured default; the path is validated before saving.",
	} {
		catalogEN[k] = v
	}
}
