import { afterEach, describe, expect, it } from "vitest";
import {
  LOGOUT_PENDING_KEY,
  clearLogoutPending,
  isLogoutPending,
  markLogoutPending,
  settleLogoutPending,
} from "./pendingLogout";

afterEach(() => {
  window.localStorage.clear();
});

describe("pending-logout marker", () => {
  it("is absent until a sign-out marks it", () => {
    expect(isLogoutPending()).toBe(false);
    markLogoutPending();
    expect(isLogoutPending()).toBe(true);
    expect(window.localStorage.getItem(LOGOUT_PENDING_KEY)).not.toBeNull();
  });

  it("is forgotten once cleared", () => {
    markLogoutPending();
    clearLogoutPending();
    expect(isLogoutPending()).toBe(false);
  });

  it("clears on a confirmed logout", () => {
    markLogoutPending();
    settleLogoutPending({ ok: true });
    expect(isLogoutPending()).toBe(false);
  });

  it("stays after a refused logout", () => {
    markLogoutPending();
    settleLogoutPending({ ok: false, status: 503, code: null });
    expect(isLogoutPending()).toBe(true);
  });

  it("stays after a logout that got no answer", () => {
    markLogoutPending();
    settleLogoutPending({ ok: false, status: null, code: null });
    expect(isLogoutPending()).toBe(true);
  });
});
