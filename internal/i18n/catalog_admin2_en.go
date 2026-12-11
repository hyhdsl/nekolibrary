package i18n

func init() {
	for k, v := range map[string]string{
		"web.admin.scan.col.path": "File",
		"web.admin.scan.col.title": "Title",
		"web.admin.scan.col.status": "Result",
		"web.admin.scan.st.imported": "Imported",
		"web.admin.scan.st.updated": "Updated",
		"web.admin.scan.st.skipped": "Skipped",
		"web.admin.scan.st.duplicate": "Duplicate",
		"web.admin.scan.st.failed": "Failed",
		"web.admin.users.builtin": "builtin",
		"web.admin.users.locked": "Locked",
		"web.admin.users.edit": "Edit",
	} {
		catalogEN[k] = v
	}
}
