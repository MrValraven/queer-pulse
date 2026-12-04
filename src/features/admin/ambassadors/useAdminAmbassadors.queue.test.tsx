import { act, renderHook, waitFor } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { createQueueHarness } from "../queue/queueTestHarness";
import {
  getAdminAmbassadors,
  grantAmbassador,
  revokeAmbassador,
  updateAmbassadorFocus,
  type AdminAmbassadorDTO,
} from "./adminAmbassadors.api";
import { ADMIN_AMBASSADORS_DEMO } from "./adminAmbassadors.data";
import {
  ADMIN_AMBASSADOR_CIRCLE_KEY,
  ambassadorQueue,
  useAdminAmbassadors,
  useChangeAmbassadorFocus,
  useGrantAmbassador,
  useRevokeAmbassador,
} from "./useAdminAmbassadors";

const demoHolder = vi.hoisted(() => ({ demoMode: false }));

vi.mock("../../../app/providers/DemoModeProvider", () => ({
  useDemoMode: () => ({ demoMode: demoHolder.demoMode }),
}));

vi.mock("./adminAmbassadors.api", async (importOriginal) => ({
  ...(await importOriginal<typeof import("./adminAmbassadors.api")>()),
  getAdminAmbassadors: vi.fn(),
  grantAmbassador: vi.fn(),
  revokeAmbassador: vi.fn(),
  updateAmbassadorFocus: vi.fn(),
}));

function fixtureRow(id: string): AdminAmbassadorDTO {
  const row = ADMIN_AMBASSADORS_DEMO.find((ambassador) => ambassador.id === id);
  if (!row) throw new Error(`No ambassador fixture with id ${id}`);
  return row;
}

const beatriz = fixtureRow("demo-ambassador-beatriz");
const diogo = fixtureRow("demo-ambassador-diogo");
const carla = fixtureRow("demo-ambassador-carla");
const rui = fixtureRow("demo-ambassador-rui");

const ACTIVE_TAB = { status: "active" } as const;
const PAST_TAB = { status: "past" } as const;

/** The three caches every decision refreshes, in the order it refreshes them. */
const REFRESHED_KEYS = [
  { queryKey: [ambassadorQueue.keyPrefix] },
  { queryKey: [ADMIN_AMBASSADOR_CIRCLE_KEY] },
  { queryKey: ["platform-ambassadors"] },
];

beforeEach(() => {
  vi.clearAllMocks();
  demoHolder.demoMode = false;
});

