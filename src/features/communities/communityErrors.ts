import {
  causeErrorKey,
  refusalCauseOverrides,
  SHARED_CAUSE_KEY,
  USE_SHARED_CAUSE,
  type CauseErrorCopy,
  type CauseErrorOverrides,
  type RefusalCauseKey,
} from "../../shared/api/causeErrorKey";
import type { TFunction } from "../../shared/i18n/types";
import type {
  CommunityRefusalCode,
  ForumRefusalCode,
} from "../../shared/refusals/refusalCodes.generated";
import type { OwnershipOfferCode } from "./api/communityOwnershipOffers.api";
import {
  causeErrorKeyWithSentences,
  type SentenceRule,
} from "./causeBySentence";

/**
 * The cause lines for every failed community write (posting, reacting,
 * joining, leaving, roster and role changes, bans, invitations, settings and
 * the owner's danger zone). One table here keeps every switch out of the
 * components; a component calls `communityErrorText(t, error)` and shows the
 * result.
 *
 * Every community route refusal carries a machine `code`, mapped by the
 * complete `COMMUNITY_REFUSAL_KEYS` below. A short sentence table remains for
 * the sentences other backend domains still send uncoded. Everything else
 * resolves through the shared classifier: offline, signed out, moderation
 * restriction, inactive membership, rate limited, server fault.
 */

/** PRD-514: each ownership offer refusal code to its own catalog line. A
 *  `Record` over the code union, so a code added to the API list without a
 *  line here fails the typecheck. */
export const OWNERSHIP_OFFER_ERROR_KEYS: Record<OwnershipOfferCode, string> = {
  OWNERSHIP_OFFER_OPEN: "communities:ownershipOffer.error.OWNERSHIP_OFFER_OPEN",
  OWNERSHIP_OFFER_NOT_FOUND:
    "communities:ownershipOffer.error.OWNERSHIP_OFFER_NOT_FOUND",
  OWNERSHIP_OFFER_ANSWERED:
    "communities:ownershipOffer.error.OWNERSHIP_OFFER_ANSWERED",
  OWNERSHIP_OFFER_EXPIRED:
    "communities:ownershipOffer.error.OWNERSHIP_OFFER_EXPIRED",
  OWNERSHIP_OFFER_CANCELLED:
    "communities:ownershipOffer.error.OWNERSHIP_OFFER_CANCELLED",
  OWNERSHIP_OFFER_OWNER_CHANGED:
    "communities:ownershipOffer.error.OWNERSHIP_OFFER_OWNER_CHANGED",
  OWNERSHIP_OFFER_RECIPIENT_NOT_MEMBER:
    "communities:ownershipOffer.error.OWNERSHIP_OFFER_RECIPIENT_NOT_MEMBER",
  OWNERSHIP_OFFER_SELF: "communities:ownershipOffer.error.OWNERSHIP_OFFER_SELF",
  OWNERSHIP_OFFER_ALREADY_OWNER:
    "communities:ownershipOffer.error.OWNERSHIP_OFFER_ALREADY_OWNER",
  OWNERSHIP_OFFER_HOUSE_ACCOUNT:
    "communities:ownershipOffer.error.OWNERSHIP_OFFER_HOUSE_ACCOUNT",
  OWNERSHIP_OFFER_MEMBER_NOT_FOUND:
    "communities:ownershipOffer.error.OWNERSHIP_OFFER_MEMBER_NOT_FOUND",
};

/** The table above speaks to the member answering an offer. The owner's own
 *  send and cancel reach two of those codes for a different reason (their
 *  member answered first, or the community left their hands), so every
 *  owner-side surface passes this as `extraOverrides` to get owner-worded
 *  lines. */
export const OWNERSHIP_OFFER_OWNER_SIDE_KEYS: CauseErrorOverrides = {
  OWNERSHIP_OFFER_ANSWERED:
    "communities:ownershipOffer.ownerError.OWNERSHIP_OFFER_ANSWERED",
  OWNERSHIP_OFFER_OWNER_CHANGED:
    "communities:ownershipOffer.ownerError.OWNERSHIP_OFFER_OWNER_CHANGED",
};

