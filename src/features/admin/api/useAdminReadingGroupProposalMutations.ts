import {
  approveReadingGroupProposal,
  archiveReadingGroupProposal,
  declineReadingGroupProposal,
  type ReadingGroupProposalDecision,
  type ReadingGroupProposalStatus,
} from "./adminReadingGroupProposals.api";
import { readingGroupProposalQueue } from "./useAdminReadingGroupProposals";

const STATUS_BY_DECISION: Record<
  ReadingGroupProposalDecision,
  ReadingGroupProposalStatus
> = {
  approve: "approved",
  decline: "declined",
  archive: "archived",
};

/**
 * How each decision reaches the backend. `decline` is separate because its
 * reason is REQUIRED and is the message the proposer is sent, so an empty one
 * is refused here rather than handed to the server to 400 on.
 */
const LIVE_CALL: Record<
  ReadingGroupProposalDecision,
  (id: string, note?: string) => Promise<unknown>
> = {
  approve: approveReadingGroupProposal,
  decline: (id, note) => {
    const reason = note?.trim() ?? "";
    if (!reason) {
      return Promise.reject(
        new Error("A declined proposal needs a reason the proposer can read."),
      );
    }
    return declineReadingGroupProposal(id, reason);
  },
  archive: archiveReadingGroupProposal,
};

export interface DecideReadingGroupProposalVars {
  id: string;
  decision: ReadingGroupProposalDecision;
  /** Required on `decline` (the proposer reads it), optional otherwise. */
  note?: string;
}

/**
 * Approve / decline / archive a reading-group proposal from the admin oversight
 * page. Dual-mode: in demo mode the optimistic cache patch IS the source of
 * truth (no network, no invalidation — the fixture never goes stale); in live
 * mode it calls `POST /admin/reading-group-proposals/:id/{approve|decline|archive}`
 * and reconciles by invalidating on settle. Both modes patch the row's `status`
 * across every cached filter tab optimistically and roll back on error. A
 * proposal another decision already claimed answers 409
 * `READING_GROUP_PROPOSAL_ALREADY_DECIDED`; the settle refetch then shows the
 * outcome that landed.
 */
export function useAdminReadingGroupProposalMutations() {
  const mutation = readingGroupProposalQueue.useDecision<
    DecideReadingGroupProposalVars,
    ReadingGroupProposalStatus
  >({
    live: async ({ id, decision, note }) => {
      await LIVE_CALL[decision](id, note);
      return STATUS_BY_DECISION[decision];
    },
    demoResult: ({ decision }) => STATUS_BY_DECISION[decision],
    logLabel: "admin.readingGroupProposal.decide",
    logContext: ({ id, decision }) => ({ id, decision }),
    rowChange: {
      kind: "optimisticUpdate",
      rowId: ({ id }) => id,
      update: (item, { decision, note }) => ({
        ...item,
        status: STATUS_BY_DECISION[decision],
        decidedAt: item.decidedAt ?? new Date().toISOString(),
        decisionNote: note?.trim() || item.decisionNote,
      }),
    },
  });

  return { decide: mutation.mutate, pending: mutation.isPending };
}
