import { act, renderHook, waitFor } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { ADMIN_CHANGEMAKER_NOMINATIONS } from "../adminChangemakerNominations.data";
import { createQueueHarness } from "../queue/queueTestHarness";
import {
  getAdminChangemakerNominations,
  triageChangemakerNomination,
  type AdminChangemakerNominationDTO,
} from "./adminChangemakerNominations.api";
import {
  changemakerNominationQueue,
  useAdminChangemakerNominations,
} from "./useAdminChangemakerNominations";
import { useTriageChangemakerNomination } from "./useTriageChangemakerNomination";

const demoHolder = vi.hoisted(() => ({ demoMode: false }));

vi.mock("../../../app/providers/DemoModeProvider", () => ({
  useDemoMode: () => ({ demoMode: demoHolder.demoMode }),
}));

vi.mock("./adminChangemakerNominations.api", async (importOriginal) => ({
  ...(await importOriginal<
    typeof import("./adminChangemakerNominations.api")
  >()),
  getAdminChangemakerNominations: vi.fn(),
  triageChangemakerNomination: vi.fn(),
}));

const pendingNomination = ADMIN_CHANGEMAKER_NOMINATIONS.find(
  (nomination) => nomination.status === "pending",
)!;
const approvedNomination = ADMIN_CHANGEMAKER_NOMINATIONS.find(
  (nomination) => nomination.status === "approved",
)!;

/** The nomination list has one tab, keyed by no filter values. */
const ONLY_TAB: Record<string, never> = {};

beforeEach(() => {
  vi.clearAllMocks();
  demoHolder.demoMode = false;
});

describe("changemaker nomination queue", () => {
  it("serves every demo nomination without the network", async () => {
    demoHolder.demoMode = true;
    const harness = createQueueHarness(changemakerNominationQueue, {
      demoMode: true,
    });
    const { result } = renderHook(() => useAdminChangemakerNominations(), {
      wrapper: harness.wrapper,
    });
    await waitFor(() =>
      expect(result.current.nominations).toEqual(ADMIN_CHANGEMAKER_NOMINATIONS),
    );
    expect(result.current.total).toBe(ADMIN_CHANGEMAKER_NOMINATIONS.length);
    expect(getAdminChangemakerNominations).not.toHaveBeenCalled();
  });

  it("updates the row with its review note and restores on error", async () => {
    const harness = createQueueHarness(changemakerNominationQueue, {
      demoMode: false,
    });
    harness.seedTab(ONLY_TAB, [pendingNomination, approvedNomination]);
    let rejectLive: (error: Error) => void = () => undefined;
    vi.mocked(triageChangemakerNomination).mockImplementation(
      () =>
        new Promise((_resolve, reject) => {
          rejectLive = reject;
        }),
    );
    const { result } = renderHook(() => useTriageChangemakerNomination(), {
      wrapper: harness.wrapper,
    });

    act(() =>
      result.current.triage({
        id: pendingNomination.id,
        status: "dismissed",
        reviewNote: "already featured",
      }),
    );
    await waitFor(() =>
      expect(harness.rowsOn(ONLY_TAB)?.[0]?.status).toBe("dismissed"),
    );
    expect(harness.rowsOn(ONLY_TAB)?.[0]?.reviewNote).toBe("already featured");
    expect(harness.rowsOn(ONLY_TAB)?.[1]).toEqual(approvedNomination);

    act(() => rejectLive(new Error("refused")));
    await waitFor(() =>
      expect(harness.rowsOn(ONLY_TAB)).toEqual([
        pendingNomination,
        approvedNomination,
      ]),
    );
  });

  it("clears the review note when none is given and refetches once a live triage settles", async () => {
    const harness = createQueueHarness(changemakerNominationQueue, {
      demoMode: false,
    });
    harness.seedTab(ONLY_TAB, [
      { ...pendingNomination, reviewNote: "earlier note" },
    ]);
    const approved: AdminChangemakerNominationDTO = {
      ...pendingNomination,
      status: "approved",
    };
    vi.mocked(triageChangemakerNomination).mockResolvedValue(approved);
    const invalidate = vi.spyOn(harness.queryClient, "invalidateQueries");
    const { result } = renderHook(() => useTriageChangemakerNomination(), {
      wrapper: harness.wrapper,
    });
    act(() =>
      result.current.triage({ id: pendingNomination.id, status: "approved" }),
    );
    await waitFor(() =>
      expect(invalidate).toHaveBeenCalledWith({
        queryKey: [changemakerNominationQueue.keyPrefix],
      }),
    );
    expect(harness.rowsOn(ONLY_TAB)?.[0]?.reviewNote).toBeNull();
    expect(triageChangemakerNomination).toHaveBeenCalledWith(
      pendingNomination.id,
      { status: "approved", reviewNote: undefined },
    );
  });
});
