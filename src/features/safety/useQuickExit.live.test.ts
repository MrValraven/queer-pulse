import {
  afterEach,
  beforeEach,
  describe,
  expect,
  it,
  vi,
  type Mock,
} from "vitest";
import type { UnversionedPostResult } from "../../shared/api/client";
import {
  isLogoutPending,
  readLogoutPending,
} from "../../shared/api/pendingLogout";

/**
 * Quick Exit in live mode (SEC-48): the logout always goes out, with this
 * device's push endpoint, the persisted messaging cache is purged and marked
 * for the next launch, and the exit happens even when a wipe step throws.
 * The network and storage edges are mocked; `leaveNow` itself is real.
 * SEC-154: the pending-logout marker is set before the logout goes out and
 * cleared only on a 2xx, and nothing waits on that answer before the exit.
 * SEC-129: the other tabs are told.
 */
interface QuickExitLiveMocks {
  postLogout: Mock<
    (
      pushEndpoint?: string,
      sessionId?: string | null,
    ) => Promise<UnversionedPostResult>
  >;
  setSessionState: Mock<(next: string) => void>;
  purgeMessagingCache: Mock<() => Promise<void>>;
  markQuickExitPending: Mock<() => void>;
  wipeMemberLocalData: Mock<(scopeId: string | null) => void>;
  logoutAndDetachPush: Mock<
    (
      logout: () => Promise<UnversionedPostResult>,
    ) => Promise<UnversionedPostResult>
  >;
  announceSignedOut: Mock<() => void>;
  isMarkerSetAtLogout: boolean[];
}

const mocks = vi.hoisted<QuickExitLiveMocks>(() => ({
  postLogout: vi.fn(() => Promise.resolve({ ok: true as const })),
  setSessionState: vi.fn(),
  purgeMessagingCache: vi.fn(() => Promise.resolve()),
  markQuickExitPending: vi.fn(),
  wipeMemberLocalData: vi.fn(),
  logoutAndDetachPush: vi.fn(() => Promise.resolve({ ok: true as const })),
  announceSignedOut: vi.fn(),
  isMarkerSetAtLogout: [],
}));

vi.mock("../../app/providers/crossTabSignOut", () => ({
  announceSignedOut: mocks.announceSignedOut,
}));

vi.mock("../auth/api/auth.api", async (importOriginal) => ({
  ...(await importOriginal<typeof import("../auth/api/auth.api")>()),
  postLogout: mocks.postLogout,
}));
vi.mock("../push/push.api", async (importOriginal) => ({
  ...(await importOriginal<typeof import("../push/push.api")>()),
  readThisDevicePushEndpoint: () => "https://push.example/device-1",
}));
vi.mock("../push/detachPushOnSignOut", () => ({
  logoutAndDetachPush: mocks.logoutAndDetachPush,
}));
vi.mock("../../shared/api/client", async (importOriginal) => ({
  ...(await importOriginal<typeof import("../../shared/api/client")>()),
  setSessionState: mocks.setSessionState,
}));
vi.mock(
  "../../shared/api/queryPersistence/messagingCachePersistence",
  async (importOriginal) => ({
    ...(await importOriginal<
      typeof import("../../shared/api/queryPersistence/messagingCachePersistence")
    >()),
    markQuickExitPending: mocks.markQuickExitPending,
  }),
);
vi.mock("../../app/providers/wipeMemberLocalData", () => ({
  // The real runEach's contract: every step runs, a throw stops none.
  runEach: (steps: Record<string, () => void>) => {
    for (const run of Object.values(steps)) {
      try {
        run();
      } catch {
        // The real one logs the step name here.
      }
    }
  },
  wipeMemberLocalData: mocks.wipeMemberLocalData,
  wipeEveryScopeMessagingDrafts: vi.fn(),
  wipeMemberSessionCaches: () => {
    void mocks.purgeMessagingCache();
  },
}));

import { leaveNow, stopQuickExitStillHereWatchForTests } from "./useQuickExit";

const SAFE_DESTINATION = "https://www.google.com";
const realLocation = window.location;

function spyOnReplace() {
  const replace = vi.fn();
  Object.defineProperty(window, "location", {
    configurable: true,
    writable: true,
    value: { ...realLocation, replace },
  });
  return replace;
}

beforeEach(() => {
  mocks.postLogout.mockReset();
  mocks.isMarkerSetAtLogout = [];
  mocks.postLogout.mockImplementation(() => {
    mocks.isMarkerSetAtLogout.push(isLogoutPending());
    return Promise.resolve({ ok: true });
  });
  mocks.announceSignedOut.mockClear();
  mocks.setSessionState.mockClear();
  mocks.purgeMessagingCache.mockClear();
  mocks.markQuickExitPending.mockClear();
  mocks.wipeMemberLocalData.mockClear();
  mocks.logoutAndDetachPush.mockClear();
});

afterEach(() => {
  window.localStorage.clear();
  stopQuickExitStillHereWatchForTests();
  Object.defineProperty(window, "location", {
    configurable: true,
    writable: true,
    value: realLocation,
  });
});

