import { describe, expect, it } from "vitest";
import { ApiError } from "../../shared/api/client";
import { communities as communitiesEn } from "../../shared/i18n/catalogs/en/communities";
import { communities as communitiesPt } from "../../shared/i18n/catalogs/pt/communities";
import { forum as forumEn } from "../../shared/i18n/catalogs/en/forum";
import { forum as forumPt } from "../../shared/i18n/catalogs/pt/forum";
import {
  FORUM_CODE_OVERRIDES,
  forumCause,
  forumErrorText,
  replyCause,
  replyErrorText,
} from "./forumErrors";
import {
  FUNDING_ERROR_MESSAGE_KEYS,
  FUNDING_ERROR_MESSAGE_VALUES,
} from "./funding/fundingErrors";

const restricted = () =>
  new ApiError(403, "Your account is restricted", {
    code: "ACCOUNT_RESTRICTED",
  });

describe("forumCause: funding refusals", () => {
  it.each(Object.entries(FUNDING_ERROR_MESSAGE_KEYS))(
    "maps %s to %s and carries the host tokens",
    (code, key) => {
      expect(FORUM_CODE_OVERRIDES[code]).toBe(key);
      expect(forumCause(new ApiError(400, "Bad", { code }))).toEqual({
        key,
        values: { ...FUNDING_ERROR_MESSAGE_VALUES },
      });
    },
  );
});

describe("forumCause: sentences other domains still send uncoded", () => {
  it.each([[404, "Post not found", "forum:error.postGone"]])(
    "reads %i %j as %s",
    (status, message, key) => {
      expect(forumCause(new ApiError(status, message)).key).toBe(key);
    },
  );

  it("names a gone community by its code now that no route sends the sentence uncoded", () => {
    expect(
      forumCause(
        new ApiError(404, "Community not found", {
          code: "COMMUNITY_NOT_FOUND",
        }),
      ).key,
    ).toBe("forum:error.communityGone");
    expect(
      forumCause(
        new ApiError(404, "Community not found", {
          code: "FORUM_COMMUNITY_NOT_FOUND",
        }),
      ).key,
    ).toBe("forum:error.communityGone");
    // The sentence rule is gone: an uncoded body reads as the shared 404.
    expect(forumCause(new ApiError(404, "Community not found")).key).toBe(
      "shared:apiError.notFound",
    );
  });
});

describe("forumCause: archived and frozen communities (D1, D2)", () => {
  it.each([
    [409, "COMMUNITY_ARCHIVED", "forum:error.archived"],
    [403, "COMMUNITY_UNDER_REVIEW_FROZEN", "forum:error.frozen"],
  ])(
    "reads %i %s on a forum surface as the shared community line %s",
    (status, code, key) => {
      const cause = forumCause(new ApiError(status, "x", { code }));
      expect(cause.key).toBe(key);
      expect(FORUM_CODE_OVERRIDES[code]).toBe(key);
    },
  );

  it("words the forum lines exactly as the community lines in both languages", () => {
    for (const [forumCatalog, communitiesCatalog] of [
      [forumEn, communitiesEn],
      [forumPt, communitiesPt],
    ]) {
      expect(forumCatalog?.["error.archived"]).toBeTruthy();
      expect(forumCatalog?.["error.archived"]).toBe(
        communitiesCatalog?.["error.archived"],
      );
      expect(forumCatalog?.["error.frozen"]).toBeTruthy();
      expect(forumCatalog?.["error.frozen"]).toBe(
        communitiesCatalog?.["error.frozen"],
      );
    }
  });

  it("names the archive on a reply to a thread the page knows is locked", () => {
    expect(
      replyCause(new ApiError(409, "x", { code: "COMMUNITY_ARCHIVED" }), true)
        .key,
    ).toBe("forum:error.archived");
  });
});

