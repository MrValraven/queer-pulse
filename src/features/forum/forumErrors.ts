import {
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
import {
  causeErrorKeyWithSentences,
  type SentenceRule,
} from "../communities/causeBySentence";
import {
  FUNDING_ERROR_MESSAGE_KEYS,
  FUNDING_ERROR_MESSAGE_VALUES,
} from "./funding/fundingErrors";

/**
 * The cause lines for every failed forum write: starting a thread, replying,
 * voting on a poll, following, closing, editing a title or tags, accepting an
 * answer, removing a co-author credit, ending a fundraiser. One table here
 * names the cause, so no hook falls back to a `forum:toast.error` of its own.
 *
 * Resolution, first match wins: the forum's own code (`FORUM_REFUSAL_KEYS`,
 * funding codes included) or a community code it names, then the few
 * sentences other backend domains still send uncoded, then the shared causes
 * (offline, signed out, moderation restriction, inactive membership, rate
 * limited, server fault) from `causeErrorKey`.
 */

/**
 * Every refusal code the forum routes send to its cause line, or
 * `USE_SHARED_CAUSE` where the shared cause and status line answer. The code
 * union is generated from the backend's refusal catalog
 * (`shared/refusals/refusalCodes.generated.ts`), so this map is complete: a
 * code the backend adds fails the typecheck until it gets an entry here.
 */
export const FORUM_REFUSAL_KEYS = {
  FORUM_TIMESTAMP_INVALID: USE_SHARED_CAUSE,
  FORUM_TIMESTAMP_IN_PAST: USE_SHARED_CAUSE,
  FORUM_DELETED_POST_NOT_ANSWER: "forum:answer.errorDeleted",
  FORUM_POLL_OPTION_COUNT: USE_SHARED_CAUSE,
  FORUM_CATEGORY_MOVE_WINDOW_CLOSED: "forum:error.moveWindowClosed",
  FORUM_REPLY_TO_DELETED_POST: "forum:error.replyToDeleted",
  FORUM_COMMUNITY_NOT_FOUND: "forum:error.communityGone",
  FORUM_THREAD_SLUG_UNAVAILABLE: "forum:error.slugBusy",
  FORUM_POLL_OPTION_LABEL_REQUIRED: USE_SHARED_CAUSE,
  FORUM_FUNDRAISER_NOT_FOUND: USE_SHARED_CAUSE,
  FORUM_CO_AUTHOR_UNKNOWN: "forum:error.coAuthorUnknown",
  FORUM_NOTHING_TO_UPDATE: USE_SHARED_CAUSE,
  FORUM_PIN_LIMIT_REACHED: USE_SHARED_CAUSE,
  // "Moderator" in these refusals is the platform role (moderator or admin),
  // so the line names the QueerPulse moderators.
  FORUM_LOCK_MODERATOR_ONLY: "forum:error.moderatorOnly",
  FORUM_PIN_MODERATOR_ONLY: "forum:error.moderatorOnly",
  FORUM_RESTORE_MODERATOR_ONLY: "forum:error.moderatorOnly",
  FORUM_REVIEW_MODERATOR_ONLY: "forum:error.moderatorOnly",
  FORUM_REPLY_MEMBERS_ONLY: "forum:error.notCommunityMember",
  FORUM_POST_EDIT_AUTHOR_ONLY: USE_SHARED_CAUSE,
  FORUM_THREAD_EDIT_AUTHOR_ONLY: USE_SHARED_CAUSE,
  FORUM_FUNDRAISER_END_AUTHOR_ONLY: USE_SHARED_CAUSE,
  FORUM_CATEGORY_CHANGE_AUTHOR_OR_MODERATOR:
    "forum:error.authorOrModeratorOnly",
  FORUM_THREAD_DELETE_AUTHOR_OR_MODERATOR: "forum:error.authorOrModeratorOnly",
  FORUM_POST_AUTHOR_OR_MODERATOR: "forum:error.authorOrModeratorOnly",
  FORUM_FUNDING_EDIT_AUTHOR_OR_MODERATOR: "forum:error.authorOrModeratorOnly",
  FORUM_TAGS_EDIT_AUTHOR_OR_MODERATOR: "forum:error.authorOrModeratorOnly",
  FORUM_ANSWER_AUTHOR_OR_MODERATOR: "forum:error.authorOrModeratorOnly",
  FORUM_PARENT_POST_OTHER_THREAD: USE_SHARED_CAUSE,
  FORUM_PARENT_POST_NOT_FOUND: "forum:error.replyToDeleted",
  FORUM_POLL_CHOICE_REQUIRED: "forum:poll.errorNoChoice",
  FORUM_POLL_OPTIONS_DUPLICATE: USE_SHARED_CAUSE,
  FORUM_POST_NOT_FOUND: "forum:error.postGone",
  FORUM_POST_NOT_IN_THREAD: "forum:error.postGone",
  FORUM_POST_PHOTO_FIELDS_CONFLICT: USE_SHARED_CAUSE,
  FORUM_POLL_OPTION_NOT_FOUND: "forum:poll.errorOptionGone",
  FORUM_OPENING_POST_NOT_ANSWER: USE_SHARED_CAUSE,
  FORUM_POLL_CLOSED: "forum:poll.voteFailedClosed",
  FORUM_POLL_SINGLE_CHOICE: "forum:poll.errorSingleChoice",
  FORUM_THREAD_CLOSED_BY_AUTHOR: "forum:error.closedByAuthor",
  FORUM_THREAD_HAS_NO_POLL: "forum:poll.errorOptionGone",
  FORUM_THREAD_LOCKED: "forum:locked.replyBlockedToast",
  FORUM_THREAD_NOT_IN_REVIEW: USE_SHARED_CAUSE,
  FORUM_THREAD_NOT_FOUND: "forum:error.threadGone",
  FORUM_CO_AUTHOR_SELF: "forum:error.coAuthorSelf",
  FORUM_OWN_POST_UPVOTE: USE_SHARED_CAUSE,
  FORUM_CLOSING_BEFORE_PUBLISH: USE_SHARED_CAUSE,
  FORUM_TIMESTAMP_TOO_FAR_AFTER_PUBLISH: USE_SHARED_CAUSE,
  FORUM_TIMESTAMP_TOO_FAR: USE_SHARED_CAUSE,
  // Funding contract codes to their existing refusal sentences.
  ...FUNDING_ERROR_MESSAGE_KEYS,
} satisfies Record<ForumRefusalCode, RefusalCauseKey>;

/**
 * The community codes a forum surface names with its own forum line: a
 * community-scoped thread refuses a caller off the roster, and a thread's
 * community or post can be gone.
 *
 * Every forum write in an archived community answers 409
 * `COMMUNITY_ARCHIVED` (D1), and a new thread, reply or poll vote in a frozen
 * one answers 403 `COMMUNITY_UNDER_REVIEW_FROZEN` (D2). Their lines live in
 * the forum namespace with the same words as `communities:error.archived`
 * and `communities:error.frozen`: a forum toast reads `t()` once, and the
 * lazy `communities` chunk may not have loaded on a forum page yet, which in
 * either language gives an empty toast (I18nProvider returns "" for a
 * pending namespace). Forum routes send neither `COMMUNITY_TAKEN_DOWN` nor
 * `COMMUNITY_STAFF_ROLE_REQUIRED`: a takedown answers a new thread from anyone
 * off its staff with 404 `COMMUNITY_NOT_FOUND`, and its staff may still post.
 */
export const FORUM_KEYS_FOR_COMMUNITY_REFUSALS = {
  COMMUNITY_NOT_FOUND: "forum:error.communityGone",
  COMMUNITY_ROSTER_MEMBERSHIP_REQUIRED: "forum:error.notCommunityMember",
  COMMUNITY_POST_NOT_FOUND: "forum:error.postGone",
  COMMUNITY_ARCHIVED: "forum:error.archived",
  COMMUNITY_UNDER_REVIEW_FROZEN: "forum:error.frozen",
} satisfies Partial<Record<CommunityRefusalCode, string>>;

/** Backend machine `code` to catalog key, the maps above without their
 *  `USE_SHARED_CAUSE` entries. */
export const FORUM_CODE_OVERRIDES: CauseErrorOverrides = refusalCauseOverrides(
  FORUM_KEYS_FOR_COMMUNITY_REFUSALS,
  FORUM_REFUSAL_KEYS,
);

/**
 * Sentences other backend domains still send without a `code`: the
 * subprofile-posts and reports routes throw "Post not found" as a plain
 * string. Every forum and community route sends a `code` now, and a coded
 * body never reaches these rules. Delete the rule once its last sender gains
 * a code.
 */
export const FORUM_SENTENCE_RULES: readonly SentenceRule[] = [
  { pattern: /^post not found/i, key: "forum:error.postGone" },
];

/** The cause line for a failed forum write, with the tokens a funding
 *  refusal interpolates. `extraOverrides` adds a call site's own code or
 *  status line. */
export function forumCause(
  error: unknown,
  extraOverrides?: CauseErrorOverrides,
): CauseErrorCopy {
  const cause = causeErrorKeyWithSentences(error, {
    overrides: { ...FORUM_CODE_OVERRIDES, ...extraOverrides },
    sentences: FORUM_SENTENCE_RULES,
  });
  return {
    key: cause.key,
    values: { ...FUNDING_ERROR_MESSAGE_VALUES, ...cause.values },
  };
}

/** The ready-to-show text for a failed forum write. */
export function forumErrorText(
  t: TFunction,
  error: unknown,
  extraOverrides?: CauseErrorOverrides,
): string {
  const cause = forumCause(error, extraOverrides);
  return t(cause.key, cause.values);
}

/**
 * The cause for a failed reply. A bare 403 on a thread the page already knows
 * a moderator closed keeps the locked line even when the server's sentence did
 * not match (a reworded guard), so the member never reads a generic refusal on
 * a locked thread.
 */
export function replyCause(
  error: unknown,
  isKnownLocked: boolean,
): CauseErrorCopy {
  const cause = forumCause(error);
  if (isKnownLocked && cause.key === SHARED_CAUSE_KEY.forbidden) {
    return { key: "forum:locked.replyBlockedToast" };
  }
  return cause;
}

/** The ready-to-show text for a failed reply. */
export function replyErrorText(
  t: TFunction,
  error: unknown,
  isKnownLocked: boolean,
): string {
  const cause = replyCause(error, isKnownLocked);
  return t(cause.key, cause.values);
}
