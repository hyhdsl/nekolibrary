package auth

import (
	"errors"
	"strings"
	"testing"
)

func TestHashAndVerify(t *testing.T) {
	const password = "correct horse battery staple"

	encoded, err := HashPasswordWith(password, Params{
		Memory:      8 * 1024, // 测试用低参数，避免拖慢
		Iterations:  1,
		Parallelism: 1,
		SaltLength:  16,
		KeyLength:   32,
	})
	if err != nil {
		t.Fatalf("HashPasswordWith: %v", err)
	}

	if !strings.HasPrefix(encoded, "$argon2id$v=19$") {
		t.Fatalf("哈希格式不对: %s", encoded)
	}

	ok, err := VerifyPassword(encoded, password)
	if err != nil {
		t.Fatalf("VerifyPassword: %v", err)
	}
	if !ok {
		t.Fatal("正确密码应校验通过")
	}

	ok, err = VerifyPassword(encoded, "wrong password")
	if err != nil {
		t.Fatalf("VerifyPassword(错误密码): %v", err)
	}
	if ok {
		t.Fatal("错误密码不应通过")
	}
}

func TestHashIsSalted(t *testing.T) {
	a, err := HashPasswordWith("same", Params{Memory: 8 * 1024, Iterations: 1, Parallelism: 1, SaltLength: 16, KeyLength: 32})
	if err != nil {
		t.Fatalf("HashPasswordWith: %v", err)
	}
	b, err := HashPasswordWith("same", Params{Memory: 8 * 1024, Iterations: 1, Parallelism: 1, SaltLength: 16, KeyLength: 32})
	if err != nil {
		t.Fatalf("HashPasswordWith: %v", err)
	}
	if a == b {
		t.Fatal("相同密码两次哈希应因盐不同而不同")
	}
}

func TestVerifyRejectsMalformed(t *testing.T) {
	for _, in := range []string{"", "plaintext", "$argon2i$v=19$m=1,t=1,p=1$aaaa$bbbb"} {
		if _, err := VerifyPassword(in, "x"); !errors.Is(err, ErrMalformedHash) {
			t.Fatalf("VerifyPassword(%q) 错误 = %v，期望 ErrMalformedHash", in, err)
		}
	}
}

func TestSessionToken(t *testing.T) {
	token, sum, err := NewSessionToken()
	if err != nil {
		t.Fatalf("NewSessionToken: %v", err)
	}
	if len(token) != 43 {
		t.Fatalf("令牌长度 = %d，期望 43（32 字节 base64url）", len(token))
	}
	if sum != HashToken(token) {
		t.Fatal("返回的摘要与重新计算的不一致")
	}

	token2, _, err := NewSessionToken()
	if err != nil {
		t.Fatalf("NewSessionToken: %v", err)
	}
	if token == token2 {
		t.Fatal("两次生成的令牌不应相同")
	}
}
