import {
  updateIntakeStatus,
  type AdminIntakeTriageStatus,
} from "./adminIntakes.api";
import { intakeQueue } from "./useAdminIntakes";

export interface TriageIntakeVars {
  id: string;
  status: AdminIntakeTriageStatus;
}

/**
 * Move one intake row through triage from the console. Dual-mode, mirroring
 * `useAdminConcernMutations`: in demo mode the optimistic cache patch IS the
 * source of truth (no network, no invalidation, so the fixture never goes
 * stale); in live mode it calls `PATCH /intakes/:id` and reconciles by
 * invalidating on settle. Both modes patch the row's status on every cached
 * filter tab optimistically and roll back on error.
 */
export function useAdminIntakeMutations() {
  const mutation = intakeQueue.useDecision<
    TriageIntakeVars,
    AdminIntakeTriageStatus
  >({
    live: async ({ id, status }) => {
      await updateIntakeStatus(id, status);
      return status;
    },
    demoResult: ({ status }) => status,
    logLabel: "admin.intake.triage",
    logContext: ({ id, status }) => ({ id, status }),
    rowChange: {
      kind: "optimisticUpdate",
      rowId: ({ id }) => id,
      update: (intake, { status }) => ({ ...intake, status }),
    },
  });

  return { triage: mutation.mutate, pending: mutation.isPending };
}
