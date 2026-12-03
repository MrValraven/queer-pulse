import { act, renderHook, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import {
  isLogoutPending,
  markLogoutPending,
  readLogoutPending,
} from "../../shared/api/pendingLogout";
import { useCrossTabSignOut, useSignOut } from "./useSignOut";

// SEC-154: a live sign-out marks the logout pending before the request goes
// out and clears it only on the server's 2xx. SEC-129: it tells the other
// tabs, and a tab that hears another one sign out signs itself out locally
// with no logout request of its own.

const mocks = vi.hoisted(() => ({
  postLogout: vi.fn(),
  wipeMemberLocalData: vi.fn(),
  wipeMemberSessionCaches: vi.fn(),
  announceSignedOut: vi.fn(),
  crossTabListeners: [] as Array<() => void>,
  markerAtLogout: [] as boolean[],
}));

vi.mock("../../features/auth/api/auth.api", () => ({
  postLogout: mocks.postLogout,
}));
vi.mock("../../features/push/detachPushOnSignOut", () => ({
  logoutAndDetachPush: (logout: () => Promise<unknown>) => logout(),
}));
vi.mock("./wipeMemberLocalData", () => ({
  wipeMemberLocalData: mocks.wipeMemberLocalData,
  wipeMemberSessionCaches: mocks.wipeMemberSessionCaches,
}));
vi.mock("./crossTabSignOut", () => ({
  announceSignedOut: mocks.announceSignedOut,
  subscribeToCrossTabSignOut: (listener: () => void) => {
    mocks.crossTabListeners.push(listener);
    return () => {
      mocks.crossTabListeners = mocks.crossTabListeners.filter(
        (registered) => registered !== listener,
      );
    };
  },
}));

function signOutInput(demoMode: boolean) {
  return {
    demoMode,
    memberId: demoMode ? null : "member-1",
    sessionId: demoMode ? null : "session-1",
    setPreparing: vi.fn(),
    setLoggedIn: vi.fn(),
    setUser: vi.fn(),
  };
}

beforeEach(() => {
  mocks.postLogout.mockReset();
  mocks.wipeMemberLocalData.mockReset();
  mocks.wipeMemberSessionCaches.mockReset();
  mocks.announceSignedOut.mockReset();
  mocks.crossTabListeners = [];
  mocks.markerAtLogout = [];
  mocks.postLogout.mockImplementation(() => {
    mocks.markerAtLogout.push(isLogoutPending());
    return Promise.resolve({ ok: true });
  });
});

afterEach(() => {
  window.localStorage.clear();
});

describe("useSignOut (live)", () => {
  it("marks the logout pending before the request and clears it on a 2xx", async () => {
    const input = signOutInput(false);
    const { result } = renderHook(() => useSignOut(input));

    act(() => result.current());

    expect(mocks.markerAtLogout).toEqual([true]);
    await waitFor(() => expect(isLogoutPending()).toBe(false));
    expect(input.setLoggedIn).toHaveBeenCalledWith(false);
    expect(input.setUser).toHaveBeenCalledWith(null);
    expect(mocks.wipeMemberLocalData).toHaveBeenCalledWith("member-1");
    expect(mocks.wipeMemberSessionCaches).toHaveBeenCalledTimes(1);
  });

  it("binds the marker and the logout to the signed-in session (ENG-741)", async () => {
    mocks.postLogout.mockImplementation(() => {
      mocks.markerAtLogout.push(readLogoutPending()?.sessionId === "session-1");
      return Promise.resolve({ ok: false, status: 503, code: null });
    });
    const { result } = renderHook(() => useSignOut(signOutInput(false)));

    act(() => result.current());

    await waitFor(() => expect(mocks.postLogout).toHaveBeenCalledTimes(1));
    expect(mocks.postLogout).toHaveBeenCalledWith(undefined, "session-1");
    expect(mocks.markerAtLogout).toEqual([true]);
    await Promise.resolve();
    expect(readLogoutPending()).toEqual({ sessionId: "session-1" });
  });

  it("keeps the marker when the logout fails", async () => {
    mocks.postLogout.mockResolvedValue({ ok: false, status: 503, code: null });
    const { result } = renderHook(() => useSignOut(signOutInput(false)));

    act(() => result.current());

    await waitFor(() => expect(mocks.postLogout).toHaveBeenCalledTimes(1));
    await Promise.resolve();
    expect(isLogoutPending()).toBe(true);
  });

  it("a late 2xx keeps the marker a later sign-out wrote for another session (ENG-749)", async () => {
    let answerLogout: (result: { ok: true }) => void = () => {};
    mocks.postLogout.mockImplementation(
      () =>
        new Promise((resolve) => {
          answerLogout = resolve;
        }),
    );
    const { result } = renderHook(() => useSignOut(signOutInput(false)));

    act(() => result.current());
    await waitFor(() => expect(mocks.postLogout).toHaveBeenCalledTimes(1));
    markLogoutPending("session-2");
    answerLogout({ ok: true });
    await Promise.resolve();
    await Promise.resolve();

    expect(readLogoutPending()).toEqual({ sessionId: "session-2" });
  });

  it("tells the other tabs", () => {
    const { result } = renderHook(() => useSignOut(signOutInput(false)));

    act(() => result.current());

    expect(mocks.announceSignedOut).toHaveBeenCalledTimes(1);
  });
});

describe("useSignOut (demo)", () => {
  it("never touches the marker, the network or the other tabs", () => {
    const { result } = renderHook(() => useSignOut(signOutInput(true)));

    act(() => result.current());

    expect(isLogoutPending()).toBe(false);
    expect(mocks.postLogout).not.toHaveBeenCalled();
    expect(mocks.announceSignedOut).not.toHaveBeenCalled();
    expect(mocks.wipeMemberLocalData).toHaveBeenCalledWith("demo");
  });
});

describe("useCrossTabSignOut", () => {
  it("signs this tab out locally with no logout request when another tab signs out", () => {
    markLogoutPending("session-1");
    const input = signOutInput(false);
    renderHook(() => useCrossTabSignOut(input));

    act(() => {
      for (const listener of mocks.crossTabListeners) listener();
    });

    expect(input.setLoggedIn).toHaveBeenCalledWith(false);
    expect(input.setUser).toHaveBeenCalledWith(null);
    expect(mocks.wipeMemberLocalData).toHaveBeenCalledWith("member-1");
    expect(mocks.wipeMemberSessionCaches).toHaveBeenCalledTimes(1);
    expect(mocks.postLogout).not.toHaveBeenCalled();
    expect(mocks.announceSignedOut).not.toHaveBeenCalled();
    // The sending tab owns the marker; this tab leaves it alone.
    expect(isLogoutPending()).toBe(true);
  });

  it("does not listen in demo mode", () => {
    renderHook(() => useCrossTabSignOut(signOutInput(true)));

    expect(mocks.crossTabListeners).toHaveLength(0);
  });

  it("stops listening on unmount", () => {
    const { unmount } = renderHook(() =>
      useCrossTabSignOut(signOutInput(false)),
    );

    unmount();

    expect(mocks.crossTabListeners).toHaveLength(0);
  });
});
