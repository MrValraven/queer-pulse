import { describe, expect, it } from "vitest";
import { ApiError } from "../../shared/api/client";
import {
  bulkRefusalLines,
  staffActionRefusalKey,
  staffActionRefusalKeyForCode,
} from "./staffActionRefusals";

describe("staffActionRefusalKey", () => {
  it.each([
    [403, "VERIFICATION_SELF_REVIEW", "admin:verifications.refusal.selfReview"],
    [
      403,
      "VERIFICATION_TARGET_OUTRANKS_ACTOR",
      "admin:verifications.refusal.targetOutranksActor",
    ],
    [403, "MEMBER_VERIFY_SELF", "admin:moderation.refusal.memberVerifySelf"],
    [
      403,
      "RESTRICTION_LIFT_SELF",
      "admin:moderation.refusal.restrictionLiftSelf",
    ],
    [
      409,
      "PROMOTION_TARGET_RESTRICTED",
      "admin:moderation.refusal.promotionTargetRestricted",
    ],
  ])("maps a %i %s to its own line", (status, code, expectedKey) => {
    const error = new ApiError(status, "Refused", { code });
    expect(staffActionRefusalKey(error)).toBe(expectedKey);
  });

  it("returns null for an unknown code, an uncoded error and a network failure", () => {
    expect(
      staffActionRefusalKey(new ApiError(409, "Conflict", { code: "OTHER" })),
    ).toBeNull();
    expect(staffActionRefusalKey(new ApiError(403, "Forbidden"))).toBeNull();
    expect(staffActionRefusalKey(new TypeError("Failed to fetch"))).toBeNull();
  });

  it("ignores a code inherited from Object.prototype", () => {
    expect(staffActionRefusalKeyForCode("toString")).toBeNull();
  });
});

describe("bulkRefusalLines", () => {
  it("keeps one line per known code, in first-seen order, and skips uncoded items", () => {
    expect(
      bulkRefusalLines([
        { code: "VERIFICATION_TARGET_OUTRANKS_ACTOR" },
        {},
        { code: "VERIFICATION_SELF_REVIEW" },
        { code: "VERIFICATION_TARGET_OUTRANKS_ACTOR" },
      ]),
    ).toEqual([
      "admin:verifications.refusal.targetOutranksActor",
      "admin:verifications.refusal.selfReview",
    ]);
  });
});