describe("forumCause: each catalog code keeps the line its sentence had", () => {
  it.each([
    [403, "FORUM_THREAD_LOCKED", "forum:locked.replyBlockedToast"],
    [403, "FORUM_THREAD_CLOSED_BY_AUTHOR", "forum:error.closedByAuthor"],
    [403, "FORUM_REPLY_MEMBERS_ONLY", "forum:error.notCommunityMember"],
    [
      403,
      "COMMUNITY_ROSTER_MEMBERSHIP_REQUIRED",
      "forum:error.notCommunityMember",
    ],
    [400, "FORUM_REPLY_TO_DELETED_POST", "forum:error.replyToDeleted"],
    [404, "FORUM_PARENT_POST_NOT_FOUND", "forum:error.replyToDeleted"],
    [404, "FORUM_THREAD_NOT_FOUND", "forum:error.threadGone"],
    [409, "FORUM_THREAD_SLUG_UNAVAILABLE", "forum:error.slugBusy"],
    [403, "FORUM_CATEGORY_MOVE_WINDOW_CLOSED", "forum:error.moveWindowClosed"],
    [400, "FORUM_CO_AUTHOR_UNKNOWN", "forum:error.coAuthorUnknown"],
    [400, "FORUM_CO_AUTHOR_SELF", "forum:error.coAuthorSelf"],
    [403, "FORUM_POLL_CLOSED", "forum:poll.voteFailedClosed"],
    [400, "FORUM_POLL_SINGLE_CHOICE", "forum:poll.errorSingleChoice"],
    [400, "FORUM_POLL_CHOICE_REQUIRED", "forum:poll.errorNoChoice"],
    [404, "FORUM_THREAD_HAS_NO_POLL", "forum:poll.errorOptionGone"],
    [404, "FORUM_POLL_OPTION_NOT_FOUND", "forum:poll.errorOptionGone"],
    [400, "FORUM_DELETED_POST_NOT_ANSWER", "forum:answer.errorDeleted"],
  ])("reads %i %s as %s", (status, code, key) => {
    expect(forumCause(new ApiError(status, "x", { code })).key).toBe(key);
  });
});

describe("forumCause: moderator and author-or-moderator refusals", () => {
  it.each([
    [403, "FORUM_LOCK_MODERATOR_ONLY", "forum:error.moderatorOnly"],
    [403, "FORUM_PIN_MODERATOR_ONLY", "forum:error.moderatorOnly"],
    [403, "FORUM_RESTORE_MODERATOR_ONLY", "forum:error.moderatorOnly"],
    [403, "FORUM_REVIEW_MODERATOR_ONLY", "forum:error.moderatorOnly"],
    [
      403,
      "FORUM_CATEGORY_CHANGE_AUTHOR_OR_MODERATOR",
      "forum:error.authorOrModeratorOnly",
    ],
    [
      403,
      "FORUM_THREAD_DELETE_AUTHOR_OR_MODERATOR",
      "forum:error.authorOrModeratorOnly",
    ],
    [
      403,
      "FORUM_POST_AUTHOR_OR_MODERATOR",
      "forum:error.authorOrModeratorOnly",
    ],
    [
      403,
      "FORUM_FUNDING_EDIT_AUTHOR_OR_MODERATOR",
      "forum:error.authorOrModeratorOnly",
    ],
    [
      403,
      "FORUM_TAGS_EDIT_AUTHOR_OR_MODERATOR",
      "forum:error.authorOrModeratorOnly",
    ],
    [
      403,
      "FORUM_ANSWER_AUTHOR_OR_MODERATOR",
      "forum:error.authorOrModeratorOnly",
    ],
  ])("reads %i %s as %s", (status, code, key) => {
    const cause = forumCause(new ApiError(status, "x", { code }));
    expect(cause.key).toBe(key);
    expect(cause.key).not.toBe("shared:apiError.forbidden");
  });

  it("keeps the locked-thread line for a bare 403 and names a coded moderator refusal on a locked thread", () => {
    expect(replyCause(new ApiError(403, "Nope"), true).key).toBe(
      "forum:locked.replyBlockedToast",
    );
    expect(
      replyCause(
        new ApiError(403, "x", { code: "FORUM_POST_AUTHOR_OR_MODERATOR" }),
        true,
      ).key,
    ).toBe("forum:error.authorOrModeratorOnly");
  });
});

