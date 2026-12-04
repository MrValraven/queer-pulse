import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { act, renderHook, waitFor } from "@testing-library/react";
import type { ReactNode } from "react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { ApiError } from "../api/client";
import {
  FAKE_ALREADY_GRANTED_CODE,
  FAKE_EXISTS_CODE,
  fakeMeKey,
  makeFakeArea,
  type FakeAnswer,
  type FakeRead,
  type FakeVariables,
} from "./grantedAreaTestFixtures";
import {
  useCancelGrantedAreaRequest,
  useRequestGrantedArea,
} from "./useGrantedAreaRequest";
import { useGrantedAreaRequestState } from "./useGrantedAreaRequestState";

const mocks = vi.hoisted(() => ({
  isDemo: false,
  isAccessOff: false,
  readMe: vi.fn<() => Promise<FakeRead>>(),
  create: vi.fn<(variables: FakeVariables) => Promise<FakeAnswer>>(),
  cancel: vi.fn<() => Promise<void>>(),
}));

vi.mock("../../app/providers/DemoModeProvider", () => ({
  useDemoMode: () => ({ demoMode: mocks.isDemo }),
}));
vi.mock("../../app/providers/authContext", () => ({
  useAuth: () => ({ loggedIn: true, checking: false, user: { id: "user-1" } }),
}));

const { area, demoStore } = makeFakeArea({
  name: "listed",
  denialStatuses: new Set([401, 403, 404]),
  readMe: () => mocks.readMe(),
  isAccessOff: () => mocks.isAccessOff,
  create: (variables) => mocks.create(variables),
  cancel: () => mocks.cancel(),
});

const MEMBER_WITHOUT_ACCESS: FakeRead = {
  hasAccess: false,
  hasPendingRequest: false,
  label: "member",
};
const ME_KEY = fakeMeKey("listed", false, "user-1");

function newClient() {
  return new QueryClient({ defaultOptions: { queries: { retry: false } } });
}

function renderRequestHooks(client: QueryClient) {
  const wrapper = ({ children }: { children: ReactNode }) => (
    <QueryClientProvider client={client}>{children}</QueryClientProvider>
  );
  return renderHook(
    () => ({
      request: useRequestGrantedArea(area),
      cancel: useCancelGrantedAreaRequest(area),
      state: useGrantedAreaRequestState(area),
    }),
    { wrapper },
  );
}

function apiErrorWithCode(code: string) {
  return new ApiError(409, code, { code });
}

beforeEach(() => {
  mocks.isDemo = false;
  mocks.isAccessOff = false;
  mocks.readMe.mockReset();
  mocks.create.mockReset();
  mocks.cancel.mockReset();
  mocks.readMe.mockResolvedValue(MEMBER_WITHOUT_ACCESS);
  demoStore.resetForTests();
});