/**
 * Every refusal code the community routes send to its cause line, or
 * `USE_SHARED_CAUSE` where the shared cause and status line answer. The code
 * union is generated from the backend's refusal catalog
 * (`shared/refusals/refusalCodes.generated.ts`), so this map is complete: a
 * code the backend adds fails the typecheck until it gets an entry here.
 */
export const COMMUNITY_REFUSAL_KEYS = {
  COMMUNITY_LISTING_NEEDS_OPEN_TIER: "communities:error.cannotBeListed",
  COMMUNITY_OWNER_REVIEW_OWN_COMMUNITY: USE_SHARED_CAUSE,
  COMMUNITY_RESOURCE_SHELF_FULL: "communities:error.shelfFull",
  COMMUNITY_BAR_NO_SECOND_SIGNATORY:
    "communities:detail.modtools.ban.edit.noSecondSignatoryToast",
  COMMUNITY_RESOURCE_TITLE_REQUIRED: USE_SHARED_CAUSE,
  COMMUNITY_BAN_RULE_CONTRADICTION: USE_SHARED_CAUSE,
  COMMUNITY_SPACE_CANNOT_BE_LISTED: "communities:error.cannotBeListed",
  COMMUNITY_SUPPORT_OFFER_ANSWERED: "communities:error.offerAnswered",
  COMMUNITY_BAN_END_CONTRADICTION: USE_SHARED_CAUSE,
  COMMUNITY_NOT_FOUND: "communities:error.communityGone",
  COMMUNITY_REF_UNAVAILABLE: USE_SHARED_CAUSE,
  COMMUNITY_INVITATION_NOT_FOUND: "communities:error.inviteGone",
  COMMUNITY_JOIN_REQUEST_RESOLVED: "communities:error.requestResolved",
  COMMUNITY_JOIN_REQUEST_NOT_FOUND: USE_SHARED_CAUSE,
  COMMUNITY_MEMBER_PROFILE_NOT_FOUND: USE_SHARED_CAUSE,
  COMMUNITY_BAN_NOT_FOUND: "communities:error.banGone",
  COMMUNITY_OWNER_REVIEW_NOT_OPEN: USE_SHARED_CAUSE,
  COMMUNITY_SPACE_REQUEST_NOT_FOUND: USE_SHARED_CAUSE,
  COMMUNITY_ANNOUNCEMENT_STAFF_ONLY: "communities:error.announcementStaffOnly",
  COMMUNITY_RESTORE_STAFF_ONLY: "communities:error.restoreStaffOnly",
  COMMUNITY_REPORTS_STAFF_ONLY: "communities:error.reportsStaffOnly",
  COMMUNITY_PIN_STAFF_ONLY: "communities:error.pinStaffOnly",
  COMMUNITY_SPACE_REQUEST_OWNER_LEVEL_ONLY:
    "communities:error.spaceRequestOwnerLevel",
  COMMUNITY_MOD_ROLE_CHANGE_OWNER_LEVEL_ONLY:
    "communities:error.needsHigherRole",
  COMMUNITY_ACCESS_CHANGE_OWNER_LEVEL_ONLY: "communities:error.needsHigherRole",
  COMMUNITY_MOD_REMOVAL_OWNER_LEVEL_ONLY: "communities:error.needsHigherRole",
  COMMUNITY_FREEZE_STAFF_ONLY: "communities:error.needsStaffRole",
  COMMUNITY_UNFREEZE_STAFF_ONLY: "communities:error.needsStaffRole",
  COMMUNITY_ROSTER_MEMBERSHIP_REQUIRED: "communities:error.notOnRoster",
  COMMUNITY_POST_AUTHOR_ONLY: USE_SHARED_CAUSE,
  COMMUNITY_POST_EDIT_AUTHOR_ONLY: USE_SHARED_CAUSE,
  COMMUNITY_REPLY_EDIT_AUTHOR_ONLY: USE_SHARED_CAUSE,
  COMMUNITY_POST_AUTHOR_OR_STAFF_ONLY: "communities:error.authorOrStaffOnly",
  COMMUNITY_OWNER_LEVEL_REQUIRED: "communities:error.needsHigherRole",
  COMMUNITY_STAFF_ROLE_REQUIRED: "communities:error.needsStaffRole",
  COMMUNITY_OWNER_REVIEW_WITHDRAW_FORBIDDEN: USE_SHARED_CAUSE,
  COMMUNITY_CO_OWNER_APPOINT_OWNER_ONLY: "communities:error.needsHigherRole",
  COMMUNITY_CO_OWNER_ROLE_CHANGE_OWNER_ONLY:
    "communities:error.needsHigherRole",
  COMMUNITY_OWNER_ONLY: "communities:error.ownerOnly",
  COMMUNITY_CO_OWNER_REMOVAL_OWNER_ONLY: "communities:error.needsHigherRole",
  COMMUNITY_POST_NOT_FOUND: "communities:error.postGone",
  COMMUNITY_REPLY_NOT_FOUND: "communities:error.postGone",
  COMMUNITY_RESOURCE_NOT_FOUND: USE_SHARED_CAUSE,
  COMMUNITY_ROSTER_PRIVATE: USE_SHARED_CAUSE,
  COMMUNITY_BAR_DECIDED_MEANWHILE: USE_SHARED_CAUSE,
  COMMUNITY_SUPPORT_OFFER_NOT_FOUND: USE_SHARED_CAUSE,
  COMMUNITY_BAR_ALREADY_DECIDED: USE_SHARED_CAUSE,
  COMMUNITY_BAR_ALREADY_LIFTED: USE_SHARED_CAUSE,
  COMMUNITY_BAR_NOT_PENDING: USE_SHARED_CAUSE,
  COMMUNITY_BAN_RULE_STALE: "communities:error.banRuleStale",
  COMMUNITY_RESOURCE_ORDER_INCOMPLETE: USE_SHARED_CAUSE,
  COMMUNITY_OWNER_NOT_REMOVABLE: "communities:error.ownerCannotLeave",
  COMMUNITY_OWNER_HOUSE_ACCOUNT: "communities:error.houseAccountOwner",
  // The admin moderator list refuses a co-owner both ways: a co-owner holds
  // a staff seat of its own, so it is neither added as a moderator nor
  // removed from the moderator list there.
  COMMUNITY_CO_OWNER_NOT_MODERATOR: "communities:error.coOwnerNotModerator",
  COMMUNITY_OWNER_ROLE_FIXED: "communities:error.ownerRoleFixed",
  COMMUNITY_RESOURCE_LISTED_TWICE: USE_SHARED_CAUSE,
  COMMUNITY_OWNER_REVIEW_ALREADY_OPEN: "communities:error.ownerReviewOpen",
  // D1: every community, board and forum write in an archived community.
  COMMUNITY_ARCHIVED: "communities:error.archived",
  // D3: staff of a taken-down community, on every staff act.
  COMMUNITY_TAKEN_DOWN: "communities:error.takenDown",
  // D2: a frozen community holds approvals; the request stays pending.
  COMMUNITY_FROZEN_NO_APPROVALS: "communities:error.frozenNoApprovals",
  COMMUNITY_CO_OWNER_ALREADY_STAFF: "communities:error.coOwnerAlreadyStaff",
  // The admin moderator list: an appointment needs a second person behind
  // it, the owner already leads the moderators and stays on the list, and a
  // plain member has no moderator role to remove.
  COMMUNITY_ADMIN_MODERATOR_SELF_APPOINT:
    "communities:error.moderatorSelfAppoint",
  COMMUNITY_ADMIN_FOUNDER_ALREADY_MODERATOR:
    "communities:error.ownerAlreadyModerator",
  COMMUNITY_ADMIN_FOUNDER_NOT_REMOVABLE_AS_MODERATOR:
    "communities:error.ownerStaysModerator",
  COMMUNITY_ADMIN_MEMBER_NOT_MODERATOR: "communities:error.memberNotModerator",
  COMMUNITY_ADMIN_SPACE_REQUEST_NOT_FOUND: USE_SHARED_CAUSE,
  COMMUNITY_ADMIN_TAG_REQUEST_NOT_FOUND: USE_SHARED_CAUSE,
  // An admin offer of support while an earlier offer still waits.
  COMMUNITY_SUPPORT_OFFER_ALREADY_WAITING:
    "communities:error.supportOfferWaiting",
  COMMUNITY_UNDER_REVIEW_FROZEN: "communities:error.frozen",
  COMMUNITY_VOUCH_REQUIRED: "communities:error.needsVouch",
  COMMUNITY_FROZEN_BY_MODERATION: "communities:error.frozenByModeration",
  COMMUNITY_FEATURE_UNAVAILABLE: USE_SHARED_CAUSE,
  COMMUNITY_INVITATION_ANSWERED: "communities:error.inviteAnswered",
  COMMUNITY_INVITATION_NOT_YOURS: USE_SHARED_CAUSE,
  COMMUNITY_PARENT_PAUSED: "communities:error.parentPaused",
  COMMUNITY_ALREADY_MEMBER: "communities:error.alreadyMember",
  COMMUNITY_BAR_SELF_CONFIRM: USE_SHARED_CAUSE,
  COMMUNITY_OWNER_REVIEW_DAILY_LIMIT: "communities:error.ownerReviewDaily",
  COMMUNITY_OWN_ROLE_FIXED: "communities:error.ownRoleFixed",
  COMMUNITY_BAR_ALREADY_PERMANENT: USE_SHARED_CAUSE,
  COMMUNITY_BAN_NOTHING_TO_CHANGE: USE_SHARED_CAUSE,
  // Codes the community routes sent before the catalog existed.
  COMMUNITY_MEMBERS_ONLY: "communities:error.membersOnly",
  COMMUNITY_FROZEN: "communities:error.frozen",
  BANNED_FROM_COMMUNITY: "communities:error.banned",
  REAPPLY_TOO_SOON: "communities:error.reapplyTooSoon",
  COMMUNITY_JOIN_REQUEST_PENDING: "communities:error.requestPending",
  JOIN_REQUEST_ALREADY_ANSWERED: "communities:error.requestResolved",
  PARENT_MEMBERSHIP_REQUIRED: "communities:error.parentRequired",
  RULES_ACCEPTANCE_REQUIRED: "communities:error.rulesChanged",
  SUBCOMMUNITIES_NOT_ALLOWED: USE_SHARED_CAUSE,
  SUBCOMMUNITY_TIER_TOO_OPEN: "communities:error.spaceTierTooOpen",
  SUBCOMMUNITY_FEATURE_UNAVAILABLE: USE_SHARED_CAUSE,
  SPACES_ALREADY_ALLOWED: USE_SHARED_CAUSE,
  SPACE_REQUEST_ALREADY_OPEN: USE_SHARED_CAUSE,
  SPACE_REQUEST_NOT_OPEN: USE_SHARED_CAUSE,
  setup_checklist_unavailable_for_spaces:
    "communities:error.setupChecklistSpaces",
  // A bar a second moderator signed, or one the owner level placed, can only
  // be lifted or shortened by the owner or a co-owner.
  RATIFIED_BAR_NEEDS_OWNER_LEVEL:
    "communities:error.ratifiedBarNeedsOwnerLevel",
  OWNER_PLACED_BAN_NEEDS_OWNER_LEVEL:
    "communities:error.ownerPlacedBanNeedsOwnerLevel",
  // A permanent bar platform staff placed is the owner level's to lift too.
  STAFF_PLACED_BAN_NEEDS_OWNER_LEVEL:
    "communities:error.staffPlacedBanNeedsOwnerLevel",
  // Book clubs: a club names the book it is reading, holds no spaces, and
  // stays off the featured slot; a create or update with an unknown kind is
  // refused by name too.
  book_club_now_reading_required:
    "communities:error.bookClubNowReadingRequired",
  book_club_no_spaces: "communities:error.bookClubNoSpaces",
  community_kind_invalid: "communities:error.communityKindInvalid",
  book_club_cannot_be_featured: "communities:error.bookClubCannotBeFeatured",
  // A roster route named a member who is not on this community's roster. The
  // community routes answer an unknown account with the same code, so the
  // line never says whether an account exists.
  COMMUNITY_MEMBER_NOT_ON_ROSTER: "communities:error.memberGone",
  COMMUNITY_MEMBER_ACCOUNT_INACTIVE: USE_SHARED_CAUSE,
  GIVING_TOO_MANY_METHODS: USE_SHARED_CAUSE,
  GIVING_LINK_INVALID: USE_SHARED_CAUSE,
  GIVING_MBWAY_INVALID: USE_SHARED_CAUSE,
  GIVING_IBAN_INVALID: USE_SHARED_CAUSE,
  // PRD-514. Every refusal on the ownership offer routes has its own line.
  ...OWNERSHIP_OFFER_ERROR_KEYS,
} satisfies Record<CommunityRefusalCode, RefusalCauseKey>;

