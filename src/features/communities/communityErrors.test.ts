import { describe, expect, it } from "vitest";
import { ApiError } from "../../shared/api/client";
import {
  COMMUNITY_CODE_OVERRIDES,
  communityCause,
  communityErrorText,
  isAccountLevelCause,
} from "./communityErrors";

const restricted = () =>
  new ApiError(403, "Your account is restricted", {
    code: "ACCOUNT_RESTRICTED",
  });

describe("communityCause: coded refusals", () => {
  it.each(Object.entries(COMMUNITY_CODE_OVERRIDES))(
    "maps the %s code to %s",
    (code, key) => {
      expect(communityCause(new ApiError(403, "x", { code }))).toEqual({ key });
    },
  );

  it("names the space refusal of a checklist dismissal", () => {
    expect(
      communityCause(
        new ApiError(400, "x", {
          code: "setup_checklist_unavailable_for_spaces",
        }),
      ),
    ).toEqual({ key: "communities:error.setupChecklistSpaces" });
  });

  it("names a member who is off the roster by the roster code", () => {
    expect(
      communityCause(
        new ApiError(404, "Member not found", {
          code: "COMMUNITY_MEMBER_NOT_ON_ROSTER",
        }),
      ),
    ).toEqual({ key: "communities:error.memberGone" });
  });

  it("names the missing book", () => {
    expect(
      communityCause(
        new ApiError(400, "x", { code: "book_club_now_reading_required" }),
      ),
    ).toEqual({ key: "communities:error.bookClubNowReadingRequired" });
  });

  it("names the no-spaces refusal", () => {
    expect(
      communityCause(new ApiError(400, "x", { code: "book_club_no_spaces" })),
    ).toEqual({ key: "communities:error.bookClubNoSpaces" });
  });

  it("names the featured refusal", () => {
    expect(
      communityCause(
        new ApiError(400, "x", { code: "book_club_cannot_be_featured" }),
      ),
    ).toEqual({ key: "communities:error.bookClubCannotBeFeatured" });
  });
});

describe("communityCause: sentences other domains still send uncoded", () => {
  it.each([
    [404, "Post not found", "communities:error.postGone"],
    [404, "Reply not found", "communities:error.postGone"],
    [404, "Member not found", "communities:error.memberGone"],
    [404, "Invitation not found", "communities:error.inviteGone"],
    [
      409,
      "This invitation has already been answered",
      "communities:error.inviteAnswered",
    ],
  ])("reads %i %j as %s", (status, message, key) => {
    expect(communityCause(new ApiError(status, message))).toEqual({ key });
  });
});

describe("communityCause: the sentences every sender now codes (R3-11)", () => {
  it.each([
    [
      400,
      "The owner cannot be removed",
      "COMMUNITY_OWNER_NOT_REMOVABLE",
      "communities:error.ownerCannotLeave",
      "shared:apiError.reasonInvalid",
    ],
    [
      400,
      "Ownership cannot be transferred to the house account",
      "COMMUNITY_OWNER_HOUSE_ACCOUNT",
      "communities:error.houseAccountOwner",
      "shared:apiError.reasonInvalid",
    ],
    [
      404,
      "Community not found",
      "COMMUNITY_NOT_FOUND",
      "communities:error.communityGone",
      "shared:apiError.notFound",
    ],
  ])(
    "reads %i %j coded %s as %s, and the uncoded sentence as the shared line %s",
    (status, message, code, key, sharedKey) => {
      expect(communityCause(new ApiError(status, message, { code }))).toEqual({
        key,
      });
      // The sentence rule is gone, so an uncoded body names its status only.
      expect(communityCause(new ApiError(status, message))).toEqual({
        key: sharedKey,
      });
    },
  );
});

