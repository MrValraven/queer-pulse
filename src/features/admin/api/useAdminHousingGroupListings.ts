import { ADMIN_GROUP_LISTING_QUEUE_DEMO } from "../adminHousingGroupListings.data";
import { adminQueue } from "../queue/adminQueue";
import {
  getGroupListingQueue,
  setGroupListingStatus,
  type AdminGroupListingQueueDTO,
  type GroupListingQueueFilter,
  type GroupListingStatus,
} from "./adminHousingGroupListings.api";

/** Shared prefix for every queue page. The full key also carries `demoMode`,
 *  the active status filter and the group slug. */
export const GROUP_LISTING_QUEUE_KEY = "admin-group-listing-queue";

interface GroupListingQueueTab {
  status: GroupListingQueueFilter;
  groupSlug: string;
}

/**
 * The group-listing review queue, paginated, riskiest first.
 *
 * Demo mode returns the colocated fixture and never touches the network: this
 * is a moderator-only endpoint that 403s otherwise, and the fixture is
 * fabricated data that must never surface as platform truth. Live mode calls
 * `GET /admin/housing-groups/listings/queue?status&group&page`, stopping once
 * `page * pageSize` reaches the server's real total.
 *
 * Demo mode filters and sorts the fixture exactly as the backend orders the
 * real queue (riskiest first, then newest), so the console demonstrates the
 * order a moderator will actually meet. The group narrows the demo rows only;
 * a decided row leaves a tab by its status alone.
 */
export const groupListingQueue = adminQueue<
  AdminGroupListingQueueDTO,
  GroupListingQueueTab
>({
  keyPrefix: GROUP_LISTING_QUEUE_KEY,
  filterFields: ["status", "groupSlug"],
  fetchPage: ({ filter, pageParam, signal }) =>
    getGroupListingQueue(
      {
        page: pageParam,
        status: filter.status === "all" ? undefined : filter.status,
        group: filter.groupSlug || undefined,
      },
      signal,
    ),
  demoRows: ({ groupSlug }) =>
    ADMIN_GROUP_LISTING_QUEUE_DEMO.filter(
      (listing) => !groupSlug || listing.groupSlug === groupSlug,
    ),
  demoOrder: (left, right) => {
    if (left.riskScore !== right.riskScore) {
      return right.riskScore - left.riskScore;
    }
    return Date.parse(right.createdAt) - Date.parse(left.createdAt);
  },
  matchesFilter: (listing, { status }) =>
    status === "all" || listing.status === status,
});

/** One status tab of the group-listing review queue, for one group or all. */
export function useGroupListingQueue(
  filter: GroupListingQueueFilter,
  groupSlug: string,
) {
  const { query, rows, total } = groupListingQueue.useList({
    status: filter,
    groupSlug,
  });
  return { ...query, listings: rows, total };
}

export interface DecideGroupListingVars {
  listing: AdminGroupListingQueueDTO;
  status: GroupListingStatus;
  reason?: string;
}

function decidedGroupListing({
  listing,
  status,
  reason,
}: DecideGroupListingVars): AdminGroupListingQueueDTO {
  return {
    ...listing,
    status,
    decidedAt: new Date().toISOString(),
    decisionReason: reason?.trim() ? reason.trim() : null,
  };
}

/**
 * Record one review decision.
 *
 * The row is patched in place across every cached tab in BOTH modes (the
 * optimistic patch is demo mode's only source of truth), and then dropped from
 * any tab whose status filter it no longer matches, so a moderator working the
 * "waiting" tab watches their queue shrink and never re-decides a row they
 * just cleared. Live mode refetches afterwards to pick up the server's real
 * ordering. A failure puts every tab back exactly as it was. The queue toasts
 * failures locally.
 */
export function useDecideGroupListing() {
  return groupListingQueue.useDecision<
    DecideGroupListingVars,
    AdminGroupListingQueueDTO
  >({
    live: ({ listing, status, reason }) =>
      setGroupListingStatus(listing.id, { status, reason }),
    demoResult: decidedGroupListing,
    logLabel: "admin.groupListing.setStatus",
    logContext: ({ listing, status }) => ({ id: listing.id, status }),
    rowChange: { kind: "optimisticRow", row: decidedGroupListing },
  });
}
