import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { renderHook, waitFor } from "@testing-library/react";
import type { ReactNode } from "react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { ApiError } from "../../../shared/api/client";
import { DEMO_STUDIO_ACCESS_STORAGE_KEY } from "./studioDemoAccessSwitch";
import { useStudioAccess } from "./useStudioAccess";

// Pins how Studio reads a failed GET /studio/me, status by status, before the
// access read moves behind `useGrantedArea`. A denial shows the teaser; a
// read failure shows the access error with its reason. Since F11 the split
// between denial and read failure matches Cinema status for status (see
// `useCinemaAccess.denial.test.tsx`): a 410 is a read failure in both. Studio
// names the reason; Cinema keeps the raw error.

const getStudioMe = vi.fn<() => Promise<unknown>>();

vi.mock("../../../app/providers/DemoModeProvider", () => ({
  useDemoMode: () => ({ demoMode: false }),
}));
vi.mock("../../../app/providers/authContext", () => ({
  useAuth: () => ({ loggedIn: true, checking: false, user: { id: "user-1" } }),
}));
vi.mock("./studio.api", () => ({ getStudioMe: () => getStudioMe() }));

function wrapper({ children }: { children: ReactNode }) {
  const client = new QueryClient({
    defaultOptions: { queries: { retry: false } },
  });
  return <QueryClientProvider client={client}>{children}</QueryClientProvider>;
}

function timeoutAbort(): Error {
  const error = new Error("signal timed out");
  error.name = "TimeoutError";
  return error;
}

const RESTRICTED_BODY = { code: "ACCOUNT_RESTRICTED" };

interface DenialCase {
  label: string;
  makeError: () => unknown;
}

const DENIAL_CASES: DenialCase[] = [
  { label: "401", makeError: () => new ApiError(401, "x") },
  { label: "403", makeError: () => new ApiError(403, "x") },
  {
    label: "403 ACCOUNT_RESTRICTED",
    makeError: () => new ApiError(403, "x", RESTRICTED_BODY),
  },
  { label: "404", makeError: () => new ApiError(404, "x") },
];

interface ReadFailureCase extends DenialCase {
  reason: string;
}

const READ_FAILURE_CASES: ReadFailureCase[] = [
  { label: "400", makeError: () => new ApiError(400, "x"), reason: "unknown" },
  { label: "408", makeError: () => new ApiError(408, "x"), reason: "timeout" },
  { label: "409", makeError: () => new ApiError(409, "x"), reason: "unknown" },
  {
    label: "410",
    makeError: () => new ApiError(410, "x"),
    reason: "notFound",
  },
  { label: "422", makeError: () => new ApiError(422, "x"), reason: "unknown" },
  {
    label: "429",
    makeError: () => new ApiError(429, "x"),
    reason: "rateLimited",
  },
  { label: "500", makeError: () => new ApiError(500, "x"), reason: "server" },
  { label: "503", makeError: () => new ApiError(503, "x"), reason: "server" },
  {
    label: "a fetch TypeError",
    makeError: () => new TypeError("Failed to fetch"),
    reason: "unreachable",
  },
  { label: "a deadline abort", makeError: timeoutAbort, reason: "timeout" },
  {
    label: "a plain Error",
    makeError: () => new Error("boom"),
    reason: "unknown",
  },
];

beforeEach(() => {
  getStudioMe.mockReset();
  window.localStorage.removeItem(DEMO_STUDIO_ACCESS_STORAGE_KEY);
  window.history.replaceState(null, "", "/");
});

afterEach(() => {
  vi.restoreAllMocks();
});

describe("useStudioAccess failed read (pinned per status)", () => {
  it.each(DENIAL_CASES)("reads $label as a plain denial", async (testCase) => {
    getStudioMe.mockRejectedValue(testCase.makeError());
    const { result } = renderHook(() => useStudioAccess(), { wrapper });
    await waitFor(() => expect(getStudioMe).toHaveBeenCalledTimes(1));
    await waitFor(() => expect(result.current.status).toBe("denied"));
    expect(result.current).toMatchObject({
      hasAccess: false,
      isPending: false,
      isReadFailed: false,
      reason: null,
    });
  });

  it.each(READ_FAILURE_CASES)(
    "reads $label as a read failure with reason $reason",
    async (testCase) => {
      getStudioMe.mockRejectedValue(testCase.makeError());
      const { result } = renderHook(() => useStudioAccess(), { wrapper });
      await waitFor(() => expect(result.current.isReadFailed).toBe(true));
      expect(result.current).toMatchObject({
        status: "denied",
        hasAccess: false,
        isPending: false,
        reason: testCase.reason,
      });
    },
  );

  it("reads a fetch TypeError on an offline device as offline", async () => {
    vi.spyOn(navigator, "onLine", "get").mockReturnValue(false);
    getStudioMe.mockRejectedValue(new TypeError("Failed to fetch"));
    const { result } = renderHook(() => useStudioAccess(), { wrapper });
    await waitFor(() => expect(result.current.isReadFailed).toBe(true));
    expect(result.current.reason).toBe("offline");
  });

  it("reads a 410 as a read failure while a 404 stays a denial", async () => {
    getStudioMe.mockRejectedValue(new ApiError(410, "x"));
    const gone = renderHook(() => useStudioAccess(), { wrapper });
    await waitFor(() => expect(gone.result.current.isReadFailed).toBe(true));
    expect(gone.result.current).toMatchObject({
      status: "denied",
      reason: "notFound",
    });
    gone.unmount();

    getStudioMe.mockReset();
    getStudioMe.mockRejectedValue(new ApiError(404, "x"));
    const missing = renderHook(() => useStudioAccess(), { wrapper });
    await waitFor(() => expect(getStudioMe).toHaveBeenCalledTimes(1));
    await waitFor(() => expect(missing.result.current.status).toBe("denied"));
    expect(missing.result.current).toMatchObject({
      isReadFailed: false,
      reason: null,
    });
  });

  it("keeps a real 403 a denial on an offline device", async () => {
    vi.spyOn(navigator, "onLine", "get").mockReturnValue(false);
    getStudioMe.mockRejectedValue(new ApiError(403, "x"));
    const { result } = renderHook(() => useStudioAccess(), { wrapper });
    await waitFor(() => expect(getStudioMe).toHaveBeenCalledTimes(1));
    await waitFor(() => expect(result.current.status).toBe("denied"));
    expect(result.current.isReadFailed).toBe(false);
  });
});