describe("communityCause: each catalog code keeps the line its sentence had", () => {
  it.each([
    // D1: the retired COMMUNITY_ARCHIVED_READ_ONLY,
    // COMMUNITY_ARCHIVED_NOT_EDITABLE and FORUM_COMMUNITY_ARCHIVED senders all
    // answer this one 409 now.
    [409, "COMMUNITY_ARCHIVED", "communities:error.archived"],
    [403, "COMMUNITY_UNDER_REVIEW_FROZEN", "communities:error.frozen"],
    [409, "COMMUNITY_PARENT_PAUSED", "communities:error.parentPaused"],
    [
      409,
      "COMMUNITY_FROZEN_BY_MODERATION",
      "communities:error.frozenByModeration",
    ],
    [
      403,
      "COMMUNITY_ROSTER_MEMBERSHIP_REQUIRED",
      "communities:error.notOnRoster",
    ],
    [409, "COMMUNITY_ALREADY_MEMBER", "communities:error.alreadyMember"],
    [400, "COMMUNITY_OWNER_ROLE_FIXED", "communities:error.ownerRoleFixed"],
    [403, "COMMUNITY_OWN_ROLE_FIXED", "communities:error.ownRoleFixed"],
    [
      400,
      "COMMUNITY_SPACE_CANNOT_BE_LISTED",
      "communities:error.cannotBeListed",
    ],
    [
      400,
      "COMMUNITY_LISTING_NEEDS_OPEN_TIER",
      "communities:error.cannotBeListed",
    ],
    [
      403,
      "COMMUNITY_CO_OWNER_REMOVAL_OWNER_ONLY",
      "communities:error.needsHigherRole",
    ],
    [
      403,
      "COMMUNITY_MOD_REMOVAL_OWNER_LEVEL_ONLY",
      "communities:error.needsHigherRole",
    ],
    [
      403,
      "COMMUNITY_CO_OWNER_ROLE_CHANGE_OWNER_ONLY",
      "communities:error.needsHigherRole",
    ],
    [
      403,
      "COMMUNITY_CO_OWNER_APPOINT_OWNER_ONLY",
      "communities:error.needsHigherRole",
    ],
    [
      403,
      "COMMUNITY_MOD_ROLE_CHANGE_OWNER_LEVEL_ONLY",
      "communities:error.needsHigherRole",
    ],
    [
      403,
      "COMMUNITY_ACCESS_CHANGE_OWNER_LEVEL_ONLY",
      "communities:error.needsHigherRole",
    ],
    [403, "COMMUNITY_OWNER_ONLY", "communities:error.ownerOnly"],
    [403, "COMMUNITY_FREEZE_STAFF_ONLY", "communities:error.needsStaffRole"],
    [403, "COMMUNITY_UNFREEZE_STAFF_ONLY", "communities:error.needsStaffRole"],
    [
      403,
      "COMMUNITY_ANNOUNCEMENT_STAFF_ONLY",
      "communities:error.announcementStaffOnly",
    ],
    [
      400,
      "COMMUNITY_SUPPORT_OFFER_ANSWERED",
      "communities:error.offerAnswered",
    ],
    [
      409,
      "COMMUNITY_JOIN_REQUEST_RESOLVED",
      "communities:error.requestResolved",
    ],
    [422, "COMMUNITY_VOUCH_REQUIRED", "communities:error.needsVouch"],
    [404, "COMMUNITY_BAN_NOT_FOUND", "communities:error.banGone"],
    [400, "COMMUNITY_BAN_RULE_STALE", "communities:error.banRuleStale"],
    [
      429,
      "COMMUNITY_OWNER_REVIEW_DAILY_LIMIT",
      "communities:error.ownerReviewDaily",
    ],
    [
      409,
      "COMMUNITY_OWNER_REVIEW_ALREADY_OPEN",
      "communities:error.ownerReviewOpen",
    ],
    [409, "COMMUNITY_RESOURCE_SHELF_FULL", "communities:error.shelfFull"],
  ])("reads %i %s as %s", (status, code, key) => {
    expect(communityCause(new ApiError(status, "x", { code }))).toEqual({
      key,
    });
  });

  it("names an off-roster or plain-member caller of a staff act by the staff role code (D4)", () => {
    // The retired COMMUNITY_OWNER_OR_MOD_REQUIRED and
    // COMMUNITY_MODERATOR_REQUIRED senders answer with this code now.
    expect(
      communityCause(
        new ApiError(403, "x", { code: "COMMUNITY_STAFF_ROLE_REQUIRED" }),
      ),
    ).toEqual({ key: "communities:error.needsStaffRole" });
  });

  it.each([
    [403, "COMMUNITY_TAKEN_DOWN", "communities:error.takenDown"],
    [
      409,
      "COMMUNITY_FROZEN_NO_APPROVALS",
      "communities:error.frozenNoApprovals",
    ],
    [
      400,
      "COMMUNITY_CO_OWNER_ALREADY_STAFF",
      "communities:error.coOwnerAlreadyStaff",
    ],
    [
      400,
      "COMMUNITY_CO_OWNER_NOT_MODERATOR",
      "communities:error.coOwnerNotModerator",
    ],
    [
      400,
      "COMMUNITY_OWNER_HOUSE_ACCOUNT",
      "communities:error.houseAccountOwner",
    ],
    [
      403,
      "COMMUNITY_ADMIN_MODERATOR_SELF_APPOINT",
      "communities:error.moderatorSelfAppoint",
    ],
    [
      400,
      "COMMUNITY_ADMIN_FOUNDER_ALREADY_MODERATOR",
      "communities:error.ownerAlreadyModerator",
    ],
    [
      400,
      "COMMUNITY_ADMIN_FOUNDER_NOT_REMOVABLE_AS_MODERATOR",
      "communities:error.ownerStaysModerator",
    ],
    [
      400,
      "COMMUNITY_ADMIN_MEMBER_NOT_MODERATOR",
      "communities:error.memberNotModerator",
    ],
    [
      409,
      "COMMUNITY_SUPPORT_OFFER_ALREADY_WAITING",
      "communities:error.supportOfferWaiting",
    ],
  ])("names the new %i %s refusal with %s", (status, code, key) => {
    expect(communityCause(new ApiError(status, "x", { code }))).toEqual({
      key,
    });
  });

  it.each([
    "COMMUNITY_ADMIN_SPACE_REQUEST_NOT_FOUND",
    "COMMUNITY_ADMIN_TAG_REQUEST_NOT_FOUND",
  ])("reads the admin 404 %s as the shared gone line", (code) => {
    expect(COMMUNITY_CODE_OVERRIDES[code]).toBeUndefined();
    expect(communityCause(new ApiError(404, "x", { code }))).toEqual({
      key: "shared:apiError.notFound",
    });
  });

  it.each([
    [403, "COMMUNITY_STAFF_ROLE_REQUIRED", "communities:error.needsStaffRole"],
    [
      403,
      "COMMUNITY_OWNER_LEVEL_REQUIRED",
      "communities:error.needsHigherRole",
    ],
    [403, "COMMUNITY_REPORTS_STAFF_ONLY", "communities:error.reportsStaffOnly"],
    [403, "COMMUNITY_PIN_STAFF_ONLY", "communities:error.pinStaffOnly"],
    [403, "COMMUNITY_RESTORE_STAFF_ONLY", "communities:error.restoreStaffOnly"],
    [
      403,
      "COMMUNITY_SPACE_REQUEST_OWNER_LEVEL_ONLY",
      "communities:error.spaceRequestOwnerLevel",
    ],
    [
      403,
      "COMMUNITY_POST_AUTHOR_OR_STAFF_ONLY",
      "communities:error.authorOrStaffOnly",
    ],
  ])("names the cause of %i %s with its own line", (status, code, key) => {
    const cause = communityCause(new ApiError(status, "x", { code }));
    expect(cause).toEqual({ key });
    expect(cause.key).not.toBe("shared:apiError.forbidden");
  });

  it("names the bar that has nobody to sign it by its code, on every surface", () => {
    expect(
      communityCause(
        new ApiError(400, "x", { code: "COMMUNITY_BAR_NO_SECOND_SIGNATORY" }),
      ),
    ).toEqual({
      key: "communities:detail.modtools.ban.edit.noSecondSignatoryToast",
    });
  });
});