/** The forum codes a community surface names with its own community line:
 *  a thread whose community or post is gone. */
export const COMMUNITY_KEYS_FOR_FORUM_REFUSALS = {
  FORUM_COMMUNITY_NOT_FOUND: "communities:error.communityGone",
  FORUM_POST_NOT_FOUND: "communities:error.postGone",
  FORUM_POST_NOT_IN_THREAD: "communities:error.postGone",
} satisfies Partial<Record<ForumRefusalCode, string>>;

/** Backend machine `code` to catalog key, the maps above without their
 *  `USE_SHARED_CAUSE` entries. */
export const COMMUNITY_CODE_OVERRIDES: CauseErrorOverrides =
  refusalCauseOverrides(
    COMMUNITY_REFUSAL_KEYS,
    COMMUNITY_KEYS_FOR_FORUM_REFUSALS,
  );

/**
 * Sentences other backend domains still send without a `code` to a surface
 * that reads this table:
 *  - "Member not found": connections, messaging, admin-members, events,
 *    social, housing-viewings, early-access, moderation, member-suggestions
 *    and listings;
 *  - "Post not found": subprofile-posts and reports;
 *  - "Invitation not found" and "This invitation has already been answered":
 *    listings/listing-co-managers.service.ts.
 * Every community and admin community route sends a `code` now, and a coded
 * body never reaches these rules. Delete each rule once its last sender
 * gains a code.
 */
