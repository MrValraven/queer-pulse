import { describe, expect, it } from "vitest";
import { ApiError } from "../../shared/api/client";
import { adminCommunityMemberErrorKey } from "./adminCommunityMemberErrors";

describe("adminCommunityMemberErrorKey", () => {
  it("names a member who is not on this community's roster", () => {
    expect(
      adminCommunityMemberErrorKey(
        new ApiError(404, "Member not found", {
          code: "COMMUNITY_MEMBER_NOT_ON_ROSTER",
        }),
      ),
    ).toBe("admin:communities.settings.memberError.notOnRoster");
  });

  it("names a member whose account is no longer active", () => {
    expect(
      adminCommunityMemberErrorKey(
        new ApiError(404, "Member not found", {
          code: "COMMUNITY_MEMBER_ACCOUNT_INACTIVE",
        }),
      ),
    ).toBe("admin:communities.settings.memberError.accountInactive");
  });

  it("names the co-owner seat when a co-owner is removed from the moderator list", () => {
    expect(
      adminCommunityMemberErrorKey(
        new ApiError(400, "Bad Request", {
          code: "COMMUNITY_CO_OWNER_NOT_MODERATOR",
        }),
      ),
    ).toBe("admin:communities.settings.memberError.coOwnerNotModerator");
  });

  it("names the co-owner seat when a co-owner is added as moderator", () => {
    expect(
      adminCommunityMemberErrorKey(
        new ApiError(400, "Bad Request", {
          code: "COMMUNITY_CO_OWNER_ALREADY_STAFF",
        }),
      ),
    ).toBe("admin:communities.settings.memberError.coOwnerAlreadyStaff");
  });

  it.each([
    ["COMMUNITY_ADMIN_MODERATOR_SELF_APPOINT", 403, "moderatorSelfAppoint"],
    ["COMMUNITY_ADMIN_FOUNDER_ALREADY_MODERATOR", 400, "ownerAlreadyModerator"],
    [
      "COMMUNITY_ADMIN_FOUNDER_NOT_REMOVABLE_AS_MODERATOR",
      400,
      "ownerStaysModerator",
    ],
    ["COMMUNITY_ADMIN_MEMBER_NOT_MODERATOR", 400, "memberNotModerator"],
  ])(
    "names the cause of an admin moderator refusal %s with the communities copy",
    (code, status, keySuffix) => {
      expect(
        adminCommunityMemberErrorKey(new ApiError(status, "Refused", { code })),
      ).toBe(`communities:error.${keySuffix}`);
    },
  );

  it("leaves an uncoded failure to the caller's own toast", () => {
    expect(
      adminCommunityMemberErrorKey(new ApiError(404, "Community not found")),
    ).toBeNull();
    expect(adminCommunityMemberErrorKey(new Error("offline"))).toBeNull();
  });
});
