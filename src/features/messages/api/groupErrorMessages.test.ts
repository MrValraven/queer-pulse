import { describe, expect, it } from "vitest";
import { ApiError } from "../../../shared/api/client";
import type { TFunction } from "../../../shared/i18n/types";
import { MAX_GROUP_MEMBERS } from "../groupLimits";
import {
  groupErrorCodeOf,
  groupErrorMessage,
  groupErrorToastKey,
  messageActionErrorMessage,
} from "./groupErrorMessages";
import { EDIT_MESSAGE_ACTION_CAUSE_OVERRIDES } from "./messageErrorCopy";

/** Identity-ish stub: returns the key itself (with any interpolation params
 *  appended as JSON), so assertions can check exactly which key AND params
 *  were resolved without wiring a real catalog. */
const identityT: TFunction = (key, options) =>
  options && Object.keys(options).length > 0
    ? `${key}:${JSON.stringify(options)}`
    : key;

function coded(status: number, code: string): ApiError {
  return new ApiError(status, "refused", { code });
}

describe("groupErrorCodeOf", () => {
  it("reads a recognised code off an ApiError's data", () => {
    expect(groupErrorCodeOf(coded(409, "GROUP_FULL"))).toBe("GROUP_FULL");
    expect(groupErrorCodeOf(coded(403, "GROUP_ADD_REFUSED"))).toBe(
      "GROUP_ADD_REFUSED",
    );
  });

  it("returns null for an un-coded or unrecognised error", () => {
    expect(groupErrorCodeOf(new ApiError(500, "boom"))).toBeNull();
    expect(groupErrorCodeOf(coded(400, "SOMETHING_ELSE"))).toBeNull();
    expect(groupErrorCodeOf(new Error("not an ApiError"))).toBeNull();
    expect(groupErrorCodeOf(null)).toBeNull();
    expect(groupErrorCodeOf(undefined)).toBeNull();
  });

  it("recognises every code section 8 defines", () => {
    const codes = [
      "GROUP_FULL",
      "GROUP_DISSOLVED",
      "GROUP_ADD_REFUSED",
      "INVITE_NOT_FOUND",
      "INVITE_LINK_INVALID",
      "INVITE_LINK_EXPIRED",
      "INVITE_LINK_USED_UP",
      "REMOVED_FROM_GROUP",
      "PIN_LIMIT_REACHED",
      "GROUP_REMOVE_SELF",
      "GROUP_MEMBER_NOT_FOUND",
      "GROUP_OWNER_NOT_REMOVABLE",
      "GROUP_ADMIN_REMOVAL_NEEDS_OWNER",
      "GROUP_ROLE_SELF",
      "GROUP_OWNER_ROLE_LOCKED",
      "MATCHED_GROUP_LOCKED",
      "GROUP_TRANSFER_SELF",
      "GROUP_MEMBERSHIP_ENDED",
      "GROUP_OWNER_REQUIRED",
      "GROUP_ROLE_REQUIRED",
      "NOT_GROUP_CONVERSATION",
      "NOT_MATCHED_GROUP",
      "GROUP_NAME_REQUIRED",
      "GROUP_MEMBERS_REQUIRED",
      "GROUP_CANDIDATE_NOT_FOUND",
      "GROUP_NO_NEW_MEMBERS",
      "GROUP_ROLE_INVALID",
      "GROUP_ADD_NOT_CONNECTED",
    ] as const;
    for (const code of codes) {
      expect(groupErrorCodeOf(coded(400, code))).toBe(code);
    }
  });
});

describe("groupErrorToastKey", () => {
  it("maps INVITE_LINK_EXPIRED (PRD-400, 410) to its own toast key", () => {
    expect(groupErrorToastKey(coded(410, "INVITE_LINK_EXPIRED"))).toBe(
      "messages:group.error.inviteLinkExpired",
    );
  });

  it("maps INVITE_LINK_USED_UP (PRD-400 use cap, 410) to its own toast key", () => {
    expect(groupErrorToastKey(coded(410, "INVITE_LINK_USED_UP"))).toBe(
      "messages:group.error.inviteLinkUsedUp",
    );
  });

  it("maps GROUP_FULL to the shared picker toast key, not a separate one", () => {
    expect(groupErrorToastKey(coded(409, "GROUP_FULL"))).toBe(
      "messages:group.fullToast",
    );
  });

  it("maps each ENG-748 member management refusal to its own toast key", () => {
    expect(groupErrorToastKey(coded(400, "GROUP_REMOVE_SELF"))).toBe(
      "messages:group.error.removeSelf",
    );
    expect(groupErrorToastKey(coded(404, "GROUP_MEMBER_NOT_FOUND"))).toBe(
      "messages:group.error.memberNotFound",
    );
    expect(groupErrorToastKey(coded(403, "GROUP_OWNER_NOT_REMOVABLE"))).toBe(
      "messages:group.error.ownerNotRemovable",
    );
    expect(
      groupErrorToastKey(coded(403, "GROUP_ADMIN_REMOVAL_NEEDS_OWNER")),
    ).toBe("messages:group.error.adminRemovalNeedsOwner");
    expect(groupErrorToastKey(coded(400, "GROUP_ROLE_SELF"))).toBe(
      "messages:group.error.roleSelf",
    );
    expect(groupErrorToastKey(coded(403, "GROUP_OWNER_ROLE_LOCKED"))).toBe(
      "messages:group.error.ownerRoleLocked",
    );
  });

  it("maps MATCHED_GROUP_LOCKED to its own toast key (ENG-755)", () => {
    expect(groupErrorToastKey(coded(403, "MATCHED_GROUP_LOCKED"))).toBe(
      "messages:group.error.matchedGroupLocked",
    );
  });

  it("maps each ENG-754 group refusal to its own toast key", () => {
    const expectedKeyByCode: [number, string, string][] = [
      [400, "GROUP_TRANSFER_SELF", "transferSelf"],
      [403, "GROUP_MEMBERSHIP_ENDED", "membershipEnded"],
      [403, "GROUP_OWNER_REQUIRED", "ownerRequired"],
      [403, "GROUP_ROLE_REQUIRED", "roleRequired"],
      [400, "NOT_GROUP_CONVERSATION", "notGroupConversation"],
      [400, "NOT_MATCHED_GROUP", "notMatchedGroup"],
      [400, "GROUP_NAME_REQUIRED", "nameRequired"],
      [400, "GROUP_MEMBERS_REQUIRED", "membersRequired"],
      [404, "GROUP_CANDIDATE_NOT_FOUND", "candidateNotFound"],
      [400, "GROUP_NO_NEW_MEMBERS", "noNewMembers"],
      [400, "GROUP_ROLE_INVALID", "roleInvalid"],
      [403, "GROUP_ADD_NOT_CONNECTED", "addNotConnected"],
    ];
    for (const [status, code, keySuffix] of expectedKeyByCode) {
      expect(groupErrorToastKey(coded(status, code))).toBe(
        `messages:group.error.${keySuffix}`,
      );
    }
  });

  it("returns null for an unrecognised error", () => {
    expect(groupErrorToastKey(new ApiError(500, "boom"))).toBeNull();
  });
});

