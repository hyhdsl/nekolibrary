// Package uuidv7 实现 RFC 9562 的 UUIDv7（时间有序的 128 位标识符）。
//
// 选择 v7 而不是 v4：前 48 位是毫秒时间戳，索引局部性更好，
// 也便于按创建时间粗略排序；随机位仍保证不可预测。
package uuidv7

import (
	"crypto/rand"
	"encoding/hex"
	"errors"
	"fmt"
	"strings"
	"time"
)

// Size 是 UUID 的字节长度。
const Size = 16

// UUID 是一个 16 字节标识符。
type UUID [Size]byte

// New 生成一个新的 UUIDv7。
func New() UUID {
	var u UUID

	ms := uint64(time.Now().UnixMilli())
	u[0] = byte(ms >> 40)
	u[1] = byte(ms >> 32)
	u[2] = byte(ms >> 24)
	u[3] = byte(ms >> 16)
	u[4] = byte(ms >> 8)
	u[5] = byte(ms)

	var buf [10]byte
	_, _ = rand.Read(buf[:])

	u[6] = 0x70 | (buf[0] & 0x0f) // version 7
	u[7] = buf[1]
	u[8] = 0x80 | (buf[2] & 0x3f) // variant 10xx
	copy(u[9:], buf[3:])
	return u
}

// IsZero 判断是否为零值。
func (u UUID) IsZero() bool {
	for _, b := range u {
		if b != 0 {
			return false
		}
	}
	return true
}

// Version 返回版本号（v7 为 7）。
func (u UUID) Version() int { return int(u[6] >> 4) }

// Time 返回前 48 位编码的毫秒时间戳。
func (u UUID) Time() time.Time {
	ms := uint64(u[0])<<40 | uint64(u[1])<<32 | uint64(u[2])<<24 |
		uint64(u[3])<<16 | uint64(u[4])<<8 | uint64(u[5])
	return time.UnixMilli(int64(ms))
}

// String 返回 8-4-4-4-12 的标准小写文本。
func (u UUID) String() string {
	var buf [36]byte
	hex.Encode(buf[0:8], u[0:4])
	buf[8] = '-'
	hex.Encode(buf[9:13], u[4:6])
	buf[13] = '-'
	hex.Encode(buf[14:18], u[6:8])
	buf[18] = '-'
	hex.Encode(buf[19:23], u[8:10])
	buf[23] = '-'
	hex.Encode(buf[24:36], u[10:16])
	return string(buf[:])
}

// Bytes 返回 16 字节副本，供写入数据库。
func (u UUID) Bytes() []byte {
	out := make([]byte, Size)
	copy(out, u[:])
	return out
}

// Parse 解析标准文本或 32 位无连字符文本。
func Parse(s string) (UUID, error) {
	compact := strings.ReplaceAll(strings.TrimSpace(s), "-", "")
	if len(compact) != 32 {
		return UUID{}, fmt.Errorf("uuidv7: invalid length: %q", s)
	}
	raw, err := hex.DecodeString(compact)
	if err != nil {
		return UUID{}, fmt.Errorf("uuidv7: invalid hex: %w", err)
	}
	return FromBytes(raw)
}

// FromBytes 从 16 字节构造 UUID。
func FromBytes(raw []byte) (UUID, error) {
	if len(raw) != Size {
		return UUID{}, fmt.Errorf("uuidv7: want %d bytes, got %d", Size, len(raw))
	}
	var u UUID
	copy(u[:], raw)
	return u, nil
}

// ErrInvalid 表示字节串不是合法的 UUIDv7。
var ErrInvalid = errors.New("uuidv7: not a valid v7 uuid")
