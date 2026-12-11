package i18n

func init() {
	for k, v := range map[string]string{
		"web.admin.books.actions": "Actions",
		"web.admin.books.changeCover": "Change cover",
		"web.admin.books.col.cover": "Cover",
		"web.admin.books.col.id": "ID",
	} {
		catalogEN[k] = v
	}
}
