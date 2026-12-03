import { ApiError } from "../../../shared/api/client";
import {
  causeErrorKey,
  type CauseErrorOverrides,
} from "../../../shared/api/causeErrorKey";
import type { TFunction, TranslateOptions } from "../../../shared/i18n/types";
import { MAX_GROUP_MEMBERS } from "../groupLimits";

/**
 * Coded backend refusals a group-management call can answer with (section 8
 * of the messaging scan). The backend follows the repo's existing coded-
 * exception convention (`BadRequestException({ code, message })` etc, see
 * `ApiError.data` in `shared/api/client.ts`); this maps each code to an i18n
 * toast key so every caller (add/invite members, join by link, accept an
 * invite, pin/unpin) shows the SAME bilingual copy for the SAME refusal
 * instead of each screen inventing its own text or falling back to the raw
 * server `message` (English-only, not one of ours).
 *
 * - `GROUP_FULL`: the group is at `MAX_GROUP_MEMBERS` active members. Reuses
 *   the picker's own `messages:group.fullToast` key (DES-229) so a member
 *   sees the SAME "this group can have up to {max} members" toast whether
 *   they hit the cap in a picker or on the server round-trip.
 * - `GROUP_DISSOLVED`: the group has ended; every write is refused.
 * - `GROUP_ADD_REFUSED`: PRD-354, the candidate is blocked either way with
 *   the adder or with any active member. Deliberately generic, never
 *   reveals who or which side blocked whom.
 * - `INVITE_NOT_FOUND`: the invite id no longer exists (already answered or
 *   revoked, or belongs to someone else).
 * - `INVITE_LINK_INVALID`: the join token is unknown, rotated away, or the
 *   group behind it was dissolved.
 * - `INVITE_LINK_EXPIRED`: PRD-400, the join token is past its 7-day window
 *   (410); the join page shows its own expired state for it.
 * - `INVITE_LINK_USED_UP`: PRD-400 (use cap), the join token has already
 *   seated as many people as its max uses allow (410); the join page shows
 *   its own used-up state for it.
 * - `REMOVED_FROM_GROUP`: a previously-removed member tried to re-seat
 *   themself through the link/invite path.
 * - `PIN_LIMIT_REACHED`: `MAX_PINNED_MESSAGES` (50) already pinned.
 * - `GROUP_REMOVE_SELF`: ENG-748, a member tried to remove themself; leave
 *   is the way out.
 * - `GROUP_MEMBER_NOT_FOUND`: ENG-748, the person being removed, given a new
 *   role or handed the group no longer has a seat in it.
 * - `GROUP_OWNER_NOT_REMOVABLE`: ENG-748, the owner cannot be removed.
 * - `GROUP_ADMIN_REMOVAL_NEEDS_OWNER`: ENG-748, only the owner removes an
 *   admin.
 * - `GROUP_ROLE_SELF`: ENG-748, a member tried to change their own role.
 * - `GROUP_OWNER_ROLE_LOCKED`: ENG-748, the owner's role changes only by
 *   handing the group over.
 * - `MATCHED_GROUP_LOCKED`: ENG-755, Go together formed this group and runs
 *   its roster and settings; members can still leave.
 * - `GROUP_TRANSFER_SELF`: ENG-754, the owner tried to hand the group to
 *   themself.
 * - `GROUP_MEMBERSHIP_ENDED`: ENG-754, the caller has left or was removed.
 *   The same code a failed send carries (`MessageRunFailedRow`).
 * - `GROUP_OWNER_REQUIRED`: ENG-754, the action needs the owner seat.
 * - `GROUP_ROLE_REQUIRED`: ENG-754, the action needs the owner or an admin
 *   (pins use the same code).
 * - `NOT_GROUP_CONVERSATION`: ENG-754, a group action on a direct thread.
 * - `NOT_MATCHED_GROUP`: ENG-754, a Go together action on a group it did not
 *   form.
 * - `GROUP_NAME_REQUIRED`: ENG-754, the group name was left empty.
 * - `GROUP_MEMBERS_REQUIRED`: ENG-754, nobody besides the caller was picked.
 * - `GROUP_CANDIDATE_NOT_FOUND`: ENG-754, a picked person has no profile.
 * - `GROUP_NO_NEW_MEMBERS`: ENG-754, everyone picked is already in the
 *   group.
 * - `GROUP_ROLE_INVALID`: ENG-754, a role other than admin or member.
 * - `GROUP_ADD_NOT_CONNECTED`: ENG-754, a picked person is no accepted
 *   connection of the adder (a block answers `GROUP_ADD_REFUSED` first).
 */
