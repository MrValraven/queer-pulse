import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { renderHook } from "@testing-library/react";
import type { ReactNode } from "react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { cinemaAdminKeysFor } from "../../api/cinemaAdmin.keys";
import { resetCinemaAdminDemoStateForTests } from "../demo/cinemaAdminDemoStore";
import { demoGetAdminMemberCinemaAccess } from "../demo/cinemaAdminDemoQueues";
import { demoGetAdminCinemaTitle } from "../demo/cinemaAdminDemoTitles";
import {
  DEMO_CINEMA_ADMIN_CAPABILITIES,
  LIVE_CINEMA_ADMIN_CAPABILITIES,
  type CinemaAdminSource,
} from "./cinemaAdminSource";
import {
  createCinemaAdminPartsSource,
  useCinemaAdminPartsWorkspace,
} from "./useCinemaAdminPartsWorkspace";
import { CinemaAdminWorkspaceProvider } from "./useCinemaAdminWorkspace";

const mocks = vi.hoisted(() => ({
  isDemo: true,
  getAccess: vi.fn<(memberId: string) => Promise<unknown>>(),
}));

vi.mock("../../../../app/providers/DemoModeProvider", () => ({
  useDemoMode: () => ({ demoMode: mocks.isDemo }),
}));
vi.mock("../../api/cinemaAdminAccess.api", async (importOriginal) => ({
  ...(await importOriginal<typeof import("../../api/cinemaAdminAccess.api")>()),
  getAdminMemberCinemaAccess: (memberId: string) => mocks.getAccess(memberId),
}));

const THUNDER_ID = "demo-title-a-quiet-kind-of-thunder";

function wrapperWith(source?: CinemaAdminSource) {
  const queryClient = new QueryClient();
  return function Wrapper({ children }: { children: ReactNode }) {
    const tree = source ? (
      <CinemaAdminWorkspaceProvider source={source}>
        {children}
      </CinemaAdminWorkspaceProvider>
    ) : (
      children
    );
    return (
      <QueryClientProvider client={queryClient}>{tree}</QueryClientProvider>
    );
  };
}

beforeEach(() => {
  mocks.isDemo = true;
  mocks.getAccess.mockReset();
  resetCinemaAdminDemoStateForTests();
});

describe("the Cinema console parts adapter", () => {
  it("answers the demo reads from the console's demo stores", async () => {
    const source = createCinemaAdminPartsSource("demo");
    expect(source.capabilities).toEqual(DEMO_CINEMA_ADMIN_CAPABILITIES);
    await expect(source.readTitle(THUNDER_ID)).resolves.toEqual(
      demoGetAdminCinemaTitle(THUNDER_ID),
    );
    await expect(source.readMemberAccess("sofia")).resolves.toEqual(
      demoGetAdminMemberCinemaAccess("sofia"),
    );
  });

  it("forwards a live read to the staff access API", async () => {
    mocks.getAccess.mockResolvedValue(undefined);
    const source = createCinemaAdminPartsSource("live");
    expect(source.capabilities).toEqual(LIVE_CINEMA_ADMIN_CAPABILITIES);
    await expect(source.readMemberAccess("member-1")).resolves.toBeNull();
    expect(mocks.getAccess).toHaveBeenCalledWith("member-1");
  });
});

describe("useCinemaAdminPartsWorkspace", () => {
  it("answers the console's keys and stale time for the scope", () => {
    const { result } = renderHook(() => useCinemaAdminPartsWorkspace(), {
      wrapper: wrapperWith(),
    });
    expect(result.current.source.scope).toBe("demo");
    expect(result.current.keys.title(THUNDER_ID)).toEqual(
      cinemaAdminKeysFor("demo").title(THUNDER_ID),
    );
    expect(result.current.storeStaleTimeMs).toBe(Number.POSITIVE_INFINITY);
  });

  it("answers an adapter injected for the full console", () => {
    const injected = {
      scope: "live",
      capabilities: LIVE_CINEMA_ADMIN_CAPABILITIES,
    } as unknown as CinemaAdminSource;
    const { result } = renderHook(() => useCinemaAdminPartsWorkspace(), {
      wrapper: wrapperWith(injected),
    });
    expect(result.current.source).toBe(injected);
    expect(result.current.keys.title(THUNDER_ID)).toEqual(
      cinemaAdminKeysFor("live").title(THUNDER_ID),
    );
  });
});
