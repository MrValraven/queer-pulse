import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { act, renderHook, waitFor } from "@testing-library/react";
import type { ReactNode } from "react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { ApiError } from "../api/client";
import {
  FAKE_DEMO,
  FAKE_DENIED,
  FAKE_PENDING,
  fakeMeKey,
  makeFakeArea,
  type FakeRead,
} from "./grantedAreaTestFixtures";
import { useGrantedArea } from "./useGrantedArea";

const mocks = vi.hoisted(() => ({
  isDemo: false,
  isLoggedIn: true,
  isChecking: false,
  isAccessOff: false,
  readMe: vi.fn<() => Promise<FakeRead>>(),
}));

vi.mock("../../app/providers/DemoModeProvider", () => ({
  useDemoMode: () => ({ demoMode: mocks.isDemo }),
}));
vi.mock("../../app/providers/authContext", () => ({
  useAuth: () => ({
    loggedIn: mocks.isLoggedIn,
    checking: mocks.isChecking,
    user: mocks.isLoggedIn ? { id: "user-1" } : null,
  }),
}));

const unusedRequest = {
  create: () => Promise.reject(new Error("not used here")),
  cancel: () => Promise.resolve(),
};

/** Reads 410 as a denial. */
const strictArea = makeFakeArea({
  name: "strict",
  denialStatuses: new Set([401, 403, 404, 410]),
  readMe: () => mocks.readMe(),
  isAccessOff: () => mocks.isAccessOff,
  ...unusedRequest,
}).area;

/** Reads 410 as a read failure. */
const lenientArea = makeFakeArea({
  name: "lenient",
  denialStatuses: new Set([401, 403, 404]),
  readMe: () => mocks.readMe(),
  isAccessOff: () => mocks.isAccessOff,
  ...unusedRequest,
}).area;

function newClient() {
  return new QueryClient({ defaultOptions: { queries: { retry: false } } });
}

function wrapperFor(client: QueryClient) {
  return function Wrapper({ children }: { children: ReactNode }) {
    return (
      <QueryClientProvider client={client}>{children}</QueryClientProvider>
    );
  };
}

beforeEach(() => {
  mocks.isDemo = false;
  mocks.isLoggedIn = true;
  mocks.isChecking = false;
  mocks.isAccessOff = false;
  mocks.readMe.mockReset();
});

describe("useGrantedArea", () => {
  it("is pending while the me read is in flight", () => {
    mocks.readMe.mockReturnValue(new Promise(() => {}));
    const { result } = renderHook(() => useGrantedArea(strictArea), {
      wrapper: wrapperFor(newClient()),
    });
    expect(result.current).toBe(FAKE_PENDING);
  });

  it("maps a landed read through the area's granted view", async () => {
    mocks.readMe.mockResolvedValue({
      hasAccess: true,
      hasPendingRequest: false,
      label: "member",
    });
    const { result } = renderHook(() => useGrantedArea(strictArea), {
      wrapper: wrapperFor(newClient()),
    });
    await waitFor(() =>
      expect(result.current).toEqual({ kind: "granted", detail: "member" }),
    );
  });

  it("lets each area decide whether a status is a denial", async () => {
    mocks.readMe.mockRejectedValue(new ApiError(410, "gone"));
    const { result: strict } = renderHook(() => useGrantedArea(strictArea), {
      wrapper: wrapperFor(newClient()),
    });
    const { result: lenient } = renderHook(() => useGrantedArea(lenientArea), {
      wrapper: wrapperFor(newClient()),
    });
    await waitFor(() => expect(strict.current).toBe(FAKE_DENIED));
    await waitFor(() =>
      expect(lenient.current).toEqual({ kind: "readFailed", detail: "410" }),
    );
  });

  it("holds the settled failure while a retry runs", async () => {
    mocks.readMe.mockRejectedValueOnce(new ApiError(503, "down"));
    const client = newClient();
    const { result } = renderHook(() => useGrantedArea(strictArea), {
      wrapper: wrapperFor(client),
    });
    await waitFor(() =>
      expect(result.current).toEqual({ kind: "readFailed", detail: "503" }),
    );
    mocks.readMe.mockReturnValue(new Promise(() => {}));
    const meKey = fakeMeKey("strict", false, "user-1");
    act(() => {
      void client.refetchQueries({ queryKey: meKey });
    });
    await waitFor(() =>
      expect(client.getQueryState(meKey)?.fetchStatus).toBe("fetching"),
    );
    expect(client.getQueryState(meKey)?.error).toBeNull();
    expect(result.current).toEqual({ kind: "readFailed", detail: "503" });
  });

  it("grants every demo visitor without a read", () => {
    mocks.isDemo = true;
    const { result } = renderHook(() => useGrantedArea(strictArea), {
      wrapper: wrapperFor(newClient()),
    });
    expect(result.current).toBe(FAKE_DEMO);
    expect(mocks.readMe).not.toHaveBeenCalled();
  });

  it("denies in demo while the area's switch is off", () => {
    mocks.isDemo = true;
    mocks.isAccessOff = true;
    const { result } = renderHook(() => useGrantedArea(strictArea), {
      wrapper: wrapperFor(newClient()),
    });
    expect(result.current).toBe(FAKE_DENIED);
    expect(mocks.readMe).not.toHaveBeenCalled();
  });

  it("denies a signed-out visitor without a read", () => {
    mocks.isLoggedIn = false;
    const { result } = renderHook(() => useGrantedArea(strictArea), {
      wrapper: wrapperFor(newClient()),
    });
    expect(result.current).toBe(FAKE_DENIED);
    expect(mocks.readMe).not.toHaveBeenCalled();
  });

  it("is pending while the session check runs", () => {
    mocks.isChecking = true;
    const { result } = renderHook(() => useGrantedArea(strictArea), {
      wrapper: wrapperFor(newClient()),
    });
    expect(result.current).toBe(FAKE_PENDING);
    expect(mocks.readMe).not.toHaveBeenCalled();
  });

  it("marks the me read silent so a blip raises no toast", async () => {
    mocks.readMe.mockResolvedValue({
      hasAccess: false,
      hasPendingRequest: false,
      label: "member",
    });
    const client = newClient();
    const { result } = renderHook(() => useGrantedArea(strictArea), {
      wrapper: wrapperFor(client),
    });
    await waitFor(() => expect(result.current).toBe(FAKE_DENIED));
    const query = client
      .getQueryCache()
      .find({ queryKey: fakeMeKey("strict", false, "user-1") });
    expect(query?.meta?.silentError).toBe(true);
  });
});