describe("granted area request hooks", () => {
  it("stays unknown until the me read answers", () => {
    mocks.readMe.mockReturnValue(new Promise(() => {}));
    const { result } = renderRequestHooks(newClient());
    expect(result.current.state).toEqual({
      isKnown: false,
      hasPendingRequest: false,
      note: null,
    });
  });

  it("patches the cached me read after a request, with no second read", async () => {
    mocks.create.mockResolvedValue({ hasPendingRequest: true, note: "hi" });
    const client = newClient();
    const { result } = renderRequestHooks(client);
    await waitFor(() => expect(result.current.state.isKnown).toBe(true));
    await act(() => result.current.request.mutateAsync({ note: "hi" }));
    expect(mocks.create).toHaveBeenCalledWith({ note: "hi" });
    await waitFor(() =>
      expect(result.current.state.hasPendingRequest).toBe(true),
    );
    expect(client.getQueryData(ME_KEY)).toEqual({
      ...MEMBER_WITHOUT_ACCESS,
      hasPendingRequest: true,
    });
    expect(mocks.readMe).toHaveBeenCalledTimes(1);
  });

  it("patches the cached me read after a cancel", async () => {
    mocks.readMe.mockResolvedValue({
      ...MEMBER_WITHOUT_ACCESS,
      hasPendingRequest: true,
    });
    mocks.cancel.mockResolvedValue(undefined);
    const client = newClient();
    const { result } = renderRequestHooks(client);
    await waitFor(() =>
      expect(result.current.state.hasPendingRequest).toBe(true),
    );
    await act(() => result.current.cancel.mutateAsync());
    expect(mocks.cancel).toHaveBeenCalledTimes(1);
    await waitFor(() =>
      expect(result.current.state.hasPendingRequest).toBe(false),
    );
    expect(mocks.readMe).toHaveBeenCalledTimes(1);
  });

  it("reads the member's own me read again on the exists code", async () => {
    mocks.create.mockRejectedValue(apiErrorWithCode(FAKE_EXISTS_CODE));
    const client = newClient();
    const invalidate = vi.spyOn(client, "invalidateQueries");
    const { result } = renderRequestHooks(client);
    await waitFor(() => expect(result.current.state.isKnown).toBe(true));
    await act(async () => {
      await result.current.request
        .mutateAsync({ note: "again" })
        .catch(() => undefined);
    });
    expect(invalidate).toHaveBeenCalledWith({ queryKey: ME_KEY });
    await waitFor(() => expect(mocks.readMe).toHaveBeenCalledTimes(2));
  });

  it("reads every access query again on the already granted code", async () => {
    mocks.create.mockRejectedValue(apiErrorWithCode(FAKE_ALREADY_GRANTED_CODE));
    const client = newClient();
    const invalidate = vi.spyOn(client, "invalidateQueries");
    const { result } = renderRequestHooks(client);
    await waitFor(() => expect(result.current.state.isKnown).toBe(true));
    await act(async () => {
      await result.current.request
        .mutateAsync({ note: "late" })
        .catch(() => undefined);
    });
    expect(invalidate).toHaveBeenCalledWith({
      queryKey: ["fake", "listed", "me"],
    });
    await waitFor(() => expect(mocks.readMe).toHaveBeenCalledTimes(2));
  });

  it("reads nothing again on any other failure", async () => {
    mocks.create.mockRejectedValue(new ApiError(500, "down"));
    const client = newClient();
    const invalidate = vi.spyOn(client, "invalidateQueries");
    const { result } = renderRequestHooks(client);
    await waitFor(() => expect(result.current.state.isKnown).toBe(true));
    await act(async () => {
      await result.current.request
        .mutateAsync({ note: "x" })
        .catch(() => undefined);
    });
    expect(invalidate).not.toHaveBeenCalled();
  });

  it("marks both mutations silent so a failure raises no toast", async () => {
    mocks.create.mockResolvedValue({ hasPendingRequest: true, note: "hi" });
    mocks.cancel.mockResolvedValue(undefined);
    const client = newClient();
    const { result } = renderRequestHooks(client);
    await act(() => result.current.request.mutateAsync({ note: "hi" }));
    await act(() => result.current.cancel.mutateAsync());
    const silentFlags = client
      .getMutationCache()
      .getAll()
      .map((mutation) => mutation.meta?.silentError);
    expect(silentFlags).toEqual([true, true]);
  });

  it("in demo with access off, keeps the request in memory and calls nothing", async () => {
    mocks.isDemo = true;
    mocks.isAccessOff = true;
    const { result } = renderRequestHooks(newClient());
    expect(result.current.state).toEqual({
      isKnown: true,
      hasPendingRequest: false,
      note: null,
    });
    let answer: FakeAnswer | undefined;
    await act(async () => {
      answer = await result.current.request.mutateAsync({ note: "demo" });
    });
    expect(answer).toEqual({ hasPendingRequest: true, note: "demo demo" });
    expect(demoStore.read()).toEqual({ hasPendingRequest: true, note: "demo" });
    expect(result.current.state).toEqual({
      isKnown: true,
      hasPendingRequest: true,
      note: "demo",
    });
    await act(() => result.current.cancel.mutateAsync());
    expect(demoStore.read().hasPendingRequest).toBe(false);
    expect(mocks.create).not.toHaveBeenCalled();
    expect(mocks.cancel).not.toHaveBeenCalled();
    expect(mocks.readMe).not.toHaveBeenCalled();
  });

  it("in demo with access on, reads no request", () => {
    mocks.isDemo = true;
    const { result } = renderRequestHooks(newClient());
    expect(result.current.state).toEqual({
      isKnown: true,
      hasPendingRequest: false,
      note: null,
    });
  });
});
