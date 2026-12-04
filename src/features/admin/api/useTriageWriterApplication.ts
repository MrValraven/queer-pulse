import { triageWriterApplication } from "./adminWriterApplications.api";
import { writerApplicationQueue } from "./useAdminWriterApplications";

export interface TriageWriterApplicationVars {
  id: string;
  status: "approved" | "declined";
  reviewNote?: string;
}

/**
 * Approve/decline a magazine writer application from the admin queue.
 * Dual-mode, mirrors `useAdminConcernMutations`: demo mode's optimistic
 * cache patch is the source of truth (no network); live mode calls
 * `PATCH /admin/magazine-writer-applications/:id` and reconciles on settle.
 */
export function useTriageWriterApplication() {
  const mutation = writerApplicationQueue.useDecision<
    TriageWriterApplicationVars,
    void
  >({
    live: async ({ id, status, reviewNote }) => {
      await triageWriterApplication(id, { status, reviewNote });
    },
    logLabel: "admin.writerApplication.triage",
    logContext: ({ id, status }) => ({ id, status }),
    rowChange: {
      kind: "optimisticUpdate",
      rowId: ({ id }) => id,
      update: (application, { status, reviewNote }) => ({
        ...application,
        status,
        reviewNote: reviewNote ?? null,
      }),
    },
  });

  return { triage: mutation.mutate, pending: mutation.isPending };
}
