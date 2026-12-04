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

  it("leaves an uncoded failure to the caller's own toast", () => {
    expect(
      adminCommunityMemberErrorKey(new ApiError(404, "Community not found")),
    ).toBeNull();
    expect(adminCommunityMemberErrorKey(new Error("offline"))).toBeNull();
  });
});