describe("communityCause: shared fallbacks", () => {
  it("names the moderation restriction ahead of a sentence", () => {
    expect(communityCause(restricted())).toEqual({
      key: "shared:apiError.accountRestricted",
    });
  });

  it("names the inactive membership", () => {
    expect(
      communityCause(
        new ApiError(403, "Active membership required", {
          code: "ACTIVE_MEMBERSHIP_REQUIRED",
        }),
      ),
    ).toEqual({ key: "shared:apiError.notActive" });
  });

  it("falls back to the shared status line for an unknown refusal", () => {
    expect(communityCause(new ApiError(403, "Something else"))).toEqual({
      key: "shared:apiError.forbidden",
    });
    expect(communityCause(new ApiError(429, "Too Many Requests"))).toEqual({
      key: "shared:apiError.reasonRateLimited",
    });
    expect(communityCause(new ApiError(503, "Unavailable"))).toEqual({
      key: "shared:apiError.serverFault",
    });
    expect(communityCause(new ApiError(401, "Unauthorized"))).toEqual({
      key: "shared:apiError.signedOut",
    });
    expect(communityCause(new ApiError(408, "Request timed out"))).toEqual({
      key: "shared:apiError.timedOut",
    });
  });

  it("names the lost connection for a non-ApiError", () => {
    expect(communityCause(new TypeError("Failed to fetch"))).toEqual({
      key: "shared:apiError.noConnection",
    });
  });

  it("lets a caller add a status line without losing the table", () => {
    const extra = { 404: "communities:error.requestResolved" };
    expect(
      communityCause(new ApiError(404, "No open space request"), extra),
    ).toEqual({ key: "communities:error.requestResolved" });
    expect(
      communityCause(
        new ApiError(404, "Community not found", {
          code: "COMMUNITY_NOT_FOUND",
        }),
        extra,
      ),
    ).toEqual({ key: "communities:error.communityGone" });
  });
});

describe("communityErrorText", () => {
  it("resolves the key with the values through t", () => {
    const calls: Array<[string, unknown]> = [];
    const text = communityErrorText(
      (key, options) => {
        calls.push([key, options]);
        return `text:${key}`;
      },
      new ApiError(418, "teapot"),
    );
    expect(text).toBe("text:shared:apiError.refused");
    expect(calls).toEqual([["shared:apiError.refused", { status: 418 }]]);
  });
});

describe("isAccountLevelCause", () => {
  it("is true for a restriction and an inactive membership only", () => {
    expect(isAccountLevelCause(restricted())).toBe(true);
    expect(
      isAccountLevelCause(
        new ApiError(403, "Active membership required", {
          code: "ACTIVE_MEMBERSHIP_REQUIRED",
        }),
      ),
    ).toBe(true);
    expect(isAccountLevelCause(new ApiError(403, "Nope"))).toBe(false);
    expect(isAccountLevelCause(new TypeError("Failed to fetch"))).toBe(false);
  });
});
