import { ADMIN_COMMUNITIES_KEY } from "./useAdminCommunities";
import {
  approveCommunitySpaceRequest,
  declineCommunitySpaceRequest,
  type AdminCommunitySpaceRequestStatus,
} from "./adminCommunitySpaceRequests.api";
import { communitySpaceRequestQueue } from "./useAdminCommunitySpaceRequests";

export type SpaceRequestDecision = "approve" | "decline";

interface DecideVariables {
  id: string;
  decision: SpaceRequestDecision;
  reason?: string;
}

const STATUS_BY_DECISION: Record<
  SpaceRequestDecision,
  AdminCommunitySpaceRequestStatus
> = {
  approve: "approved",
  decline: "declined",
};

/**
 * Approve / decline a "Request spaces" submission from the admin review
 * queue. Dual-mode: in demo mode the optimistic cache patch IS the source of
 * truth (no network, no invalidation); in live mode it calls
 * `POST /admin/community-space-requests/:id/{approve|decline}` and
 * reconciles by invalidating on settle. Both modes patch the row's `status`
 * across every cached filter tab optimistically, drop it from tabs whose
 * status it no longer matches, and roll back on error. A
 * 409 `SPACE_REQUEST_NOT_OPEN` (an admin approving a request a manual
 * settings switch already closed) rolls back and the live invalidate then
 * refreshes the row to its real state; the page shows a specific toast for
 * that code.
 */
export function useDecideCommunitySpaceRequest() {
  const mutation = communitySpaceRequestQueue.useDecision<
    DecideVariables,
    unknown
  >({
    live: ({ id, decision, reason }) =>
      decision === "approve"
        ? approveCommunitySpaceRequest(id)
        : declineCommunitySpaceRequest(id, reason),
    demoResult: () => null,
    rowChange: {
      kind: "optimisticUpdate",
      rowId: ({ id }) => id,
      update: (request, { decision, reason }) => ({
        ...request,
        status: STATUS_BY_DECISION[decision],
        declineReason:
          decision === "decline" ? (reason ?? null) : request.declineReason,
      }),
    },
    // Approving flips the community's "Allow spaces" setting.
    alsoInvalidate: () => [[ADMIN_COMMUNITIES_KEY]],
  });
  return { decide: mutation.mutate, pending: mutation.isPending };
}
