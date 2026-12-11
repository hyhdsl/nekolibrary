package i18n

func init() {
	for k, v := range map[string]string{
		"web.admin.scan.changeRoot": "修改根目录",
		"web.admin.scan.rootConfig": "启动默认值：",
		"web.admin.scan.rootHint": "留空表示恢复启动默认值；保存前会校验目录是否存在。",
	} {
		catalogZH[k] = v
	}
}
