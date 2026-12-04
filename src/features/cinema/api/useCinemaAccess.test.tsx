import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { renderHook, waitFor } from "@testing-library/react";
import type { ReactNode } from "react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { DEMO_CINEMA_ACCESS_STORAGE_KEY } from "./cinemaDemoAccessSwitch";
import { useCinemaAccess } from "./useCinemaAccess";

let demoMode = false;
let checking = false;
const getCinemaMe = vi.fn<() => Promise<unknown>>();

vi.mock("../../../app/providers/DemoModeProvider", () => ({
  useDemoMode: () => ({ demoMode }),
}));
vi.mock("../../../app/providers/authContext", () => ({
  useAuth: () => ({
    loggedIn: true,
    checking,
    user: { id: "user-1" },
  }),
}));
vi.mock("./cinemaAccess.api", () => ({ getCinemaMe: () => getCinemaMe() }));

function newClient() {
  return new QueryClient({ defaultOptions: { queries: { retry: false } } });
}

function wrapper({ children }: { children: ReactNode }) {
  const client = newClient();
  return <QueryClientProvider client={client}>{children}</QueryClientProvider>;
}

beforeEach(() => {
  demoMode = false;
  checking = false;
  getCinemaMe.mockReset();
  window.localStorage.removeItem(DEMO_CINEMA_ACCESS_STORAGE_KEY);
  window.history.replaceState(null, "", "/");
});

describe("useCinemaAccess", () => {
  it("is pending while GET /cinema/me is in flight", () => {
    getCinemaMe.mockReturnValue(new Promise(() => {}));
    const { result } = renderHook(() => useCinemaAccess(), { wrapper });
    expect(result.current).toMatchObject({
      status: "pending",
      isPending: true,
      hasAccess: false,
    });
  });

  it("grants with the server's canManage", async () => {
    getCinemaMe.mockResolvedValue({
      hasAccess: true,
      hasPendingRequest: false,
      canManage: true,
    });
    const { result } = renderHook(() => useCinemaAccess(), { wrapper });
    await waitFor(() => expect(result.current.status).toBe("granted"));
    expect(result.current).toMatchObject({
      hasAccess: true,
      canManage: true,
      isReadFailed: false,
    });
  });

  it("denies a member the server says has no grant", async () => {
    getCinemaMe.mockResolvedValue({
      hasAccess: false,
      hasPendingRequest: false,
      canManage: false,
    });
    const { result } = renderHook(() => useCinemaAccess(), { wrapper });
    await waitFor(() => expect(result.current.status).toBe("denied"));
    expect(result.current.canManage).toBe(false);
  });

  it("grants everyone in demo and denies with ?cinemaAccess=off", () => {
    demoMode = true;
    const { result } = renderHook(() => useCinemaAccess(), { wrapper });
    expect(result.current).toMatchObject({
      status: "granted",
      canManage: true,
    });
    expect(getCinemaMe).not.toHaveBeenCalled();

    window.history.replaceState(null, "", "/cinema?cinemaAccess=off");
    const { result: denied } = renderHook(() => useCinemaAccess(), {
      wrapper,
    });
    expect(denied.current).toMatchObject({
      status: "denied",
      hasAccess: false,
    });
    expect(window.localStorage.getItem(DEMO_CINEMA_ACCESS_STORAGE_KEY)).toBe(
      "off",
    );
  });

  it("keys the read by demo mode and user id", async () => {
    getCinemaMe.mockResolvedValue({
      hasAccess: true,
      hasPendingRequest: false,
      canManage: false,
    });
    const client = newClient();
    const sharedWrapper = ({ children }: { children: ReactNode }) => (
      <QueryClientProvider client={client}>{children}</QueryClientProvider>
    );
    const { result } = renderHook(() => useCinemaAccess(), {
      wrapper: sharedWrapper,
    });
    await waitFor(() => expect(result.current.status).toBe("granted"));
    expect(
      client.getQueryData(["cinema", "me", false, "user-1"]),
    ).toBeDefined();
    const query = client
      .getQueryCache()
      .find({ queryKey: ["cinema", "me", false, "user-1"] });
    expect(query?.meta?.silentError).toBe(true);
  });
});