/** A confirmed live member whose session `GET /auth/me` named. */
const SIGNED_IN = {
  demoMode: false,
  isSignedIn: true,
  memberId: "m-1",
  sessionId: "session-1",
};

describe("leaveNow in live mode", () => {
  it("logs out with this device's push endpoint even while the session is unconfirmed", () => {
    const replace = spyOnReplace();

    leaveNow(
      { demoMode: false, isSignedIn: false, memberId: null, sessionId: null },
      vi.fn(),
    );

    expect(mocks.postLogout).toHaveBeenCalledWith(
      "https://push.example/device-1",
      null,
    );
    // No session known, so the marker is unbound.
    expect(readLogoutPending()).toEqual({ sessionId: null });
    expect(mocks.setSessionState).toHaveBeenCalledWith("none");
    expect(mocks.purgeMessagingCache).toHaveBeenCalled();
    expect(mocks.markQuickExitPending).toHaveBeenCalled();
    expect(replace).toHaveBeenCalledWith(SAFE_DESTINATION);
  });

  it("binds the marker and the logout to the signed-in session (ENG-741)", () => {
    spyOnReplace();
    mocks.postLogout.mockImplementation(
      () => new Promise<UnversionedPostResult>(() => undefined),
    );

    leaveNow(SIGNED_IN, vi.fn());

    expect(mocks.postLogout).toHaveBeenCalledWith(
      "https://push.example/device-1",
      "session-1",
    );
    expect(readLogoutPending()).toEqual({ sessionId: "session-1" });
  });

  it("marks the logout pending before it goes out and clears it on a 2xx", async () => {
    spyOnReplace();

    leaveNow(SIGNED_IN, vi.fn());

    expect(mocks.isMarkerSetAtLogout).toEqual([true]);
    await vi.waitFor(() => expect(isLogoutPending()).toBe(false));
  });

  it("leaves at once and keeps the marker while the logout has not landed", () => {
    const replace = spyOnReplace();
    mocks.postLogout.mockImplementation(
      () => new Promise<UnversionedPostResult>(() => undefined),
    );

    leaveNow(SIGNED_IN, vi.fn());

    expect(replace).toHaveBeenCalledWith(SAFE_DESTINATION);
    expect(isLogoutPending()).toBe(true);
  });

  it("keeps the marker when the logout fails", async () => {
    spyOnReplace();
    mocks.postLogout.mockResolvedValue({ ok: false, status: 503, code: null });

    leaveNow(SIGNED_IN, vi.fn());
    await Promise.resolve();
    await Promise.resolve();

    expect(isLogoutPending()).toBe(true);
  });

  it("tells the other tabs of the app", () => {
    spyOnReplace();

    leaveNow(SIGNED_IN, vi.fn());

    expect(mocks.announceSignedOut).toHaveBeenCalledTimes(1);
  });

  it("signs out before the wipe and still leaves when a wipe step throws", () => {
    const replace = spyOnReplace();
    mocks.wipeMemberLocalData.mockImplementationOnce(() => {
      throw new Error("storage blocked");
    });

    leaveNow(SIGNED_IN, vi.fn());

    expect(mocks.postLogout).toHaveBeenCalledTimes(1);
    expect(mocks.postLogout.mock.invocationCallOrder[0]).toBeLessThan(
      mocks.wipeMemberLocalData.mock.invocationCallOrder[0] ?? 0,
    );
    expect(mocks.purgeMessagingCache).toHaveBeenCalled();
    expect(replace).toHaveBeenCalledWith(SAFE_DESTINATION);
  });

  it("runs the fallback when Back restores the page from the cache", () => {
    spyOnReplace();
    const onStillHere = vi.fn();

    leaveNow(SIGNED_IN, onStillHere);
    window.dispatchEvent(
      new PageTransitionEvent("pageshow", { persisted: true }),
    );

    expect(onStillHere).toHaveBeenCalledTimes(1);
  });

  it("ignores a pageshow that is no cache restore", () => {
    spyOnReplace();
    const onStillHere = vi.fn();

    leaveNow(SIGNED_IN, onStillHere);
    window.dispatchEvent(
      new PageTransitionEvent("pageshow", { persisted: false }),
    );

    expect(onStillHere).not.toHaveBeenCalled();
  });

  it("signs the tab out locally when the page is still here four seconds later", () => {
    vi.useFakeTimers();
    try {
      spyOnReplace();
      const onStillHere = vi.fn();

      leaveNow(SIGNED_IN, onStillHere);
      expect(onStillHere).not.toHaveBeenCalled();
      // A slow redirect still pending after one second keeps its way out.
      vi.advanceTimersByTime(1_000);
      expect(onStillHere).not.toHaveBeenCalled();
      vi.advanceTimersByTime(3_000);

      expect(onStillHere).toHaveBeenCalledTimes(1);
    } finally {
      vi.useRealTimers();
    }
  });
});
