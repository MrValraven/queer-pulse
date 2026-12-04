import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { renderHook, waitFor } from "@testing-library/react";
import type { ReactNode } from "react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { ApiError } from "../../../shared/api/client";
import { DEMO_CINEMA_ACCESS_STORAGE_KEY } from "./cinemaDemoAccessSwitch";
import { useCinemaAccess } from "./useCinemaAccess";

// Pins how Cinema reads a failed GET /cinema/me, status by status, before the
// access read moves behind `useGrantedArea`. A denial shows the teaser; a
// read failure shows the access error with the raw `readError`. Studio
// answers some of these differently (410 above all, see
// `useStudioAccess.denial.test.tsx`); each area keeps its own answer.

const getCinemaMe = vi.fn<() => Promise<unknown>>();

vi.mock("../../../app/providers/DemoModeProvider", () => ({
  useDemoMode: () => ({ demoMode: false }),
}));
vi.mock("../../../app/providers/authContext", () => ({
  useAuth: () => ({ loggedIn: true, checking: false, user: { id: "user-1" } }),
}));
vi.mock("./cinemaAccess.api", () => ({ getCinemaMe: () => getCinemaMe() }));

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

interface FailedReadCase {
  label: string;
  makeError: () => unknown;
}

const DENIAL_CASES: FailedReadCase[] = [
  { label: "401", makeError: () => new ApiError(401, "x") },
  { label: "403", makeError: () => new ApiError(403, "x") },
  {
    label: "403 ACCOUNT_RESTRICTED",
    makeError: () => new ApiError(403, "x", { code: "ACCOUNT_RESTRICTED" }),
  },
  { label: "404", makeError: () => new ApiError(404, "x") },
];

const READ_FAILURE_CASES: FailedReadCase[] = [
  { label: "400", makeError: () => new ApiError(400, "x") },
  { label: "408", makeError: () => new ApiError(408, "x") },
  { label: "409", makeError: () => new ApiError(409, "x") },
  { label: "410", makeError: () => new ApiError(410, "x") },
  { label: "422", makeError: () => new ApiError(422, "x") },
  { label: "429", makeError: () => new ApiError(429, "x") },
  { label: "500", makeError: () => new ApiError(500, "x") },
  { label: "503", makeError: () => new ApiError(503, "x") },
  {
    label: "a fetch TypeError",
    makeError: () => new TypeError("Failed to fetch"),
  },
  { label: "a deadline abort", makeError: timeoutAbort },
  { label: "a plain Error", makeError: () => new Error("boom") },
];

beforeEach(() => {
  getCinemaMe.mockReset();
  window.localStorage.removeItem(DEMO_CINEMA_ACCESS_STORAGE_KEY);
  window.history.replaceState(null, "", "/");
});

afterEach(() => {
  vi.restoreAllMocks();
});

describe("useCinemaAccess failed read (pinned per status)", () => {
  it.each(DENIAL_CASES)("reads $label as a plain denial", async (testCase) => {
    getCinemaMe.mockRejectedValue(testCase.makeError());
    const { result } = renderHook(() => useCinemaAccess(), { wrapper });
    await waitFor(() => expect(getCinemaMe).toHaveBeenCalledTimes(1));
    await waitFor(() => expect(result.current.status).toBe("denied"));
    expect(result.current).toMatchObject({
      hasAccess: false,
      isPending: false,
      isReadFailed: false,
      readError: null,
      canManage: false,
    });
  });

  it.each(READ_FAILURE_CASES)(
    "reads $label as a read failure carrying the raw error",
    async (testCase) => {
      const error = testCase.makeError();
      getCinemaMe.mockRejectedValue(error);
      const { result } = renderHook(() => useCinemaAccess(), { wrapper });
      await waitFor(() => expect(result.current.isReadFailed).toBe(true));
      expect(result.current).toMatchObject({
        status: "denied",
        hasAccess: false,
        isPending: false,
        canManage: false,
      });
      expect(result.current.readError).toBe(error);
    },
  );

  it("keeps a fetch TypeError a read failure on an offline device", async () => {
    vi.spyOn(navigator, "onLine", "get").mockReturnValue(false);
    const error = new TypeError("Failed to fetch");
    getCinemaMe.mockRejectedValue(error);
    const { result } = renderHook(() => useCinemaAccess(), { wrapper });
    await waitFor(() => expect(result.current.isReadFailed).toBe(true));
    expect(result.current.readError).toBe(error);
  });
});
