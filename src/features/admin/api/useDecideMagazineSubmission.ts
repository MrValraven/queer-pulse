import {
  decideAdminMagazineSubmission,
  type MagazineSubmissionDecision,
  type MagazineSubmissionStatus,
} from "./adminMagazineSubmissions.api";
import { magazineSubmissionQueue } from "./useAdminMagazineSubmissions";

/** The status each decision lands the row on, mirroring the backend's
 *  `STATUS_FOR_DECISION` so the optimistic patch matches what commits. */
const STATUS_FOR_DECISION: Record<
  MagazineSubmissionDecision,
  MagazineSubmissionStatus
> = {
  accepted: "accepted",
  declined: "rejected",
  commissioned: "accepted",
};

export interface DecideMagazineSubmissionVars {
  id: string;
  decision: MagazineSubmissionDecision;
  replyNote?: string;
}

/**
 * Accept, decline, or commission a reader story submission from the admin
 * queue. Dual-mode, mirrors `useTriageWriterApplication`: demo mode's
 * optimistic cache patch is the source of truth (no network); live mode calls
 * `PATCH /admin/magazine-submissions/:id` and reconciles on settle.
 */
export function useDecideMagazineSubmission() {
  const mutation = magazineSubmissionQueue.useDecision<
    DecideMagazineSubmissionVars,
    void
  >({
    live: async ({ id, decision, replyNote }) => {
      await decideAdminMagazineSubmission(id, { decision, replyNote });
    },
    logLabel: "admin.magazineSubmission.decide",
    logContext: ({ id, decision }) => ({ id, decision }),
    rowChange: {
      kind: "optimisticUpdate",
      rowId: ({ id }) => id,
      update: (item, { decision, replyNote }) => ({
        ...item,
        decision,
        decisionNote: replyNote ?? null,
        status: STATUS_FOR_DECISION[decision],
        decidedAt: new Date().toISOString(),
      }),
    },
  });

  return { decide: mutation.mutate, pending: mutation.isPending };
}
