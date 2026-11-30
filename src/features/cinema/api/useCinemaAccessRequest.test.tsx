import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { act, renderHook, waitFor } from "@testing-library/react";
import type { ReactNode } from "react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { ApiError } from "../../../shared/api/client";
import {
  readDemoCinemaAccessRequest,
  resetDemoCinemaAccessRequestForTests,
} from "./cinemaDemoAccessRequest";
import { useCinemaAccessRequestState } from "./useCinemaAccess";
import {
  useCancelCinemaAccessRequest,
  useRequestCinemaAccess,
} from "./useCinemaAccessRequest";

const mocks = vi.hoisted(() => ({
  isDemo: false,
  isAccessOff: false,
  getCinemaMe: vi.fn<() => Promise<unknown>>(),
  create: vi.fn<() => Promise<unknown>>(),
  cancel: vi.fn<() => Promise<void>>(),
}));

vi.mock("../../../app/providers/DemoModeProvider", () => ({
  useDemoMode: () => ({ demoMode: mocks.isDemo }),
}));
vi.mock("../../../app/providers/authContext", () => ({
  useAuth: () => ({
    loggedIn: true,
    checking: false,
    user: { id: "user-1" },
  }),
}));
vi.mock("./cinemaAccess.api", () => ({
  getCinemaMe: () => mocks.getCinemaMe(),
  createCinemaAccessRequest: () => mocks.create(),
  cancelCinemaAccessRequest: () => mocks.cancel(),
}));
vi.mock("./cinemaDemoAccessSwitch", () => ({
  DEMO_CINEMA_ACCESS_STORAGE_KEY: "qp.demoCinemaAccess.v1",
  isDemoCinemaAccessOff: () => mocks.isAccessOff,
}));

const MEMBER_WITHOUT_ACCESS = {
  hasAccess: false,
  hasPendingRequest: false,
  canManage: false,
};

function apiErrorWithCode(status: number, code: string) {
  return new ApiError(status, code, { code });
}

function renderRequestHooks(client: QueryClient) {
  const wrapper = ({ children }: { children: ReactNode }) => (
    <QueryClientProvider client={client}>{children}</QueryClientProvider>
  );
  return renderHook(
    () => ({
      request: useRequestCinemaAccess(),
      cancel: useCancelCinemaAccessRequest(),
      state: useCinemaAccessRequestState(),
    }),
    { wrapper },
  );
}

function newClient() {
  return new QueryClient({ defaultOptions: { queries: { retry: false } } });
}

beforeEach(() => {
  mocks.isDemo = false;
  mocks.isAccessOff = false;
  mocks.getCinemaMe.mockReset();
  mocks.create.mockReset();
  mocks.cancel.mockReset();
  mocks.getCinemaMe.mockResolvedValue(MEMBER_WITHOUT_ACCESS);
  resetDemoCinemaAccessRequestForTests();
});

describe("cinema access request hooks", () => {
  it("marks the cached read as on the list after a request", async () => {
    mocks.create.mockResolvedValue({
      hasPendingRequest: true,
      requestedAt: "2026-11-30T10:00:00.000Z",
    });
    const client = newClient();
    const { result } = renderRequestHooks(client);
    await waitFor(() => expect(result.current.state.isKnown).toBe(true));
    expect(result.current.state.hasPendingRequest).toBe(false);
    await act(() => result.current.request.mutateAsync());
    await waitFor(() =>
      expect(result.current.state).toMatchObject({
        isKnown: true,
        hasPendingRequest: true,
      }),
    );
    expect(
      client.getQueryData(["cinema", "me", false, "user-1"]),
    ).toMatchObject({ hasPendingRequest: true });
    expect(mocks.getCinemaMe).toHaveBeenCalledTimes(1);
  });

  it("reads the access again when the server says a grant exists", async () => {
    mocks.create.mockRejectedValue(
      apiErrorWithCode(409, "cinema_access_already_granted"),
    );
    const client = newClient();
    const invalidate = vi.spyOn(client, "invalidateQueries");
    const { result } = renderRequestHooks(client);
    await waitFor(() => expect(result.current.state.isKnown).toBe(true));
    await act(async () => {
      await result.current.request.mutateAsync().catch(() => undefined);
    });
    expect(invalidate).toHaveBeenCalledWith({ queryKey: ["cinema", "me"] });
    await waitFor(() => expect(mocks.getCinemaMe).toHaveBeenCalledTimes(2));
  });

  it("takes the member off the list on cancel", async () => {
    mocks.getCinemaMe.mockResolvedValue({
      ...MEMBER_WITHOUT_ACCESS,
      hasPendingRequest: true,
    });
    mocks.cancel.mockResolvedValue(undefined);
    const { result } = renderRequestHooks(newClient());
    await waitFor(() =>
      expect(result.current.state.hasPendingRequest).toBe(true),
    );
    await act(() => result.current.cancel.mutateAsync());
    expect(mocks.cancel).toHaveBeenCalledTimes(1);
    await waitFor(() =>
      expect(result.current.state).toMatchObject({
        isKnown: true,
        hasPendingRequest: false,
      }),
    );
  });

  it("stores the demo request without a network call", async () => {
    mocks.isDemo = true;
    mocks.isAccessOff = true;
    const { result } = renderRequestHooks(newClient());
    expect(result.current.state).toMatchObject({
      isKnown: true,
      hasPendingRequest: false,
    });
    await act(() => result.current.request.mutateAsync());
    expect(readDemoCinemaAccessRequest().hasPendingRequest).toBe(true);
    expect(result.current.state.hasPendingRequest).toBe(true);
    await act(() => result.current.cancel.mutateAsync());
    expect(readDemoCinemaAccessRequest().hasPendingRequest).toBe(false);
    expect(mocks.create).not.toHaveBeenCalled();
    expect(mocks.cancel).not.toHaveBeenCalled();
    expect(mocks.getCinemaMe).not.toHaveBeenCalled();
  });
});
