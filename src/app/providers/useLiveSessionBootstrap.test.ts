import { act, renderHook, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { ApiError } from "../../shared/api/client";
import {
  isLogoutPending,
  markLogoutPending,
  readLogoutPending,
} from "../../shared/api/pendingLogout";
import {
  useLiveSessionBootstrap,
  useReconcileSession,
} from "./useLiveSessionBootstrap";

// T11: the member stores go only when the server itself refused the session.
// A struggling backend answering the refresh with a 503 keeps them. SEC-130:
// that confirmed loss also drops the session caches, through
// `wipeAfterConfirmedSessionLoss`.

interface SessionMocks {
  wipeAfterConfirmedSessionLoss: ReturnType<typeof vi.fn>;
  fetchMe: ReturnType<typeof vi.fn>;
  postLogout: ReturnType<typeof vi.fn>;
}

const mocks = vi.hoisted<SessionMocks>(() => ({
  wipeAfterConfirmedSessionLoss: vi.fn(),
  fetchMe: vi.fn(),
  postLogout: vi.fn(),
}));

vi.mock("./wipeMemberLocalData", () => ({
  adoptConfirmedMember: vi.fn(),
  wipeAfterConfirmedSessionLoss: mocks.wipeAfterConfirmedSessionLoss,
  wipeFixedKeyMemberStores: vi.fn(),
}));
vi.mock("../../features/auth/api/auth.api", () => ({
  bootstrapCsrf: vi.fn(() => Promise.resolve()),
  fetchMe: mocks.fetchMe,
  postLogout: mocks.postLogout,
}));

/** Answers every `POST /auth/refresh` with `status`. */
function stubRefreshStatus(status: number): void {
  vi.stubGlobal(
    "fetch",
    vi.fn(() =>
      Promise.resolve({
        ok: status >= 200 && status < 300,
        status,
        statusText: "",
        json: () => Promise.resolve({}),
        text: () => Promise.resolve("{}"),
      } as unknown as Response),
    ),
  );
}

function renderReconcile() {
  return renderHook(() =>
    useReconcileSession({
      hasEverLoggedIn: () => true,
      markEverLoggedIn: vi.fn(),
      setUser: vi.fn(),
      setLoggedIn: vi.fn(),
      setAuthError: vi.fn(),
    }),
  );
}

describe("useReconcileSession wipe rule", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  beforeEach(() => {
    mocks.wipeAfterConfirmedSessionLoss.mockReset();
    mocks.fetchMe.mockReset();
  });

  it("keeps the stores and caches when the refresh is answered with a 503", async () => {
    stubRefreshStatus(503);
    const { result } = renderReconcile();

    await act(() => result.current());

    expect(mocks.wipeAfterConfirmedSessionLoss).not.toHaveBeenCalled();
  });

  it("wipes the stores and caches when the server refuses the refresh with a 401", async () => {
    stubRefreshStatus(401);
    const { result } = renderReconcile();

    await act(() => result.current());

    expect(mocks.wipeAfterConfirmedSessionLoss).toHaveBeenCalledTimes(1);
  });
});

function renderBootstrap() {
  const setters = {
    setUser: vi.fn(),
    setLoggedIn: vi.fn(),
    setChecking: vi.fn(),
    setPreparing: vi.fn(),
    setAuthError: vi.fn(),
  };
  renderHook(() =>
    useLiveSessionBootstrap({
      demoMode: false,
      reconcileSession: vi.fn(() => Promise.resolve()),
      markEverLoggedIn: vi.fn(),
      ...setters,
    }),
  );
  return setters;
}

