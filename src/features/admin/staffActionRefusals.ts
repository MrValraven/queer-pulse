import { apiErrorCode } from "../../shared/api/causeErrorKey";

/**
 * The staff-action refusals the admin surfaces name in their own words
 * (SEC-141, SEC-146). Each backend `code` maps to one catalog line, so a
 * moderator reads the real reason a decision was refused and what to do next:
 *
 *  - `VERIFICATION_SELF_REVIEW` (403): the actor's own verification, on
 *    `PATCH /admin/verifications/:userId`, `PATCH /admin/verifications/requests/:id`
 *    and per item in `POST /admin/verifications/requests/bulk`.
 *  - `VERIFICATION_TARGET_OUTRANKS_ACTOR` (403): an admin's verification
 *    decided by a moderator, on the same three routes.
 *  - `MEMBER_VERIFY_SELF` (403): `POST /admin/members/:id/verify` on yourself.
 *  - `RESTRICTION_LIFT_SELF` (403): `PATCH /admin/members/:id/restriction` on
 *    your own restriction.
 *  - `PROMOTION_TARGET_RESTRICTED` (409): `PATCH /admin/members/:id/role` or
 *    `POST /admin/members/:id/staff-roles` on a member whose restriction is
 *    still in force. Lifting it is its own audited act.
 *
 * Second reviewer and decided-once refusals on the listing and triage queues
 * (SEC-143, SEC-144):
 *
 *  - `EDIT_SUGGESTION_SELF_REVIEW`, `EDIT_SUGGESTION_OWN_LISTING` and
 *    `EDIT_SUGGESTION_OVERRIDE_NEEDS_ADMIN` (403) and
 *    `EDIT_SUGGESTION_ALREADY_DECIDED` (409), on
 *    `PATCH /admin/listings/edit-suggestions/:id`.
 *  - `LISTING_STATUS_SELF_REVIEW` (403), on `PATCH /admin/listings/:ref/status`
 *    and `PATCH /admin/listings/bulk-status` (whose body also names the
 *    `refs`, see `bulkListingStatusRefusal`).
 *  - `LISTING_BADGE_SELF_REVIEW` (403), on
 *    `PATCH /admin/listings/:ref/queer-owned-verified`.
 *  - `HOUSING_LISTING_SELF_REVIEW` (403), on the housing listing decision.
 *  - `HOUSING_GROUP_LISTING_SELF_REVIEW` (403), on the group listing status
 *    and on putting a hidden group listing back.
 *  - `PARTNER_SELF_REVIEW` (403), on `PATCH /admin/partners/applications/:id`.
 *  - `READING_GROUP_PROPOSAL_ALREADY_DECIDED` (409), on a reading-group
 *    proposal approve, decline or archive.
 *
 * Branch on the code only; the backend's prose is a fallback for older clients.
 */
export const STAFF_ACTION_REFUSAL_KEY_BY_CODE: Readonly<
  Record<string, string>
> = {
  VERIFICATION_SELF_REVIEW: "admin:verifications.refusal.selfReview",
  VERIFICATION_TARGET_OUTRANKS_ACTOR:
    "admin:verifications.refusal.targetOutranksActor",
  MEMBER_VERIFY_SELF: "admin:moderation.refusal.memberVerifySelf",
  RESTRICTION_LIFT_SELF: "admin:moderation.refusal.restrictionLiftSelf",
  PROMOTION_TARGET_RESTRICTED:
    "admin:moderation.refusal.promotionTargetRestricted",
  EDIT_SUGGESTION_SELF_REVIEW: "admin:editSuggestions.refusal.selfReview",
  EDIT_SUGGESTION_OWN_LISTING: "admin:editSuggestions.refusal.ownListing",
  EDIT_SUGGESTION_ALREADY_DECIDED:
    "admin:editSuggestions.refusal.alreadyDecided",
  EDIT_SUGGESTION_OVERRIDE_NEEDS_ADMIN:
    "admin:editSuggestions.refusal.overrideNeedsAdmin",
  LISTING_STATUS_SELF_REVIEW: "admin:adminListings.refusal.statusSelfReview",
  LISTING_BADGE_SELF_REVIEW: "admin:adminListings.refusal.badgeSelfReview",
  HOUSING_LISTING_SELF_REVIEW: "admin:housingListings.refusal.selfReview",
  HOUSING_GROUP_LISTING_SELF_REVIEW:
    "admin:groupListingQueue.refusal.selfReview",
  PARTNER_SELF_REVIEW: "admin:partners.refusal.selfReview",
  READING_GROUP_PROPOSAL_ALREADY_DECIDED:
    "admin:adminReadingGroupProposals.refusal.alreadyDecided",
};

/** The 409 codes that mean somebody else already decided the row, so the
 *  queue the reviewer is looking at is stale and should be read again. */
const ALREADY_DECIDED_CODES: ReadonlySet<string> = new Set([
  "EDIT_SUGGESTION_ALREADY_DECIDED",
  "READING_GROUP_PROPOSAL_ALREADY_DECIDED",
]);

/** True when the refusal says another decision already landed on the row. */
export function isAlreadyDecidedRefusal(error: unknown): boolean {
  const code = apiErrorCode(error);
  return code !== null && ALREADY_DECIDED_CODES.has(code);
}

/**
 * The bulk status refusal: `PATCH /admin/listings/bulk-status` refuses the
 * whole batch with 403 `LISTING_STATUS_SELF_REVIEW` when the reviewer runs or
 * suggested any listing in it, and names those listings in `refs`. Null for
 * any other error. `count` is how many listings caused it (at least 1).
 */
export function bulkListingStatusRefusal(
  error: unknown,
): { key: string; count: number } | null {
  if (apiErrorCode(error) !== "LISTING_STATUS_SELF_REVIEW") return null;
  const data = (error as { data?: unknown }).data;
  const refs =
    typeof data === "object" && data !== null
      ? (data as { refs?: unknown }).refs
      : undefined;
  const count = Array.isArray(refs) ? refs.length : 0;
  return {
    key: "admin:adminListings.refusal.bulkStatusSelfReview",
    count: Math.max(count, 1),
  };
}

/** The catalog key for a known refusal `code`, or null for any other code
 *  (including none). Used directly for the bulk result's per-item `code`. */
export function staffActionRefusalKeyForCode(
  code: string | null | undefined,
): string | null {
  if (!code || !Object.hasOwn(STAFF_ACTION_REFUSAL_KEY_BY_CODE, code)) {
    return null;
  }
  return STAFF_ACTION_REFUSAL_KEY_BY_CODE[code] ?? null;
}

/** The catalog key naming why a staff action was refused, or null when the
 *  error carries none of the codes above (the caller keeps its own line). */
export function staffActionRefusalKey(error: unknown): string | null {
  return staffActionRefusalKeyForCode(apiErrorCode(error));
}

/** The distinct refusal lines behind a bulk result's `failed` items, in the
 *  order they first appear. Items without a known `code` (a missing id, an
 *  illegal transition) add nothing; the toast's count already covers them. */
export function bulkRefusalLines(
  failedItems: readonly { code?: string }[],
): string[] {
  const keys = failedItems
    .map((item) => staffActionRefusalKeyForCode(item.code))
    .filter((key): key is string => key !== null);
  return [...new Set(keys)];
}
