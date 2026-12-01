import type { MyListingClaimDTO } from "../../listBusiness/api/listingClaims.api";
import { sampleDateTime } from "../shared/sampleDates";

/** The review turnaround the claim card counts against, the published
 *  figure the admin fixtures carry too. */
const CLAIM_TURNAROUND_DAYS = 5;

/** Whole days the claim on this page has been waiting. */
const CLAIM_AGE_DAYS = 2;

/**
 * The claim the "Claims and disputes go to our team" card shows: the
 * `listing` the page already draws (the café), claimed a couple of days
 * before `today` and still waiting for our team, so the real claim card
 * prints its status, the wait so far and the date a decision is due. Dates
 * count from `today`, so the wait always reads as current. No note, so the
 * card stays short.
 */
export function buildSampleClaim(
  listing: { slug: string; name: string },
  today: Date,
): MyListingClaimDTO {
  const filedAt = sampleDateTime(today, -CLAIM_AGE_DAYS, 11, 20);
  const decisionDueAt = sampleDateTime(
    today,
    CLAIM_TURNAROUND_DAYS - CLAIM_AGE_DAYS,
    11,
    20,
  );
  return {
    id: `${listing.slug}-claim-1`,
    listingRef: "QPL-2026-0142",
    listingSlug: listing.slug,
    listingName: listing.name,
    claimant: null,
    note: null,
    status: "pending",
    reviewedBy: null,
    reviewedAt: null,
    createdAt: filedAt.toISOString(),
    reviewTurnaroundDays: CLAIM_TURNAROUND_DAYS,
    expectedDecisionBy: decisionDueAt.toISOString(),
    ageDays: CLAIM_AGE_DAYS,
  };
}
