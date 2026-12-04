import { triageChangemakerNomination } from "./adminChangemakerNominations.api";
import { changemakerNominationQueue } from "./useAdminChangemakerNominations";

export interface TriageChangemakerNominationVars {
  id: string;
  status: "approved" | "dismissed";
  reviewNote?: string;
}

/**
 * Approve/dismiss a Change Makers nomination from the admin queue (COM-17:
 * nominations used to be a one-way black hole). Dual-mode, mirrors
 * `useTriageWriterApplication` exactly: demo mode's optimistic cache patch is
 * the source of truth (no network); live mode calls
 * `PATCH /admin/changemaker-nominations/:id` and reconciles on settle.
 */
export function useTriageChangemakerNomination() {
  const mutation = changemakerNominationQueue.useDecision<
    TriageChangemakerNominationVars,
    void
  >({
    live: async ({ id, status, reviewNote }) => {
      await triageChangemakerNomination(id, { status, reviewNote });
    },
    logLabel: "admin.changemakerNomination.triage",
    logContext: ({ id, status }) => ({ id, status }),
    rowChange: {
      kind: "optimisticUpdate",
      rowId: ({ id }) => id,
      update: (nomination, { status, reviewNote }) => ({
        ...nomination,
        status,
        reviewNote: reviewNote ?? null,
      }),
    },
  });

  return { triage: mutation.mutate, pending: mutation.isPending };
}
