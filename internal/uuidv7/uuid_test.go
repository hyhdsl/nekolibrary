package uuidv7

import (
	"testing"
	"time"
)

func TestNewShape(t *testing.T) {
	u := New()

	if u.Version() != 7 {
		t.Fatalf("版本 = %d，期望 7", u.Version())
	}
	if u[8]&0xc0 != 0x80 {
		t.Fatalf("variant 位 = %08b，期望 10 开头", u[8])
	}
	if u.IsZero() {
		t.Fatal("新生成的 UUID 不应为全零")
	}
}

func TestTimeIsRecent(t *testing.T) {
	before := time.Now().Add(-2 * time.Second)
	u := New()
	after := time.Now().Add(2 * time.Second)

	got := u.Time()
	if got.Before(before) || got.After(after) {
		t.Fatalf("嵌入时间 = %v，不在 [%v, %v] 内", got, before, after)
	}
}

func TestStringParseRoundTrip(t *testing.T) {
	u := New()

	text := u.String()
	if len(text) != 36 {
		t.Fatalf("文本长度 = %d，期望 36", len(text))
	}
	if text[8] != '-' || text[13] != '-' || text[18] != '-' || text[23] != '-' {
		t.Fatalf("连字符位置不对: %s", text)
	}

	back, err := Parse(text)
	if err != nil {
		t.Fatalf("Parse: %v", err)
	}
	if back != u {
		t.Fatal("Parse 后与原 UUID 不一致")
	}

	compact := text[:8] + text[9:13] + text[14:18] + text[19:23] + text[24:]
	back2, err := Parse(compact)
	if err != nil {
		t.Fatalf("Parse 无连字符: %v", err)
	}
	if back2 != u {
		t.Fatal("无连字符解析结果不一致")
	}
}

func TestParseRejectsBad(t *testing.T) {
	for _, in := range []string{"", "abc", "zzzzzzzz-zzzz-zzzz-zzzz-zzzzzzzzzzzz"} {
		if _, err := Parse(in); err == nil {
			t.Fatalf("Parse(%q) 应报错", in)
		}
	}
}

func TestUniqueAcrossCalls(t *testing.T) {
	seen := make(map[string]bool, 1000)
	for i := 0; i < 1000; i++ {
		u := New()
		if seen[u.String()] {
			t.Fatalf("出现重复 UUID: %s", u.String())
		}
		seen[u.String()] = true
	}
}