describe("forumCause: shared fallbacks", () => {
  it("names a moderation restriction, not a locked thread", () => {
    expect(forumCause(restricted()).key).toBe(
      "shared:apiError.accountRestricted",
    );
  });

  it("names an inactive membership", () => {
    expect(
      forumCause(
        new ApiError(403, "Active membership required", {
          code: "ACTIVE_MEMBERSHIP_REQUIRED",
        }),
      ).key,
    ).toBe("shared:apiError.notActive");
  });

  it("falls back to the status line for an unmatched refusal", () => {
    expect(forumCause(new ApiError(403, "Other")).key).toBe(
      "shared:apiError.forbidden",
    );
    expect(forumCause(new ApiError(429, "Too Many Requests")).key).toBe(
      "shared:apiError.reasonRateLimited",
    );
    expect(forumCause(new ApiError(400, "title must be longer")).key).toBe(
      "shared:apiError.reasonInvalid",
    );
    expect(forumCause(new ApiError(500, "boom")).key).toBe(
      "shared:apiError.serverFault",
    );
    expect(forumCause(new ApiError(401, "Unauthorized")).key).toBe(
      "shared:apiError.signedOut",
    );
    expect(forumCause(new ApiError(408, "Request timed out")).key).toBe(
      "shared:apiError.timedOut",
    );
  });

  it("names the lost connection for a non-ApiError", () => {
    expect(forumCause(new TypeError("Failed to fetch")).key).toBe(
      "shared:apiError.noConnection",
    );
  });

  it("lets a caller add its own status line", () => {
    expect(
      forumCause(new ApiError(409, "x"), { 409: "forum:toast.pinCapReached" })
        .key,
    ).toBe("forum:toast.pinCapReached");
  });
});

describe("forumErrorText", () => {
  it("resolves the key through t with the values", () => {
    const calls: Array<[string, unknown]> = [];
    const text = forumErrorText(
      (key, options) => {
        calls.push([key, options]);
        return `text:${key}`;
      },
      new ApiError(418, "teapot"),
    );
    expect(text).toBe("text:shared:apiError.refused");
    expect(calls[0]?.[0]).toBe("shared:apiError.refused");
    expect(calls[0]?.[1]).toMatchObject({ status: 418 });
  });
});

describe("replyCause", () => {
  it("tells a restricted account apart from a locked thread", () => {
    expect(replyCause(restricted(), true).key).toBe(
      "shared:apiError.accountRestricted",
    );
    expect(replyCause(restricted(), false).key).toBe(
      "shared:apiError.accountRestricted",
    );
  });

  it("names a not-active member", () => {
    expect(
      replyCause(
        new ApiError(403, "Active membership required", {
          code: "ACTIVE_MEMBERSHIP_REQUIRED",
        }),
        false,
      ).key,
    ).toBe("shared:apiError.notActive");
  });

  it("gives only a real locked-thread 403 the locked line", () => {
    expect(
      replyCause(
        new ApiError(403, "This thread is locked", {
          code: "FORUM_THREAD_LOCKED",
        }),
        false,
      ).key,
    ).toBe("forum:locked.replyBlockedToast");
  });

  it("gives the not-a-member 403 its own line", () => {
    expect(
      replyCause(
        new ApiError(
          403,
          "Only members of this community can reply in its threads",
          { code: "FORUM_REPLY_MEMBERS_ONLY" },
        ),
        false,
      ).key,
    ).toBe("forum:error.notCommunityMember");
  });

  it("keeps the locked line for an unrecognised 403 on a thread known to be locked", () => {
    expect(replyCause(new ApiError(403, "Nope"), true).key).toBe(
      "forum:locked.replyBlockedToast",
    );
    expect(replyCause(new ApiError(403, "Nope"), false).key).toBe(
      "shared:apiError.forbidden",
    );
  });

  it("names a reply to a deleted post", () => {
    expect(
      replyCause(
        new ApiError(400, "Cannot reply to a deleted post", {
          code: "FORUM_REPLY_TO_DELETED_POST",
        }),
        false,
      ).key,
    ).toBe("forum:error.replyToDeleted");
  });

  it("keeps a funding refusal on its own sentence", () => {
    expect(
      replyCause(
        new ApiError(400, "Bad", { code: "funding_payment_details_in_body" }),
        false,
      ).key,
    ).toBe("forum:funding.error.paymentDetails");
  });

  it("renders through replyErrorText", () => {
    expect(
      replyErrorText(
        (key) => `text:${key}`,
        new TypeError("Failed to fetch"),
        false,
      ),
    ).toBe("text:shared:apiError.noConnection");
  });
});
