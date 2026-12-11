package core

import (
	"github.com/hyhdsl/nekolibrary/internal/uuidv7"
)

// Actor 是发起用例的调用者身份，用于在 core 内做权限判断。
type Actor struct {
	ID       uuidv7.UUID
	Username string
	Role     Role
}

// ActorFromUser 由已认证用户构造 Actor。
func ActorFromUser(u User) Actor {
	return Actor{ID: u.ID, Username: u.Username, Role: u.Role}
}

// LocalActor 是本机 CLI 使用的管理员身份。
//
// 只在受信任的本机进程里使用；helper/Web 必须用 ActorFromUser 传真实用户。
func (s *Service) LocalActor() Actor {
	return Actor{Username: "local", Role: RoleAdmin}
}

func requireAdmin(a Actor) error {
	if a.Role != RoleAdmin {
		return codeError(CodeForbidden, "core: admin role required")
	}
	return nil
}

// WithActor 返回一个绑定了身份的轻量调用器，便于上层少传参数。
type caller struct {
	svc   *Service
	actor Actor
}

// As 绑定调用者身份。
func (s *Service) As(a Actor) caller { return caller{svc: s, actor: a} }

// IsAdmin 判断调用者是否管理员。
func (c caller) IsAdmin() bool { return c.actor.Role == RoleAdmin }

// Actor 返回绑定的身份。
func (c caller) Actor() Actor { return c.actor }
