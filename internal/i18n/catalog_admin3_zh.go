package i18n

func init() {
	for k, v := range map[string]string{
		"web.admin.books.actions": "操作",
		"web.admin.books.changeCover": "换封面",
		"web.admin.books.col.cover": "封面",
		"web.admin.books.col.id": "ID",
	} {
		catalogZH[k] = v
	}
}