// SEC-154: a sign-out whose logout never landed is finished on the next
// launch before `/auth/me` is called or trusted.
describe("useLiveSessionBootstrap with a pending logout", () => {
  beforeEach(() => {
    mocks.fetchMe.mockReset();
    mocks.postLogout.mockReset();
    mocks.fetchMe.mockResolvedValue({ id: "member-1" });
  });

  afterEach(() => {
    window.localStorage.clear();
  });

  it("sends the logout, clears the marker and stays signed out without an error", async () => {
    markLogoutPending(null);
    mocks.postLogout.mockResolvedValue({ ok: true });

    const setters = renderBootstrap();

    await waitFor(() =>
      expect(setters.setChecking).toHaveBeenLastCalledWith(false),
    );
    expect(mocks.postLogout).toHaveBeenCalledTimes(1);
    expect(mocks.fetchMe).not.toHaveBeenCalled();
    expect(isLogoutPending()).toBe(false);
    expect(setters.setLoggedIn).toHaveBeenLastCalledWith(false);
    expect(setters.setUser).toHaveBeenLastCalledWith(null);
    const shownErrors = setters.setAuthError.mock.calls.filter(
      ([error]) => error !== null,
    );
    expect(shownErrors).toEqual([]);
  });

  it("keeps the marker and shows the server error when the logout fails", async () => {
    markLogoutPending(null);
    mocks.postLogout.mockResolvedValue({ ok: false, status: 503, code: null });

    const setters = renderBootstrap();

    await waitFor(() =>
      expect(setters.setAuthError).toHaveBeenCalledWith({
        kind: "server",
        status: 503,
      }),
    );
    expect(mocks.fetchMe).not.toHaveBeenCalled();
    expect(isLogoutPending()).toBe(true);
    expect(setters.setLoggedIn).toHaveBeenLastCalledWith(false);
  });

  it("keeps the marker and shows the network error when nothing answered", async () => {
    markLogoutPending(null);
    mocks.postLogout.mockResolvedValue({ ok: false, status: null, code: null });

    const setters = renderBootstrap();

    await waitFor(() =>
      expect(setters.setAuthError).toHaveBeenCalledWith({ kind: "network" }),
    );
    expect(mocks.fetchMe).not.toHaveBeenCalled();
    expect(isLogoutPending()).toBe(true);
  });

  it("sends an unbound logout with no session id", async () => {
    markLogoutPending(null);
    mocks.postLogout.mockResolvedValue({ ok: true });

    const setters = renderBootstrap();

    await waitFor(() =>
      expect(setters.setChecking).toHaveBeenLastCalledWith(false),
    );
    expect(mocks.postLogout).toHaveBeenCalledWith(undefined, null);
  });

  it("loads the member as usual when no logout is pending", async () => {
    const setters = renderBootstrap();

    await waitFor(() => expect(setters.setLoggedIn).toHaveBeenCalledWith(true));
    expect(mocks.postLogout).not.toHaveBeenCalled();
    expect(mocks.fetchMe).toHaveBeenCalledTimes(1);
  });
});

// ENG-741: a pending logout bound to one session can only ever end that
// session, so once the server confirms it the launch loads `/auth/me` as
// usual and keeps a newer session the browser holds.
describe("useLiveSessionBootstrap with a bound pending logout", () => {
  beforeEach(() => {
    mocks.fetchMe.mockReset();
    mocks.postLogout.mockReset();
  });

  afterEach(() => {
    window.localStorage.clear();
  });

  it("ends the named session, then adopts a newer session in the browser", async () => {
    markLogoutPending("old-session");
    mocks.postLogout.mockResolvedValue({ ok: true });
    mocks.fetchMe.mockResolvedValue({ id: "member-1", sessionId: "new" });

    const setters = renderBootstrap();

    await waitFor(() => expect(setters.setLoggedIn).toHaveBeenCalledWith(true));
    expect(mocks.postLogout).toHaveBeenCalledWith(undefined, "old-session");
    expect(mocks.postLogout.mock.invocationCallOrder[0]).toBeLessThan(
      mocks.fetchMe.mock.invocationCallOrder[0] ?? 0,
    );
    expect(isLogoutPending()).toBe(false);
    expect(setters.setChecking).toHaveBeenLastCalledWith(false);
  });

  it("reads as signed out without an error when the ended session was the one held", async () => {
    markLogoutPending("old-session");
    mocks.postLogout.mockResolvedValue({ ok: true });
    mocks.fetchMe.mockRejectedValue(new ApiError(401, "Unauthorized"));

    const setters = renderBootstrap();

    await waitFor(() =>
      expect(setters.setChecking).toHaveBeenLastCalledWith(false),
    );
    expect(mocks.fetchMe).toHaveBeenCalledTimes(1);
    expect(isLogoutPending()).toBe(false);
    expect(setters.setLoggedIn).toHaveBeenLastCalledWith(false);
    const shownErrors = setters.setAuthError.mock.calls.filter(
      ([error]) => error !== null,
    );
    expect(shownErrors).toEqual([]);
  });

  it("keeps the marker, skips /auth/me and shows the server error when the logout fails", async () => {
    markLogoutPending("old-session");
    mocks.postLogout.mockResolvedValue({ ok: false, status: 503, code: null });

    const setters = renderBootstrap();

    await waitFor(() =>
      expect(setters.setAuthError).toHaveBeenCalledWith({
        kind: "server",
        status: 503,
      }),
    );
    expect(mocks.fetchMe).not.toHaveBeenCalled();
    expect(readLogoutPending()).toEqual({ sessionId: "old-session" });
    expect(setters.setLoggedIn).toHaveBeenLastCalledWith(false);
    expect(setters.setChecking).toHaveBeenLastCalledWith(false);
  });
});
