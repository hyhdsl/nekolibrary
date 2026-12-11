package i18n

func init() {
	for k, v := range map[string]string{
		"web.admin.scan.col.path": "文件",
		"web.admin.scan.col.title": "书名",
		"web.admin.scan.col.status": "结果",
		"web.admin.scan.st.imported": "新增",
		"web.admin.scan.st.updated": "更新",
		"web.admin.scan.st.skipped": "跳过",
		"web.admin.scan.st.duplicate": "重复",
		"web.admin.scan.st.failed": "失败",
		"web.admin.users.builtin": "内置",
		"web.admin.users.locked": "不可修改",
		"web.admin.users.edit": "编辑",
	} {
		catalogZH[k] = v
	}
}
