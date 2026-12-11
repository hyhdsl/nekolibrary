// Package contenthash 提供书籍文件的 SHA-256 摘要与 base64url 文本形式。
//
// 摘要只针对原始文件字节，用于去重与内容寻址；base64url 只在
// CLI/helper/Web 的传输边界出现，数据库里存的是 32 字节原始摘要。
package contenthash

import (
	"crypto/sha256"
	"encoding/base64"
	"fmt"
	"io"
	"os"
)

// Size 是摘要的字节长度。
const Size = sha256.Size

// Hash 是一个 SHA-256 摘要。
type Hash [Size]byte

// IsZero 判断是否为零值（未计算）。
func (h Hash) IsZero() bool {
	for _, b := range h {
		if b != 0 {
			return false
		}
	}
	return true
}

// String 返回便于传输的 base64url 文本（无填充，43 字符）。
func (h Hash) String() string {
	return base64.RawURLEncoding.EncodeToString(h[:])
}

// Bytes 返回摘要的副本，供写入数据库使用。
func (h Hash) Bytes() []byte {
	out := make([]byte, Size)
	copy(out, h[:])
	return out
}

// Parse 解析 base64url 文本，容忍有无 '=' 填充两种写法。
func Parse(s string) (Hash, error) {
	raw, err := base64.RawURLEncoding.DecodeString(s)
	if err != nil {
		raw, err = base64.URLEncoding.DecodeString(s)
	}
	if err != nil {
		return Hash{}, fmt.Errorf("contenthash: invalid base64url: %w", err)
	}
	return FromBytes(raw)
}

// FromBytes 从原始字节构造摘要，长度必须为 32。
func FromBytes(raw []byte) (Hash, error) {
	if len(raw) != Size {
		return Hash{}, fmt.Errorf("contenthash: hash length must be %d bytes, got %d", Size, len(raw))
	}
	var h Hash
	copy(h[:], raw)
	return h, nil
}

// SumReader 流式计算摘要。
func SumReader(r io.Reader) (Hash, error) {
	var h Hash
	hasher := sha256.New()
	if _, err := io.Copy(hasher, r); err != nil {
		return Hash{}, fmt.Errorf("contenthash: read content: %w", err)
	}
	copy(h[:], hasher.Sum(nil))
	return h, nil
}

// SumFile 计算整个文件的摘要。
func SumFile(path string) (Hash, error) {
	f, err := os.Open(path)
	if err != nil {
		return Hash{}, fmt.Errorf("contenthash: open file: %w", err)
	}
	defer func() { _ = f.Close() }()
	return SumReader(f)
}