export type GroupErrorCode =
  | "GROUP_FULL"
  | "GROUP_DISSOLVED"
  | "GROUP_ADD_REFUSED"
  | "INVITE_NOT_FOUND"
  | "INVITE_LINK_INVALID"
  | "INVITE_LINK_EXPIRED"
  | "INVITE_LINK_USED_UP"
  | "REMOVED_FROM_GROUP"
  | "PIN_LIMIT_REACHED"
  | "GROUP_REMOVE_SELF"
  | "GROUP_MEMBER_NOT_FOUND"
  | "GROUP_OWNER_NOT_REMOVABLE"
  | "GROUP_ADMIN_REMOVAL_NEEDS_OWNER"
  | "GROUP_ROLE_SELF"
  | "GROUP_OWNER_ROLE_LOCKED"
  | "MATCHED_GROUP_LOCKED"
  | "GROUP_TRANSFER_SELF"
  | "GROUP_MEMBERSHIP_ENDED"
  | "GROUP_OWNER_REQUIRED"
  | "GROUP_ROLE_REQUIRED"
  | "NOT_GROUP_CONVERSATION"
  | "NOT_MATCHED_GROUP"
  | "GROUP_NAME_REQUIRED"
  | "GROUP_MEMBERS_REQUIRED"
  | "GROUP_CANDIDATE_NOT_FOUND"
  | "GROUP_NO_NEW_MEMBERS"
  | "GROUP_ROLE_INVALID"
  | "GROUP_ADD_NOT_CONNECTED";

/** i18n keys: copy lives in `scratchpad/i18n-B3.md`/`scratchpad/i18n-A4.md`
 *  until a catalog owner merges it (this build must not touch
 *  `src/shared/i18n/catalogs/**`). `GROUP_FULL` deliberately points at the
 *  picker's existing `messages:group.fullToast` (see `groupErrorParams`)
 *  instead of a second, near-duplicate "group full" toast string. */
const GROUP_ERROR_TOAST_KEYS: Record<GroupErrorCode, string> = {
  GROUP_FULL: "messages:group.fullToast",
  GROUP_DISSOLVED: "messages:group.error.groupDissolved",
  GROUP_ADD_REFUSED: "messages:group.error.addRefused",
  INVITE_NOT_FOUND: "messages:group.error.inviteNotFound",
  INVITE_LINK_INVALID: "messages:group.error.inviteLinkInvalid",
  INVITE_LINK_EXPIRED: "messages:group.error.inviteLinkExpired",
  INVITE_LINK_USED_UP: "messages:group.error.inviteLinkUsedUp",
  REMOVED_FROM_GROUP: "messages:group.error.removedFromGroup",
  PIN_LIMIT_REACHED: "messages:group.error.pinLimitReached",
  GROUP_REMOVE_SELF: "messages:group.error.removeSelf",
  GROUP_MEMBER_NOT_FOUND: "messages:group.error.memberNotFound",
  GROUP_OWNER_NOT_REMOVABLE: "messages:group.error.ownerNotRemovable",
  GROUP_ADMIN_REMOVAL_NEEDS_OWNER:
    "messages:group.error.adminRemovalNeedsOwner",
  GROUP_ROLE_SELF: "messages:group.error.roleSelf",
  GROUP_OWNER_ROLE_LOCKED: "messages:group.error.ownerRoleLocked",
  MATCHED_GROUP_LOCKED: "messages:group.error.matchedGroupLocked",
  GROUP_TRANSFER_SELF: "messages:group.error.transferSelf",
  GROUP_MEMBERSHIP_ENDED: "messages:group.error.membershipEnded",
  GROUP_OWNER_REQUIRED: "messages:group.error.ownerRequired",
  GROUP_ROLE_REQUIRED: "messages:group.error.roleRequired",
  NOT_GROUP_CONVERSATION: "messages:group.error.notGroupConversation",
  NOT_MATCHED_GROUP: "messages:group.error.notMatchedGroup",
  GROUP_NAME_REQUIRED: "messages:group.error.nameRequired",
  GROUP_MEMBERS_REQUIRED: "messages:group.error.membersRequired",
  GROUP_CANDIDATE_NOT_FOUND: "messages:group.error.candidateNotFound",
  GROUP_NO_NEW_MEMBERS: "messages:group.error.noNewMembers",
  GROUP_ROLE_INVALID: "messages:group.error.roleInvalid",
  GROUP_ADD_NOT_CONNECTED: "messages:group.error.addNotConnected",
};

