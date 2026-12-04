import { updateInquiryStatus, type InquiryStatus } from "./adminInquiries.api";
import { inquiryQueue } from "./useAdminInquiries";

export interface HandleInquiryVars {
  id: string;
  status: InquiryStatus;
}

/**
 * Flip one inquiry between waiting and handled. Dual-mode like every other
 * admin queue: demo patches the cache and stops there, live calls
 * `PATCH /inquiries/:id` and invalidates on settle.
 *
 * "Handled" only ever means a human read it. QueerPulse sends no email, so
 * nothing here reaches the sender.
 *
 * The optimistic patch also nudges `unhandledCount` (the queue's
 * `adjustPageAfterRowChange`), because that number is the nav-facing badge and
 * demo mode never invalidates: without the nudge, marking a message handled in
 * the sandbox would leave the count frozen.
 */
export function useAdminInquiryMutations() {
  const mutation = inquiryQueue.useDecision<HandleInquiryVars, InquiryStatus>({
    live: async ({ id, status }) => {
      await updateInquiryStatus(id, status);
      return status;
    },
    demoResult: ({ status }) => status,
    logLabel: "admin.inquiry.status",
    logContext: ({ id, status }) => ({ id, status }),
    rowChange: {
      kind: "optimisticUpdate",
      rowId: ({ id }) => id,
      update: (inquiry, { status }) => ({ ...inquiry, status }),
    },
  });

  return { setStatus: mutation.mutate, pending: mutation.isPending };
}
