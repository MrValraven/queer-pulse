import { afterEach, describe, expect, it } from "vitest";
import {
  LOGOUT_PENDING_KEY,
  clearLogoutPending,
  clearLogoutPendingFor,
  clearUnboundLogoutPending,
  isLogoutPending,
  markLogoutPending,
  readLogoutPending,
  readLogoutPendingMark,
  settleLogoutPending,
} from "./pendingLogout";

afterEach(() => {
  window.localStorage.clear();
});

describe("pending-logout marker", () => {
  it("is absent until a sign-out marks it", () => {
    expect(isLogoutPending()).toBe(false);
    expect(readLogoutPending()).toBeNull();
    markLogoutPending("session-1");
    expect(isLogoutPending()).toBe(true);
    expect(window.localStorage.getItem(LOGOUT_PENDING_KEY)).not.toBeNull();
  });

  it("is forgotten once cleared", () => {
    markLogoutPending("session-1");
    clearLogoutPending();
    expect(isLogoutPending()).toBe(false);
  });

  it("clears on a confirmed logout", () => {
    const logoutMark = markLogoutPending("session-1");
    settleLogoutPending({ ok: true }, logoutMark);
    expect(isLogoutPending()).toBe(false);
  });

  it("stays after a refused logout", () => {
    const logoutMark = markLogoutPending("session-1");
    settleLogoutPending({ ok: false, status: 503, code: null }, logoutMark);
    expect(isLogoutPending()).toBe(true);
  });

  it("stays after a logout that got no answer", () => {
    const logoutMark = markLogoutPending("session-1");
    settleLogoutPending({ ok: false, status: null, code: null }, logoutMark);
    expect(isLogoutPending()).toBe(true);
  });
});

describe("a late logout answer settles only its own marker (ENG-749)", () => {
  it("keeps a later sign-out's marker for a different session", () => {
    const earlierMark = markLogoutPending("session-1");
    markLogoutPending("session-2");
    settleLogoutPending({ ok: true }, earlierMark);
    expect(readLogoutPending()).toEqual({ sessionId: "session-2" });
  });

  it("clears a marker naming the same session the logout ended", () => {
    const earlierMark = markLogoutPending("session-1");
    window.localStorage.setItem(
      LOGOUT_PENDING_KEY,
      JSON.stringify({ sessionId: "session-1", markedAt: 42 }),
    );
    settleLogoutPending({ ok: true }, earlierMark);
    expect(isLogoutPending()).toBe(false);
  });

  it("keeps a later unbound marker after a bound logout is confirmed", () => {
    const boundMark = markLogoutPending("session-1");
    markLogoutPending(null);
    settleLogoutPending({ ok: true }, boundMark);
    expect(readLogoutPending()).toEqual({ sessionId: null });
  });

  it("an unbound logout clears only the exact marker it was sent for", () => {
    window.localStorage.setItem(
      LOGOUT_PENDING_KEY,
      JSON.stringify({ sessionId: null, markedAt: 1 }),
    );
    const earlierMark = readLogoutPendingMark();
    window.localStorage.setItem(
      LOGOUT_PENDING_KEY,
      JSON.stringify({ sessionId: null, markedAt: 2 }),
    );
    if (earlierMark === null) throw new Error("expected a stored marker");
    clearLogoutPendingFor(earlierMark);
    expect(readLogoutPendingMark()).toEqual({ sessionId: null, markedAt: 2 });

    clearLogoutPendingFor({ sessionId: null, markedAt: 2 });
    expect(isLogoutPending()).toBe(false);
  });

  it("an unbound retry of an older build's bare timestamp clears it", () => {
    window.localStorage.setItem(LOGOUT_PENDING_KEY, "1733140000000");
    const storedMark = readLogoutPendingMark();
    expect(storedMark).toEqual({ sessionId: null, markedAt: null });
    if (storedMark === null) throw new Error("expected a stored marker");
    clearLogoutPendingFor(storedMark);
    expect(isLogoutPending()).toBe(false);
  });

  it("does nothing when no marker is stored", () => {
    clearLogoutPendingFor({ sessionId: "session-1", markedAt: 1 });
    expect(isLogoutPending()).toBe(false);
  });
});

describe("pending-logout marker bound to a session (ENG-741)", () => {
  it("names the session it means to end", () => {
    markLogoutPending("session-1");
    expect(readLogoutPending()).toEqual({ sessionId: "session-1" });
  });

  it("reads as unbound when no session was known", () => {
    markLogoutPending(null);
    expect(readLogoutPending()).toEqual({ sessionId: null });
  });

  it("reads a bare timestamp from an older build as unbound", () => {
    window.localStorage.setItem(LOGOUT_PENDING_KEY, "1733140000000");
    expect(readLogoutPending()).toEqual({ sessionId: null });
  });

  it("reads an unreadable value as unbound", () => {
    window.localStorage.setItem(LOGOUT_PENDING_KEY, "{not json");
    expect(readLogoutPending()).toEqual({ sessionId: null });
  });

  it("changes its stored value on every sign-out, so other tabs hear it", () => {
    markLogoutPending("session-1");
    const first = window.localStorage.getItem(LOGOUT_PENDING_KEY);
    window.localStorage.setItem(
      LOGOUT_PENDING_KEY,
      JSON.stringify({ sessionId: "session-1", markedAt: 1 }),
    );
    markLogoutPending("session-1");
    expect(window.localStorage.getItem(LOGOUT_PENDING_KEY)).not.toBe(
      JSON.stringify({ sessionId: "session-1", markedAt: 1 }),
    );
    expect(first).not.toBeNull();
  });

  it("a sign-in clears an unbound marker", () => {
    markLogoutPending(null);
    clearUnboundLogoutPending();
    expect(isLogoutPending()).toBe(false);
  });

  it("a sign-in keeps a bound marker", () => {
    markLogoutPending("session-1");
    clearUnboundLogoutPending();
    expect(readLogoutPending()).toEqual({ sessionId: "session-1" });
  });

  it("a sign-in with no marker leaves none", () => {
    clearUnboundLogoutPending();
    expect(isLogoutPending()).toBe(false);
  });
});
