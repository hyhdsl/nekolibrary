package contenthash

import (
	"encoding/hex"
	"strings"
	"testing"
)

func TestSumReaderKnownVector(t *testing.T) {
	const wantHex = "ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad"

	h, err := SumReader(strings.NewReader("abc"))
	if err != nil {
		t.Fatalf("SumReader: %v", err)
	}

	if got := hex.EncodeToString(h.Bytes()); got != wantHex {
		t.Fatalf("摘要 = %s，期望 %s", got, wantHex)
	}
}

func TestStringParseRoundTrip(t *testing.T) {
	h, err := SumReader(strings.NewReader("nekolibrary"))
	if err != nil {
		t.Fatalf("SumReader: %v", err)
	}

	text := h.String()
	if len(text) != 43 {
		t.Fatalf("base64url 长度 = %d，期望 43", len(text))
	}
	if strings.ContainsAny(text, "+/=") {
		t.Fatalf("base64url 不应包含 + / =：%s", text)
	}

	back, err := Parse(text)
	if err != nil {
		t.Fatalf("Parse: %v", err)
	}
	if back != h {
		t.Fatal("Parse 后与原摘要不一致")
	}
}

func TestParseRejectsBadInput(t *testing.T) {
	cases := []string{"", "not base64url!!!", "YWJj"} // YWJj 是 3 字节，长度不对
	for _, in := range cases {
		if _, err := Parse(in); err == nil {
			t.Fatalf("Parse(%q) 应报错", in)
		}
	}
}

func TestFromBytesLength(t *testing.T) {
	if _, err := FromBytes(make([]byte, 31)); err == nil {
		t.Fatal("31 字节应被拒绝")
	}
	if _, err := FromBytes(make([]byte, 32)); err != nil {
		t.Fatalf("32 字节应通过: %v", err)
	}
}
