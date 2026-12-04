import { reopenAdminMagazineSubmission } from "./adminMagazineSubmissions.api";
import { magazineSubmissionQueue } from "./useAdminMagazineSubmissions";

/**
 * Take a decline back on a reader story submission, putting it in the queue
 * again. Dual-mode and shaped exactly like `useDecideMagazineSubmission`: demo
 * mode's optimistic cache patch is the source of truth (no network); live mode
 * calls `POST /admin/magazine-submissions/:id/reopen` and reconciles on settle.
 *
 * The optimistic patch mirrors what the backend writes: the decision, its note
 * and its timestamp are cleared and the status goes back to `submitted`,
 * because clearing them is the only shape the queue shows again. The reopen
 * stamp goes up alongside, so the row still says the decline was taken back
 * rather than looking like one nobody ever decided. `reopenedBy` is left as it
 * was until the server answers: the browser knows the reopen happened, and it
 * does not know the acting admin's display name.
 *
 * `onSuccess` is where the caller closes its confirm dialog, so a failure
 * leaves the dialog open with the row untouched.
 */
export function useReopenMagazineSubmission() {
  const mutation = magazineSubmissionQueue.useDecision<string, void>({
    live: async (id) => {
      await reopenAdminMagazineSubmission(id);
    },
    logLabel: "admin.magazineSubmission.reopen",
    logContext: (id) => ({ id }),
    rowChange: {
      kind: "optimisticUpdate",
      rowId: (id) => id,
      update: (item) => ({
        ...item,
        status: "submitted",
        decision: null,
        decisionNote: null,
        decidedAt: null,
        reopenedAt: new Date().toISOString(),
        reopenCount: item.reopenCount + 1,
      }),
    },
  });

  return { reopen: mutation.mutate, pending: mutation.isPending };
}
