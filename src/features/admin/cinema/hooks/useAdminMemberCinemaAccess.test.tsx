import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { act, renderHook, waitFor } from "@testing-library/react";
import type { ReactNode } from "react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import type { CinemaAccessGrant } from "../../../cinema/api/cinema.types";
import { cinemaAdminKeys } from "../../api/cinemaAdmin.keys";
import { resetCinemaAdminDemoStateForTests } from "../demo/cinemaAdminDemoStore";
import { useCinemaAdminAccessRequests } from "./useCinemaAdminAccessRequests";
import {
  useAdminMemberCinemaAccess,
  useGrantAdminMemberCinemaAccess,
  useRevokeAdminMemberCinemaAccess,
} from "./useAdminMemberCinemaAccess";

const mocks = vi.hoisted(() => ({
  isDemo: false,
  getAccess: vi.fn<(memberId: string) => Promise<unknown>>(),
  grantAccess: vi.fn<(memberId: string) => Promise<unknown>>(),
  revokeAccess: vi.fn<(memberId: string) => Promise<unknown>>(),
}));

vi.mock("../../../../app/providers/DemoModeProvider", () => ({
  useDemoMode: () => ({ demoMode: mocks.isDemo }),
}));
vi.mock("../../api/cinemaAdminAccess.api", async (importOriginal) => ({
  ...(await importOriginal<typeof import("../../api/cinemaAdminAccess.api")>()),
  getAdminMemberCinemaAccess: (memberId: string) => mocks.getAccess(memberId),
  grantAdminMemberCinemaAccess: (memberId: string) =>
    mocks.grantAccess(memberId),
  revokeAdminMemberCinemaAccess: (memberId: string) =>
    mocks.revokeAccess(memberId),
}));

const GRANT: CinemaAccessGrant = {
  userId: "member-1",
  grantedAt: "2026-11-30T10:00:00.000Z",
  grantedBy: { id: "staff", displayName: "Sofia" },
};

function setup() {
  const queryClient = new QueryClient({
    defaultOptions: { queries: { retry: false } },
  });
  const wrapper = ({ children }: { children: ReactNode }) => (
    <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
  );
  return { queryClient, wrapper };
}

beforeEach(() => {
  mocks.isDemo = false;
  resetCinemaAdminDemoStateForTests();
  mocks.getAccess.mockReset();
  mocks.grantAccess.mockReset();
  mocks.revokeAccess.mockReset();
});

describe("useAdminMemberCinemaAccess", () => {
  it("reads an empty answer as no grant", async () => {
    mocks.getAccess.mockResolvedValue(undefined);
    const { wrapper } = setup();
    const { result } = renderHook(
      () => useAdminMemberCinemaAccess("member-1"),
      {
        wrapper,
      },
    );
    await waitFor(() => expect(result.current.isSuccess).toBe(true));
    expect(result.current.data).toBeNull();
  });

  it("reads the grant when the member holds one", async () => {
    mocks.getAccess.mockResolvedValue(GRANT);
    const { wrapper } = setup();
    const { result } = renderHook(
      () => useAdminMemberCinemaAccess("member-1"),
      {
        wrapper,
      },
    );
    await waitFor(() => expect(result.current.data).toEqual(GRANT));
    expect(mocks.getAccess).toHaveBeenCalledWith("member-1");
  });
});

describe("drawer grant and revoke", () => {
  it("writes the grant to the drawer key and reads the Waiting list and counts again in live", async () => {
    mocks.grantAccess.mockResolvedValue(GRANT);
    const { queryClient, wrapper } = setup();
    queryClient.setQueryData(cinemaAdminKeys.accessRequests(false), {
      pages: [],
      pageParams: [],
    });
    queryClient.setQueryData(cinemaAdminKeys.counts(false), {
      submissionsReceived: 0,
      accessRequests: 4,
    });
    const { result } = renderHook(() => useGrantAdminMemberCinemaAccess(), {
      wrapper,
    });
    await act(() => result.current.mutateAsync({ memberId: "member-1" }));
    expect(mocks.grantAccess).toHaveBeenCalledWith("member-1");
    expect(
      queryClient.getQueryData(cinemaAdminKeys.memberAccess(false, "member-1")),
    ).toEqual(GRANT);
    expect(
      queryClient.getQueryState(cinemaAdminKeys.accessRequests(false))
        ?.isInvalidated,
    ).toBe(true);
    expect(
      queryClient.getQueryState(cinemaAdminKeys.counts(false))?.isInvalidated,
    ).toBe(true);
  });

  it("removes the member's Waiting rows after a drawer grant in demo", async () => {
    mocks.isDemo = true;
    const { wrapper } = setup();
    const { result } = renderHook(
      () => ({
        list: useCinemaAdminAccessRequests(),
        grant: useGrantAdminMemberCinemaAccess(),
      }),
      { wrapper },
    );
    await waitFor(() => expect(result.current.list.data).toBeDefined());
    const waitingRow = result.current.list.data?.pages[0]?.items[0];
    if (!waitingRow) throw new Error("the demo list has a first row");
    const totalBefore = result.current.list.data?.pages[0]?.totalCount ?? 0;
    await act(() =>
      result.current.grant.mutateAsync({ memberId: waitingRow.member.id }),
    );
    expect(mocks.grantAccess).not.toHaveBeenCalled();
    await waitFor(() =>
      expect(
        result.current.list.data?.pages.flatMap((page) =>
          page.items.map((row) => row.id),
        ),
      ).not.toContain(waitingRow.id),
    );
    expect(result.current.list.data?.pages[0]?.totalCount).toBe(
      totalBefore - 1,
    );
  });

  it("clears the drawer key when access is revoked", async () => {
    mocks.revokeAccess.mockResolvedValue(undefined);
    const { queryClient, wrapper } = setup();
    queryClient.setQueryData(
      cinemaAdminKeys.memberAccess(false, "member-1"),
      GRANT,
    );
    const { result } = renderHook(() => useRevokeAdminMemberCinemaAccess(), {
      wrapper,
    });
    await act(() => result.current.mutateAsync({ memberId: "member-1" }));
    expect(mocks.revokeAccess).toHaveBeenCalledWith("member-1");
    expect(
      queryClient.getQueryData(cinemaAdminKeys.memberAccess(false, "member-1")),
    ).toBeNull();
  });
});
