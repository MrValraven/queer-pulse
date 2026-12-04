import { DEMO_HOUSING_REVIEW_QUEUE as DEMO_QUEUE } from "../adminHousingListings.data";
import { adminQueue } from "../queue/adminQueue";
import {
  decideHousingListing,
  getHousingReviewQueue,
  type AdminHousingListingDTO,
  type DecideHousingListingBody,
  type HousingReviewQueueSort,
  type HousingReviewQueueStatus,
} from "./adminHousingListings.api";

export const HOUSING_REVIEW_QUEUE_KEY = "admin-housing-review-queue";

/** The status the backend moves a listing into for each decision. Kept here so
 * the optimistic patch and the demo fixture agree with the server. */
const DECISION_STATUS: Record<
  DecideHousingListingBody["decision"],
  AdminHousingListingDTO["status"]
> = {
  approve: "live",
  request_changes: "question",
  reject: "rejected",
  take_down: "taken_down",
};

interface HousingReviewQueueTab {
  status: HousingReviewQueueStatus;
  sort: HousingReviewQueueSort;
}

/**
 * The housing review queue, paginated, riskiest first by default.
 *
 * Demo mode returns the colocated fixture and never touches the network: this
 * is a staff-only endpoint that 403s otherwise, and the fixture is fabricated
 * data that must never surface as platform truth. Live mode calls
 * `GET /admin/housing-listings?status&sort&page`, stopping once
 * `page * pageSize` reaches the server's real total.
 *
 * Demo mode sorts and filters the fixture the same way the backend does, so
 * the console demonstrates the real queue order: by risk (a tie falls back to
 * oldest first), newest or oldest. Rows are identified by `ref`.
 */
export const housingReviewQueue = adminQueue<
  AdminHousingListingDTO,
  HousingReviewQueueTab
>({
  keyPrefix: HOUSING_REVIEW_QUEUE_KEY,
  filterFields: ["status", "sort"],
  rowId: (listing) => listing.ref,
  fetchPage: ({ filter, pageParam }) =>
    getHousingReviewQueue({
      status: filter.status,
      sort: filter.sort,
      page: pageParam,
    }),
  demoRows: () => DEMO_QUEUE,
  demoOrder: (left, right, { sort }) => {
    if (sort === "risk" && left.riskScore !== right.riskScore) {
      return right.riskScore - left.riskScore;
    }
    const leftTime = Date.parse(left.createdAt);
    const rightTime = Date.parse(right.createdAt);
    return sort === "newest" ? rightTime - leftTime : leftTime - rightTime;
  },
  matchesFilter: (listing, { status }) =>
    status === "all" || listing.status === status,
});

/** One status tab of the housing review queue, in one sort order. */
export function useHousingReviewQueue(
  status: HousingReviewQueueStatus,
  sort: HousingReviewQueueSort,
) {
  const { query, rows, total } = housingReviewQueue.useList({ status, sort });
  return { ...query, listings: rows, total };
}

export interface DecideHousingListingVars extends DecideHousingListingBody {
  listing: AdminHousingListingDTO;
}

/**
 * Records one moderator decision.
 *
 * The decided row is dropped from every cached tab straight away in BOTH modes
 * so the moderator's working set shrinks as they go and they never re-decide a
 * row they just cleared, then live mode refetches to pick up the server's real
 * ordering and the notification the lister was sent. A failure puts the row
 * back where it was. The queue toasts failures locally, refusals included.
 */
export function useDecideHousingListing() {
  return housingReviewQueue.useDecision<
    DecideHousingListingVars,
    AdminHousingListingDTO
  >({
    demoResult: ({ listing, decision, reason }) => ({
      ...listing,
      status: DECISION_STATUS[decision],
      decision: {
        status: DECISION_STATUS[decision],
        reason: reason?.trim() ? reason.trim() : null,
        at: new Date().toISOString(),
      },
    }),
    live: ({ listing, decision, reason }) =>
      decideHousingListing(listing.ref, { decision, reason }),
    logLabel: "admin.housingListing.decide",
    logContext: ({ listing, decision }) => ({
      ref: listing.ref,
      decision,
    }),
    rowChange: {
      kind: "optimisticRemoval",
      rowId: ({ listing }) => listing.ref,
    },
  });
}
