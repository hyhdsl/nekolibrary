package core

import (
	"context"
	"errors"
	"testing"
	"time"
)

func TestSelfProfileAndPassword(t *testing.T) {
	ctx := context.Background()
	svc, _ := newTestService(t)
	admin := testAdmin()

	user, err := svc.CreateUser(ctx, admin, NewUser{
		Username: "self", Password: "old-pw", DisplayName: "原名", Email: "a@example.com",
	})
	if err != nil {
		t.Fatalf("CreateUser: %v", err)
	}

	updated, err := svc.UpdateOwnProfile(ctx, user.ID, "新名", "b@example.com")
	if err != nil {
		t.Fatalf("UpdateOwnProfile: %v", err)
	}
	if updated.DisplayName != "新名" || updated.Email != "b@example.com" {
		t.Fatalf("资料未更新: %+v", updated)
	}

	if err := svc.ChangeOwnPassword(ctx, user.ID, "wrong", "new-pw"); !errors.Is(err, ErrPasswordMismatch) {
		t.Fatalf("错误旧密码 = %v，期望 ErrPasswordMismatch", err)
	}

	// 先登录拿会话，改密后应全部失效
	res, err := svc.Login(ctx, "self", "old-pw", "test", time.Hour)
	if err != nil {
		t.Fatalf("Login: %v", err)
	}

	if err := svc.ChangeOwnPassword(ctx, user.ID, "old-pw", "new-pw"); err != nil {
		t.Fatalf("ChangeOwnPassword: %v", err)
	}
	if _, err := svc.Authenticate(ctx, res.Token); !errors.Is(err, ErrSessionInvalid) {
		t.Fatalf("改密后旧会话应失效，错误 = %v", err)
	}
	if _, err := svc.Login(ctx, "self", "new-pw", "test", time.Hour); err != nil {
		t.Fatalf("新密码登录失败: %v", err)
	}
}

func TestSelfSettings(t *testing.T) {
	ctx := context.Background()
	svc, _ := newTestService(t)
	user, err := svc.CreateUser(ctx, testAdmin(), NewUser{Username: "rs", Password: "pw"})
	if err != nil {
		t.Fatalf("CreateUser: %v", err)
	}

	if err := svc.SetMySetting(ctx, user.ID, "reader.font_size", "18"); err != nil {
		t.Fatalf("SetMySetting: %v", err)
	}
	got, err := svc.GetMySetting(ctx, user.ID, "reader.font_size")
	if err != nil || got.Value != "18" {
		t.Fatalf("GetMySetting = %+v, %v", got, err)
	}
	all, err := svc.ListMySettings(ctx, user.ID)
	if err != nil || len(all) != 1 {
		t.Fatalf("ListMySettings = %v, %v", all, err)
	}
	ok, err := svc.DeleteMySetting(ctx, user.ID, "reader.font_size")
	if err != nil || !ok {
		t.Fatalf("DeleteMySetting = %v, %v", ok, err)
	}
}

func TestSelfSessions(t *testing.T) {
	ctx := context.Background()
	svc, _ := newTestService(t)
	admin := testAdmin()

	user, err := svc.CreateUser(ctx, admin, NewUser{Username: "sess", Password: "pw"})
	if err != nil {
		t.Fatalf("CreateUser: %v", err)
	}

	first, err := svc.Login(ctx, "sess", "pw", "agent-1", time.Hour)
	if err != nil {
		t.Fatalf("Login 1: %v", err)
	}
	if _, err := svc.Login(ctx, "sess", "pw", "agent-2", time.Hour); err != nil {
		t.Fatalf("Login 2: %v", err)
	}

	sessions, err := svc.ListMySessions(ctx, user.ID)
	if err != nil {
		t.Fatalf("ListMySessions: %v", err)
	}
	if len(sessions) != 2 {
		t.Fatalf("会话数 = %d，期望 2", len(sessions))
	}

	if ok, err := svc.RevokeMySession(ctx, user.ID, first.Session.ID); err != nil || !ok {
		t.Fatalf("RevokeMySession = %v, %v", ok, err)
	}
	remaining, err := svc.ListMySessions(ctx, user.ID)
	if err != nil || len(remaining) != 1 {
		t.Fatalf("注销后会话数 = %d, %v", len(remaining), err)
	}

	// 别的用户不能注销这个会话
	other, err := svc.CreateUser(ctx, admin, NewUser{Username: "other", Password: "pw"})
	if err != nil {
		t.Fatalf("CreateUser other: %v", err)
	}
	if ok, err := svc.RevokeMySession(ctx, other.ID, remaining[0].ID); err != nil || ok {
		t.Fatalf("越权注销应失败: %v, %v", ok, err)
	}
}
