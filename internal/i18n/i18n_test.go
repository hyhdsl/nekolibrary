package i18n

import (
	"strings"
	"testing"
)

func TestParse(t *testing.T) {
	cases := map[string]Lang{
		"zh": ZH, "zh-CN": ZH, "cn": ZH,
		"en": EN, "en-US": EN,
	}
	for in, want := range cases {
		got, ok := Parse(in)
		if !ok || got != want {
			t.Fatalf("Parse(%q) = %q, %v；期望 %q", in, got, ok, want)
		}
	}
	if _, ok := Parse("fr"); ok {
		t.Fatal("fr 不应被识别")
	}
}

func TestTAndFallback(t *testing.T) {
	if got := T(ZH, MsgPrompt); got != "nekolibrary> " {
		t.Fatalf("中文提示符 = %q", got)
	}
	if got := T(EN, MsgPrompt); got != "nekolibrary> " {
		t.Fatalf("英文提示符 = %q", got)
	}
	if got := T(EN, MsgMigrateDone, 3, 5); !strings.Contains(got, "applied=3") {
		t.Fatalf("带参数文案 = %q", got)
	}
	if got := T(EN, "no.such.key"); got != "no.such.key" {
		t.Fatalf("缺失 key 应原样返回，实际 %q", got)
	}
	// fr 不认识，回退到中文
	if got := T(Lang("fr"), MsgMigrateDone, 1, 2); !strings.Contains(got, "本次应用") {
		t.Fatalf("未知语言应回退中文，实际 %q", got)
	}
}

func TestDetect(t *testing.T) {
	t.Setenv("NEKOLIBRARY_LANG", "en")
	if got := Detect(""); got != EN {
		t.Fatalf("Detect 环境变量 = %q", got)
	}
	if got := Detect("zh-CN"); got != ZH {
		t.Fatalf("显式参数应优先，实际 %q", got)
	}
}
