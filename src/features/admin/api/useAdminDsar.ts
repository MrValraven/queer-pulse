import { adminQueue } from "../queue/adminQueue";
import {
  getAdminDsarRequests,
  isDsarStalePaneRefusal,
  updateAdminDsarRequest,
  type AdminDsarRequestDTO,
  type AdminDsarStatus,
  type AdminDsarTargetStatus,
} from "./adminDsar.api";

export type AdminDsarFilter = AdminDsarStatus | "all";

const DSAR_QUERY_KEY = "admin-dsar";

/**
 * The data-subject request queue, closest statutory deadline first (the
 * backend owns that sort, so the order arrives already correct and no client
 * re-sort can disagree with the paging).
 *
 * Demo mode serves the colocated `ADMIN_DSAR_REQUESTS` fixture, sorted the
 * same way, as one synthetic page and never touches the network: this is a
 * Moderator/Admin endpoint that 403s otherwise, and the fixture is fabricated
 * data that must not surface as platform truth. Live mode calls
 * `GET /admin/dsar?page&status`, stopping once `page * pageSize` reaches the
 * server's real `total`.
 */
export const dsarQueue = adminQueue<
  AdminDsarRequestDTO,
  { status: AdminDsarFilter }
>({
  keyPrefix: DSAR_QUERY_KEY,
  filterFields: ["status"],
  fetchPage: ({ filter, pageParam }) =>
    getAdminDsarRequests({
      page: pageParam,
      ...(filter.status === "all" ? {} : { status: filter.status }),
    }),
  demoRows: async () => (await import("../adminDsar.data")).ADMIN_DSAR_REQUESTS,
  demoOrder: (first, second) => first.daysRemaining - second.daysRemaining,
  matchesFilter: (request, { status }) =>
    status === "all" || request.status === status,
});

/** One status tab of the data-subject request queue. */
export function useAdminDsarRequests(filter: AdminDsarFilter) {
  const { query, rows, total } = dsarQueue.useList({ status: filter });
  return { ...query, requests: rows, total };
}

export interface UpdateAdminDsarVars {
  request: AdminDsarRequestDTO;
  status: AdminDsarTargetStatus;
  outcomeNote: string;
}

/**
 * Move a request along and record the outcome, from the queue's detail pane.
 *
 * Demo mode never touches the network and resolves a synthesized row; live
 * mode calls `PATCH /admin/dsar/:id`. Either way the cache is written from the
 * RESULT once the decision succeeds, so a row only reads "resolved" once the
 * write is real and the member's notification has actually been fired. The
 * row then leaves any cached tab whose status it no longer matches. The
 * caller tells a 409 ("this moved on") apart from a genuine failure, so the
 * global error toast stays quiet.
 *
 * Live mode sends `expectedStatus`, the status the pane showed, so a request
 * someone else moved meanwhile is refused (409 `DSAR_STATUS_CHANGED`) and
 * nothing is overwritten. That refusal, and a request that no longer exists,
 * refetch the queue so the pane catches up.
 */
export function useUpdateAdminDsarRequest() {
  return dsarQueue.useDecision<
    UpdateAdminDsarVars,
    AdminDsarRequestDTO,
    unknown
  >({
    mutationKey: [DSAR_QUERY_KEY, "update"],
    live: ({ request, status, outcomeNote }) =>
      updateAdminDsarRequest(request.id, {
        status,
        expectedStatus: request.status,
        ...(outcomeNote ? { outcomeNote } : {}),
      }),
    demoResult: ({ request, status, outcomeNote }) => ({
      ...request,
      status,
      outcomeNote: outcomeNote || request.outcomeNote,
      respondedAt:
        status === "in_review" ? request.respondedAt : new Date().toISOString(),
      isOverdue: status === "in_review" ? request.isOverdue : false,
    }),
    logLabel: "admin.dsar.update",
    logContext: ({ request, status }) => ({ id: request.id, status }),
    rowChange: { kind: "resultRow", row: (updated) => updated },
    invalidateWhen: "never",
    shouldInvalidateAfterLiveError: isDsarStalePaneRefusal,
  });
}
