package web

import "testing"

func TestParagraphsOf(t *testing.T) {
	text := "27 传闻中的熊熊\n        \n    \n\n我盖好熊熊屋之后过了几天。\n\n第二段。"
	got := paragraphsOf(text, "27 传闻中的熊熊")
	if len(got) != 2 {
		t.Fatalf("段落数=%d 期望 2: %#v", len(got), got)
	}
	if got[0] != "我盖好熊熊屋之后过了几天。" {
		t.Fatalf("首段=%q", got[0])
	}
}

func TestParagraphsOfEmptyTitle(t *testing.T) {
	got := paragraphsOf("标题行\n正文", "")
	if len(got) != 2 {
		t.Fatalf("空标题不应丢行: %#v", got)
	}
}
