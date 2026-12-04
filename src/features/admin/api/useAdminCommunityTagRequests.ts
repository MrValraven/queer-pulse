import { adminQueue } from "../queue/adminQueue";
import {
  getAdminCommunityTagRequests,
  type AdminCommunityTagRequestDTO,
  type CommunityTagRequestStatus,
} from "./communityTagRequests.api";

export type AdminCommunityTagRequestFilter = CommunityTagRequestStatus | "all";

/**
 * Platform-wide community tag-request list for the admin review queue,
 * paginated and filterable by status. Demo mode returns the colocated
 * fixture (filtered client-side) as a single synthetic page and never hits
 * the network — this is a Moderator/Admin-only endpoint that 403s for anyone
 * else. Live mode calls `GET /admin/community-tag-requests?page&status`,
 * stopping once `page * pageSize` reaches the server's real `total`. Mirrors
 * `useAdminResourceSuggestions`.
 */
export const communityTagRequestQueue = adminQueue<
  AdminCommunityTagRequestDTO,
  { status: AdminCommunityTagRequestFilter }
>({
  keyPrefix: "admin-community-tag-requests",
  filterFields: ["status"],
  fetchPage: ({ filter, pageParam }) =>
    getAdminCommunityTagRequests({
      page: pageParam,
      status: filter.status === "all" ? undefined : filter.status,
    }),
  demoRows: async () =>
    (await import("../adminCommunityTagRequests.data"))
      .ADMIN_COMMUNITY_TAG_REQUESTS,
  matchesFilter: (request, { status }) =>
    status === "all" || request.status === status,
});

/** One status tab of the community tag-request queue. */
export function useAdminCommunityTagRequests(
  filter: AdminCommunityTagRequestFilter,
) {
  const { query, rows, total } = communityTagRequestQueue.useList({
    status: filter,
  });
  return { ...query, requests: rows, total };
}