describe("ambassadors queue", () => {
  it("keys each tab by status ahead of the mode", () => {
    expect(ambassadorQueue.keyFor(false, ACTIVE_TAB)).toEqual([
      "admin-ambassadors",
      "active",
      false,
    ]);
  });

  it("serves each demo tab newest first from the fixture without the network", async () => {
    demoHolder.demoMode = true;
    const harness = createQueueHarness(ambassadorQueue, { demoMode: true });
    const { result: activeResult } = renderHook(
      () => useAdminAmbassadors("active"),
      { wrapper: harness.wrapper },
    );
    const { result: pastResult } = renderHook(
      () => useAdminAmbassadors("past"),
      { wrapper: harness.wrapper },
    );
    await waitFor(() =>
      expect(activeResult.current.rows.length).toBeGreaterThan(0),
    );
    await waitFor(() =>
      expect(pastResult.current.rows.length).toBeGreaterThan(0),
    );

    const grantDates = activeResult.current.rows.map((row) => row.grantedAt);
    expect(grantDates).toEqual(
      [...grantDates].sort((left, right) => right.localeCompare(left)),
    );
    expect(activeResult.current.rows.every((row) => !row.revokedAt)).toBe(true);
    const revokeDates = pastResult.current.rows.map(
      (row) => row.revokedAt ?? "",
    );
    expect(revokeDates.every((revokedAt) => revokedAt !== "")).toBe(true);
    expect(revokeDates).toEqual(
      [...revokeDates].sort((left, right) => right.localeCompare(left)),
    );
    expect(getAdminAmbassadors).not.toHaveBeenCalled();
  });

  it("refreshes the queue, the circle and the tag map after a demo decision", async () => {
    demoHolder.demoMode = true;
    const harness = createQueueHarness(ambassadorQueue, { demoMode: true });
    harness.seedTab(ACTIVE_TAB, [diogo, beatriz]);
    const invalidate = vi.spyOn(harness.queryClient, "invalidateQueries");
    const { result } = renderHook(() => useChangeAmbassadorFocus(), {
      wrapper: harness.wrapper,
    });
    await act(async () => {
      await result.current.mutateAsync({ row: beatriz, focusArea: "housing" });
    });
    expect(harness.rowsOn(ACTIVE_TAB)?.[1]?.focusArea).toBe("housing");
    for (const refreshedKey of REFRESHED_KEYS) {
      expect(invalidate).toHaveBeenCalledWith(refreshedKey);
    }
    expect(updateAmbassadorFocus).not.toHaveBeenCalled();
  });

  it("writes nothing before a revoke answers, then moves the row from active to the top of past", async () => {
    const harness = createQueueHarness(ambassadorQueue, { demoMode: false });
    harness.seedTab(ACTIVE_TAB, [diogo, beatriz]);
    harness.seedTab(PAST_TAB, [rui]);
    const revoked: AdminAmbassadorDTO = {
      ...beatriz,
      revokedAt: "2026-12-01T10:00:00.000Z",
      revokeReason: "stepped back",
    };
    let resolveLive: (row: AdminAmbassadorDTO) => void = () => undefined;
    vi.mocked(revokeAmbassador).mockImplementation(
      () =>
        new Promise((resolve) => {
          resolveLive = resolve;
        }),
    );
    const invalidate = vi.spyOn(harness.queryClient, "invalidateQueries");
    const { result } = renderHook(() => useRevokeAmbassador(), {
      wrapper: harness.wrapper,
    });

    act(() => result.current.mutate({ row: beatriz, reason: "stepped back" }));
    await waitFor(() => expect(revokeAmbassador).toHaveBeenCalled());
    expect(harness.rowsOn(ACTIVE_TAB)).toEqual([diogo, beatriz]);
    expect(harness.rowsOn(PAST_TAB)).toEqual([rui]);

    act(() => resolveLive(revoked));
    await waitFor(() => expect(harness.rowsOn(ACTIVE_TAB)).toEqual([diogo]));
    expect(harness.rowsOn(PAST_TAB)).toEqual([revoked, rui]);
    expect(invalidate.mock.calls.map(([filters]) => filters)).toEqual(
      REFRESHED_KEYS,
    );
  });

  it("leaves both tabs as they were and refreshes nothing when a revoke fails", async () => {
    const harness = createQueueHarness(ambassadorQueue, { demoMode: false });
    harness.seedTab(ACTIVE_TAB, [diogo, beatriz]);
    harness.seedTab(PAST_TAB, [rui]);
    vi.mocked(revokeAmbassador).mockRejectedValue(new Error("refused"));
    const invalidate = vi.spyOn(harness.queryClient, "invalidateQueries");
    const { result } = renderHook(() => useRevokeAmbassador(), {
      wrapper: harness.wrapper,
    });
    await act(async () => {
      await result.current
        .mutateAsync({ row: beatriz, reason: "stepped back" })
        .catch(() => undefined);
    });
    expect(harness.rowsOn(ACTIVE_TAB)).toEqual([diogo, beatriz]);
    expect(harness.rowsOn(PAST_TAB)).toEqual([rui]);
    expect(invalidate).not.toHaveBeenCalled();
  });

  it("puts a granted row at the top of active and leaves past alone", async () => {
    const harness = createQueueHarness(ambassadorQueue, { demoMode: false });
    harness.seedTab(ACTIVE_TAB, [diogo, beatriz]);
    harness.seedTab(PAST_TAB, [rui]);
    const granted: AdminAmbassadorDTO = {
      ...carla,
      id: "granted-carla",
      grantedAt: "2026-12-02T10:00:00.000Z",
    };
    vi.mocked(grantAmbassador).mockResolvedValue(granted);
    const { result } = renderHook(() => useGrantAmbassador(), {
      wrapper: harness.wrapper,
    });
    await act(async () => {
      await result.current.mutateAsync({
        member: { slug: carla.member.slug, name: "Carla" },
        focusArea: carla.focusArea,
        reason: "runs the careers circle",
      });
    });
    expect(harness.rowsOn(ACTIVE_TAB)).toEqual([granted, diogo, beatriz]);
    expect(harness.rowsOn(PAST_TAB)).toEqual([rui]);
  });

  it("replaces a focus change in place and adds it to no tab that lacked it", async () => {
    const harness = createQueueHarness(ambassadorQueue, { demoMode: false });
    harness.seedTab(ACTIVE_TAB, [diogo, beatriz]);
    vi.mocked(updateAmbassadorFocus).mockImplementation((id, focusArea) =>
      Promise.resolve({ ...fixtureRow(id), focusArea }),
    );
    const { result } = renderHook(() => useChangeAmbassadorFocus(), {
      wrapper: harness.wrapper,
    });

    await act(async () => {
      await result.current.mutateAsync({ row: carla, focusArea: "housing" });
    });
    expect(harness.rowsOn(ACTIVE_TAB)).toEqual([diogo, beatriz]);

    await act(async () => {
      await result.current.mutateAsync({ row: beatriz, focusArea: "housing" });
    });
    expect(harness.rowsOn(ACTIVE_TAB)).toEqual([
      diogo,
      { ...beatriz, focusArea: "housing" },
    ]);
  });
});
