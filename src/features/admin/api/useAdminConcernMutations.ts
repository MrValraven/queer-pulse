import {
  updateConcernStatus,
  type ConcernTriageStatus,
} from "./adminConcerns.api";
import { concernQueue } from "./useAdminConcerns";

export interface TriageConcernVars {
  id: string;
  status: ConcernTriageStatus;
}

/**
 * Move a governance concern through triage (reviewing / resolved / dismissed)
 * from the admin dashboard. Dual-mode: in demo mode the optimistic cache patch
 * IS the source of truth (no network, no invalidation, so the fixture never
 * goes stale); in live mode it calls `PATCH /intakes/:id` and reconciles by
 * invalidating on settle. Both modes patch the row's `status` on every cached
 * filter tab optimistically and roll back on error.
 */
export function useAdminConcernMutations() {
  const mutation = concernQueue.useDecision<
    TriageConcernVars,
    ConcernTriageStatus
  >({
    live: async ({ id, status }) => {
      await updateConcernStatus(id, status);
      return status;
    },
    demoResult: ({ status }) => status,
    logLabel: "admin.concern.triage",
    logContext: ({ id, status }) => ({ id, status }),
    rowChange: {
      kind: "optimisticUpdate",
      rowId: ({ id }) => id,
      update: (concern, { status }) => ({ ...concern, status }),
    },
  });

  return { triage: mutation.mutate, pending: mutation.isPending };
}
