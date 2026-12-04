import { act, renderHook, waitFor } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { ADMIN_INVITES } from "../adminInvites.data";
import { createQueueHarness } from "../queue/queueTestHarness";
import {
  deleteAdminInvite,
  getAdminInvites,
  postAdminInvitesBulk,
  type AdminInviteDTO,
} from "./adminInvites.api";
import {
  inviteQueue,
  useAdminInvites,
  useBulkAdminInviteAction,
  useReconcileAdminInviteMembership,
  useRefreshAllExpiredAdminInvites,
  useRevokeAdminInvite,
} from "./useAdminInvites";

const demoHolder = vi.hoisted(() => ({ demoMode: false }));

vi.mock("../../../app/providers/DemoModeProvider", () => ({
  useDemoMode: () => ({ demoMode: demoHolder.demoMode }),
}));

vi.mock("./adminInvites.api", async (importOriginal) => ({
  ...(await importOriginal<typeof import("./adminInvites.api")>()),
  deleteAdminInvite: vi.fn(),
  getAdminInvites: vi.fn(),
  postAdminInvitesBulk: vi.fn(),
  postAdminInvitesRefreshExpired: vi.fn(),
}));

const pendingInvite = ADMIN_INVITES.find(
  (invite) => invite.status === "valid",
)!;
const otherPendingInvite = ADMIN_INVITES.find(
  (invite) => invite.status === "valid" && invite.id !== pendingInvite.id,
)!;
const expiredInvite = ADMIN_INVITES.find(
  (invite) => invite.status === "expired",
)!;
const revokedInvite: AdminInviteDTO = {
  ...pendingInvite,
  status: "revoked",
};

const PENDING_TAB = { status: "valid", inviterSlug: null } as const;
const EXPIRED_TAB = { status: "expired", inviterSlug: null } as const;
const ALL_TAB = { status: "all", inviterSlug: null } as const;

beforeEach(() => {
  vi.clearAllMocks();
  demoHolder.demoMode = false;
});