/** Template params a coded error's toast key needs, keyed the same way as
 *  `GROUP_ERROR_TOAST_KEYS` (most codes need none). */
function groupErrorParams(code: GroupErrorCode): TranslateOptions {
  return code === "GROUP_FULL" ? { max: MAX_GROUP_MEMBERS } : {};
}

const GROUP_ERROR_CODES = new Set<string>(Object.keys(GROUP_ERROR_TOAST_KEYS));

/** Pulls one of the codes above off an `ApiError`, else null (a network
 *  fault, an un-coded 500, or any other error shape). */
export function groupErrorCodeOf(error: unknown): GroupErrorCode | null {
  if (!(error instanceof ApiError)) return null;
  const code = (error.data as { code?: string } | undefined)?.code;
  return code && GROUP_ERROR_CODES.has(code) ? (code as GroupErrorCode) : null;
}

/** The i18n key for a coded group error, else null. */
export function groupErrorToastKey(error: unknown): string | null {
  const code = groupErrorCodeOf(error);
  return code ? GROUP_ERROR_TOAST_KEYS[code] : null;
}

/** Resolves the bilingual toast copy for a group-management failure:
 *  `t(GROUP_ERROR_TOAST_KEYS[code])` for a recognised group code, else the
 *  shared cause line for whatever happened (offline, signed out, a restricted
 *  account, a rate limit, a server fault), so a member always learns why. Callers:
 *
 *  ```ts
 *  onError: (error) =>
 *    showToast(groupErrorMessage(error, t), "error"),
 *  ```
 */
export function groupErrorMessage(error: unknown, t: TFunction): string {
  const code = groupErrorCodeOf(error);
  if (code) return t(GROUP_ERROR_TOAST_KEYS[code], groupErrorParams(code));
  const cause = causeErrorKey(error);
  return t(cause.key, cause.values);
}

/**
 * ENG-763: the seat refusals a write on one message (pin, unpin, a
 * reaction, a star) can answer with besides the group codes above. Each one
 * runs `assertMaySendAs` on the caller's own mailbox seat:
 *
 * - `IDENTITY_REMOVED`: moderation removed the persona the seat answers as,
 *   so its conversations are read-only.
 * - `IDENTITY_NOT_STAFF`: the caller left that mailbox's team after the
 *   thread loaded.
 *
 * `IDENTITY_NOT_IN_CONVERSATION` never reaches these writes: the identity
 * checked is the caller's own seat in the thread.
 */
export const MESSAGE_ACTION_CAUSE_OVERRIDES: CauseErrorOverrides = {
  IDENTITY_REMOVED: "messages:mailbox.claim.error.removed",
  IDENTITY_NOT_STAFF: "messages:mailbox.actionError.notStaff",
};

/** The toast copy for a refused write on one message: a group code reads
 *  its `groupErrorMessage` line (`GROUP_MEMBERSHIP_ENDED` for a member who
 *  left or was removed, `GROUP_ROLE_REQUIRED`, `PIN_LIMIT_REACHED`), a seat
 *  refusal reads its `MESSAGE_ACTION_CAUSE_OVERRIDES` line, and anything
 *  else reads the shared cause line.
 *
 *  ENG-766: `actionOverrides` adds the lines one action alone can say (the
 *  edit hook passes `EDIT_MESSAGE_ACTION_CAUSE_OVERRIDES`). They sit on top
 *  of the seat lines; the group codes still answer first. */
export function messageActionErrorMessage(
  error: unknown,
  t: TFunction,
  actionOverrides?: CauseErrorOverrides,
): string {
  const code = groupErrorCodeOf(error);
  if (code) return t(GROUP_ERROR_TOAST_KEYS[code], groupErrorParams(code));
  const cause = causeErrorKey(
    error,
    actionOverrides
      ? { ...MESSAGE_ACTION_CAUSE_OVERRIDES, ...actionOverrides }
      : MESSAGE_ACTION_CAUSE_OVERRIDES,
  );
  return t(cause.key, cause.values);
}