export const COMMUNITY_SENTENCE_RULES: readonly SentenceRule[] = [
  {
    pattern: /^(post|reply) not found/i,
    key: "communities:error.postGone",
  },
  { pattern: /^member not found/i, key: "communities:error.memberGone" },
  {
    pattern: /^invitation not found/i,
    key: "communities:error.inviteGone",
  },
  {
    pattern: /^this invitation has already been answered/i,
    key: "communities:error.inviteAnswered",
  },
];

/**
 * The cause line for a failed community write. `extraOverrides` lets one call
 * site say more than the table does for a code or status (a join's 404, say);
 * a code entry there wins over the table's entry for the same code.
 */
export function communityCause(
  error: unknown,
  extraOverrides?: CauseErrorOverrides,
): CauseErrorCopy {
  return causeErrorKeyWithSentences(error, {
    overrides: { ...COMMUNITY_CODE_OVERRIDES, ...extraOverrides },
    sentences: COMMUNITY_SENTENCE_RULES,
  });
}

/** The ready-to-show text for a failed community write. */
export function communityErrorText(
  t: TFunction,
  error: unknown,
  extraOverrides?: CauseErrorOverrides,
): string {
  const cause = communityCause(error, extraOverrides);
  return t(cause.key, cause.values);
}

/**
 * True when the failure is about the account itself (a moderation restriction
 * or an inactive membership) and leaves the thing acted on aside. A surface with
 * its own status-based refusal lines checks this first so a restricted
 * member's 403 never reads as the surface's own 403 reason.
 */
export function isAccountLevelCause(error: unknown): boolean {
  const key = causeErrorKey(error).key;
  return (
    key === SHARED_CAUSE_KEY.accountRestricted ||
    key === SHARED_CAUSE_KEY.notActive
  );
}