describe("groupErrorMessage", () => {
  it("translates the mapped key for a recognised code", () => {
    expect(groupErrorMessage(coded(409, "GROUP_ADD_REFUSED"), identityT)).toBe(
      "messages:group.error.addRefused",
    );
  });

  it("interpolates the member cap into GROUP_FULL's shared toast", () => {
    expect(groupErrorMessage(coded(409, "GROUP_FULL"), identityT)).toBe(
      `messages:group.fullToast:${JSON.stringify({ max: MAX_GROUP_MEMBERS })}`,
    );
  });

  it("names the shared cause for an un-coded error", () => {
    expect(groupErrorMessage(new ApiError(500, "boom"), identityT)).toBe(
      "shared:apiError.serverFault",
    );
    expect(groupErrorMessage(new ApiError(429, "slow"), identityT)).toBe(
      "shared:apiError.reasonRateLimited",
    );
    expect(groupErrorMessage(new ApiError(404, "gone"), identityT)).toBe(
      "shared:apiError.notFound",
    );
  });

  it("names a lost connection for an error that is not an ApiError", () => {
    expect(groupErrorMessage(new TypeError("Failed to fetch"), identityT)).toBe(
      "shared:apiError.noConnection",
    );
  });
});

describe("messageActionErrorMessage (ENG-762, ENG-763)", () => {
  it("names the departure for a member who left or was removed", () => {
    expect(
      messageActionErrorMessage(
        coded(403, "GROUP_MEMBERSHIP_ENDED"),
        identityT,
      ),
    ).toBe("messages:group.error.membershipEnded");
  });

  it("names the moderation removal for a removed persona's seat", () => {
    expect(
      messageActionErrorMessage(coded(403, "IDENTITY_REMOVED"), identityT),
    ).toBe("messages:mailbox.claim.error.removed");
  });

  it("names the lost team place for a seat the caller no longer staffs", () => {
    expect(
      messageActionErrorMessage(coded(403, "IDENTITY_NOT_STAFF"), identityT),
    ).toBe("messages:mailbox.actionError.notStaff");
  });

  it("keeps the group lines and the shared cause lines", () => {
    expect(
      messageActionErrorMessage(coded(409, "PIN_LIMIT_REACHED"), identityT),
    ).toBe("messages:group.error.pinLimitReached");
    expect(
      messageActionErrorMessage(new ApiError(403, "Forbidden"), identityT),
    ).toBe("shared:apiError.forbidden");
  });

  it("leaves groupErrorMessage reading the seat codes as the shared line", () => {
    expect(groupErrorMessage(coded(403, "IDENTITY_REMOVED"), identityT)).toBe(
      "shared:apiError.forbidden",
    );
  });
});

describe("messageActionErrorMessage with action lines (ENG-766)", () => {
  it("reads an action's own code through the lines it passes", () => {
    expect(
      messageActionErrorMessage(
        coded(403, "MESSAGE_EDIT_WINDOW_EXPIRED"),
        identityT,
        EDIT_MESSAGE_ACTION_CAUSE_OVERRIDES,
      ),
    ).toBe("messages:message.edit.error.windowClosed");
  });

  it("keeps the group and seat lines beside the action lines", () => {
    expect(
      messageActionErrorMessage(
        coded(403, "GROUP_MEMBERSHIP_ENDED"),
        identityT,
        EDIT_MESSAGE_ACTION_CAUSE_OVERRIDES,
      ),
    ).toBe("messages:group.error.membershipEnded");
    expect(
      messageActionErrorMessage(
        coded(403, "IDENTITY_NOT_STAFF"),
        identityT,
        EDIT_MESSAGE_ACTION_CAUSE_OVERRIDES,
      ),
    ).toBe("messages:mailbox.actionError.notStaff");
  });

  it("reads an action code as the shared line when no action lines are passed", () => {
    expect(
      messageActionErrorMessage(
        coded(403, "MESSAGE_EDIT_WINDOW_EXPIRED"),
        identityT,
      ),
    ).toBe("shared:apiError.forbidden");
  });
});