describe("invite queue", () => {
  it("serves the demo tab for one sender from the fixture without the network", async () => {
    demoHolder.demoMode = true;
    const harness = createQueueHarness(inviteQueue, { demoMode: true });
    const senderSlug = pendingInvite.inviter.slug;
    const { result } = renderHook(() => useAdminInvites("valid", senderSlug), {
      wrapper: harness.wrapper,
    });
    const expected = ADMIN_INVITES.filter(
      (invite) =>
        invite.status === "valid" && invite.inviter.slug === senderSlug,
    );
    await waitFor(() =>
      expect(result.current.invites).toHaveLength(expected.length),
    );
    expect(result.current.invites).toEqual(expected);
    expect(result.current.total).toBe(expected.length);
    expect(getAdminInvites).not.toHaveBeenCalled();
  });

  it("revoking updates the row on every tab and keeps it there until the drawer closes", async () => {
    const harness = createQueueHarness(inviteQueue, { demoMode: false });
    harness.seedTab(PENDING_TAB, [pendingInvite]);
    harness.seedTab(ALL_TAB, [pendingInvite, expiredInvite]);
    vi.mocked(deleteAdminInvite).mockResolvedValue(revokedInvite);
    const invalidate = vi.spyOn(harness.queryClient, "invalidateQueries");
    const { result } = renderHook(() => useRevokeAdminInvite(), {
      wrapper: harness.wrapper,
    });

    await act(async () => {
      await result.current.mutateAsync(pendingInvite);
    });

    expect(harness.rowsOn(PENDING_TAB)).toEqual([revokedInvite]);
    expect(harness.rowsOn(ALL_TAB)).toEqual([revokedInvite, expiredInvite]);
    expect(invalidate).not.toHaveBeenCalled();
  });

  it("leaves every tab as it was when the revoke fails", async () => {
    const harness = createQueueHarness(inviteQueue, { demoMode: false });
    harness.seedTab(PENDING_TAB, [pendingInvite]);
    vi.mocked(deleteAdminInvite).mockRejectedValue(new Error("moved on"));
    const { result } = renderHook(() => useRevokeAdminInvite(), {
      wrapper: harness.wrapper,
    });

    await act(async () => {
      await result.current.mutateAsync(pendingInvite).catch(() => undefined);
    });

    expect(harness.rowsOn(PENDING_TAB)).toEqual([pendingInvite]);
  });

  it("closing the drawer drops the row from tabs it left, lowers their total and marks the new status stale", () => {
    const harness = createQueueHarness(inviteQueue, { demoMode: false });
    harness.seedTab(PENDING_TAB, [revokedInvite, otherPendingInvite]);
    harness.seedTab(ALL_TAB, [revokedInvite, otherPendingInvite]);
    const invalidate = vi.spyOn(harness.queryClient, "invalidateQueries");
    const { result } = renderHook(() => useReconcileAdminInviteMembership(), {
      wrapper: harness.wrapper,
    });

    act(() => result.current(revokedInvite));

    expect(harness.rowsOn(PENDING_TAB)).toEqual([otherPendingInvite]);
    expect(harness.pagesOn(PENDING_TAB)?.[0]?.total).toBe(1);
    expect(harness.rowsOn(ALL_TAB)).toEqual([
      revokedInvite,
      otherPendingInvite,
    ]);
    expect(harness.pagesOn(ALL_TAB)?.[0]?.total).toBe(2);
    expect(invalidate).toHaveBeenCalledWith({
      queryKey: [inviteQueue.keyPrefix, false, "revoked"],
      refetchType: "none",
    });
  });

  it("a bulk revoke settles each updated row at once and refetches the shown lists in live mode", async () => {
    const harness = createQueueHarness(inviteQueue, { demoMode: false });
    harness.seedTab(PENDING_TAB, [pendingInvite, otherPendingInvite]);
    harness.seedTab(ALL_TAB, [pendingInvite, otherPendingInvite]);
    vi.mocked(postAdminInvitesBulk).mockResolvedValue({
      updated: [revokedInvite],
      skipped: [],
    });
    const invalidate = vi.spyOn(harness.queryClient, "invalidateQueries");
    const { result } = renderHook(() => useBulkAdminInviteAction(), {
      wrapper: harness.wrapper,
    });

    await act(async () => {
      await result.current.mutateAsync({
        action: "revoke",
        invites: [pendingInvite],
      });
    });

    expect(harness.rowsOn(PENDING_TAB)).toEqual([otherPendingInvite]);
    expect(harness.rowsOn(ALL_TAB)).toEqual([
      revokedInvite,
      otherPendingInvite,
    ]);
    expect(invalidate).toHaveBeenCalledWith({
      queryKey: [inviteQueue.keyPrefix, false, "revoked"],
      refetchType: "none",
    });
    expect(invalidate).toHaveBeenCalledWith({
      queryKey: [inviteQueue.keyPrefix, false],
      refetchType: "active",
    });
  });

  it("refreshing every expired invite in demo mode turns the cached rows pending without the network", async () => {
    demoHolder.demoMode = true;
    const harness = createQueueHarness(inviteQueue, { demoMode: true });
    harness.seedTab(EXPIRED_TAB, [expiredInvite]);
    harness.seedTab(ALL_TAB, [expiredInvite, pendingInvite]);
    const invalidate = vi.spyOn(harness.queryClient, "invalidateQueries");
    const { result } = renderHook(() => useRefreshAllExpiredAdminInvites(), {
      wrapper: harness.wrapper,
    });

    let refreshedCount = -1;
    await act(async () => {
      ({ refreshedCount } = await result.current.mutateAsync({
        inviterSlug: null,
      }));
    });

    expect(refreshedCount).toBe(1);
    expect(harness.rowsOn(EXPIRED_TAB)).toEqual([]);
    expect(harness.rowsOn(ALL_TAB)?.map((invite) => invite.status)).toEqual([
      "valid",
      "valid",
    ]);
    expect(invalidate).not.toHaveBeenCalled();
  });
});
