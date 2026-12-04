import { act, renderHook, waitFor } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { ADMIN_READING_GROUP_PROPOSALS } from "../adminReadingGroupProposals.data";
import { createQueueHarness } from "../queue/queueTestHarness";
import {
  approveReadingGroupProposal,
  declineReadingGroupProposal,
  getAdminReadingGroupProposals,
  type AdminReadingGroupProposalDTO,
} from "./adminReadingGroupProposals.api";
import { useAdminReadingGroupProposalMutations } from "./useAdminReadingGroupProposalMutations";
import {
  readingGroupProposalQueue,
  useAdminReadingGroupProposals,
} from "./useAdminReadingGroupProposals";

const demoHolder = vi.hoisted(() => ({ demoMode: false }));

vi.mock("../../../app/providers/DemoModeProvider", () => ({
  useDemoMode: () => ({ demoMode: demoHolder.demoMode }),
}));

vi.mock("./adminReadingGroupProposals.api", async (importOriginal) => ({
  ...(await importOriginal<
    typeof import("./adminReadingGroupProposals.api")
  >()),
  approveReadingGroupProposal: vi.fn(),
  declineReadingGroupProposal: vi.fn(),
  getAdminReadingGroupProposals: vi.fn(),
}));

const pendingProposal = ADMIN_READING_GROUP_PROPOSALS.find(
  (proposal) => proposal.status === "pending",
)!;
const approvedProposal = ADMIN_READING_GROUP_PROPOSALS.find(
  (proposal) => proposal.status === "approved",
)!;

const PENDING_TAB = { format: "all", status: "pending" } as const;
const ALL_TAB = { format: "all", status: "all" } as const;

beforeEach(() => {
  vi.clearAllMocks();
  demoHolder.demoMode = false;
});

describe("reading group proposal queue", () => {
  it("serves the demo tab filtered by format and status without the network", async () => {
    demoHolder.demoMode = true;
    const harness = createQueueHarness(readingGroupProposalQueue, {
      demoMode: true,
    });
    const { result } = renderHook(
      () => useAdminReadingGroupProposals(pendingProposal.format, "pending"),
      { wrapper: harness.wrapper },
    );
    await waitFor(() =>
      expect(result.current.proposals.length).toBeGreaterThan(0),
    );
    expect(
      result.current.proposals.every(
        (proposal) =>
          proposal.status === "pending" &&
          proposal.format === pendingProposal.format,
      ),
    ).toBe(true);
    expect(getAdminReadingGroupProposals).not.toHaveBeenCalled();
  });

  it("a decision updates the row on every tab and restores on error", async () => {
    const harness = createQueueHarness(readingGroupProposalQueue, {
      demoMode: false,
    });
    harness.seedTab(PENDING_TAB, [pendingProposal]);
    harness.seedTab(ALL_TAB, [pendingProposal, approvedProposal]);
    let rejectLive: (error: Error) => void = () => undefined;
    vi.mocked(approveReadingGroupProposal).mockImplementation(
      () =>
        new Promise<AdminReadingGroupProposalDTO>((_resolve, reject) => {
          rejectLive = reject;
        }),
    );
    const { result } = renderHook(
      () => useAdminReadingGroupProposalMutations(),
      { wrapper: harness.wrapper },
    );

    act(() =>
      result.current.decide({
        id: pendingProposal.id,
        decision: "approve",
        note: "  welcome  ",
      }),
    );
    await waitFor(() =>
      expect(harness.rowsOn(PENDING_TAB)?.[0]?.status).toBe("approved"),
    );
    const decided = harness.rowsOn(ALL_TAB)?.[0];
    expect(decided?.status).toBe("approved");
    expect(decided?.decisionNote).toBe("welcome");
    expect(decided?.decidedAt).not.toBeNull();

    act(() => rejectLive(new Error("refused")));
    await waitFor(() =>
      expect(harness.rowsOn(PENDING_TAB)).toEqual([pendingProposal]),
    );
    expect(harness.rowsOn(ALL_TAB)).toEqual([
      pendingProposal,
      approvedProposal,
    ]);
  });

  it("refuses a live decline with no reason, rolls back, and refetches once settled", async () => {
    const harness = createQueueHarness(readingGroupProposalQueue, {
      demoMode: false,
    });
    harness.seedTab(ALL_TAB, [pendingProposal]);
    const invalidate = vi.spyOn(harness.queryClient, "invalidateQueries");
    const onError = vi.fn();
    const { result } = renderHook(
      () => useAdminReadingGroupProposalMutations(),
      { wrapper: harness.wrapper },
    );

    act(() =>
      result.current.decide(
        { id: pendingProposal.id, decision: "decline", note: "   " },
        { onError },
      ),
    );
    await waitFor(() => expect(onError).toHaveBeenCalled());
    expect((onError.mock.calls[0]?.[0] as Error).message).toBe(
      "A declined proposal needs a reason the proposer can read.",
    );
    expect(declineReadingGroupProposal).not.toHaveBeenCalled();
    expect(harness.rowsOn(ALL_TAB)).toEqual([pendingProposal]);
    await waitFor(() =>
      expect(invalidate).toHaveBeenCalledWith({
        queryKey: [readingGroupProposalQueue.keyPrefix],
      }),
    );
  });
});
