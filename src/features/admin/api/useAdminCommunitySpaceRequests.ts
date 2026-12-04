import { adminQueue } from "../queue/adminQueue";
import {
  getAdminCommunitySpaceRequests,
  type AdminCommunitySpaceRequestDTO,
  type AdminCommunitySpaceRequestStatus,
} from "./adminCommunitySpaceRequests.api";

export type AdminCommunitySpaceRequestFilter =
  AdminCommunitySpaceRequestStatus | "all";

const SPACE_REQUESTS_KEY_PREFIX = "admin-community-space-requests";

/** Shared prefix for every `useAdminCommunitySpaceRequests` infinite query
 *  (the full key also carries `demoMode` + the active filter). Exported so
 *  `useUpdateAdminCommunity` can refetch every filter tab at once without
 *  the key drifting out of sync. */
export const SPACE_REQUESTS_QUERY_KEY = [SPACE_REQUESTS_KEY_PREFIX] as const;

/**
 * Platform-wide "Request spaces" list for the admin review queue, paginated
 * and filterable by status. Demo mode returns the colocated fixture (filtered
 * client-side) as a single synthetic page and never hits the network: this
 * is a Moderator/Admin-only endpoint that 403s for anyone else. Live mode
 * calls `GET /admin/community-space-requests?page&status`, stopping once
 * `page * pageSize` reaches the server's real `total`. Mirrors
 * `useAdminCommunityTagRequests`.
 */
export const communitySpaceRequestQueue = adminQueue<
  AdminCommunitySpaceRequestDTO,
  { status: AdminCommunitySpaceRequestFilter }
>({
  keyPrefix: SPACE_REQUESTS_KEY_PREFIX,
  filterFields: ["status"],
  fetchPage: ({ filter, pageParam }) =>
    getAdminCommunitySpaceRequests({
      page: pageParam,
      status: filter.status === "all" ? undefined : filter.status,
    }),
  demoRows: async () =>
    (await import("../adminCommunitySpaceRequests.data"))
      .ADMIN_COMMUNITY_SPACE_REQUESTS,
  matchesFilter: (request, { status }) =>
    status === "all" || request.status === status,
});

/** One status tab of the "Request spaces" queue. */
export function useAdminCommunitySpaceRequests(
  filter: AdminCommunitySpaceRequestFilter,
) {
  const { query, rows, total } = communitySpaceRequestQueue.useList({
    status: filter,
  });
  return { ...query, requests: rows, total };
}
