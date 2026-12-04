import { ApiError } from "../../shared/api/client";

/**
 * The reason codes the staff roster routes (`/admin/communities/:slug`
 * reassign owner, remove member, add and remove moderator) answer with when
 * the member named cannot be acted on: the two 404 codes from queerpulse-backend
 * `communities/community-roster-errors.ts`, the two 400 codes a co-owner's
 * staff seat raises on the moderator endpoints, and the four admin moderator
 * codes (`communities/community-refusals.ts`). Those four reuse the
 * communities copy `communityErrors.ts` maps them to; it takes no `{name}`.
 */
export const ADMIN_COMMUNITY_MEMBER_ERROR_CODES = [
  "COMMUNITY_MEMBER_NOT_ON_ROSTER",
  "COMMUNITY_MEMBER_ACCOUNT_INACTIVE",
  "COMMUNITY_CO_OWNER_NOT_MODERATOR",
  "COMMUNITY_CO_OWNER_ALREADY_STAFF",
  "COMMUNITY_ADMIN_MODERATOR_SELF_APPOINT",
  "COMMUNITY_ADMIN_FOUNDER_ALREADY_MODERATOR",
  "COMMUNITY_ADMIN_FOUNDER_NOT_REMOVABLE_AS_MODERATOR",
  "COMMUNITY_ADMIN_MEMBER_NOT_MODERATOR",
] as const;

export type AdminCommunityMemberErrorCode =
  (typeof ADMIN_COMMUNITY_MEMBER_ERROR_CODES)[number];

/** One line per code; each takes the member's `{name}`. */
export const ADMIN_COMMUNITY_MEMBER_ERROR_KEY: Record<
  AdminCommunityMemberErrorCode,
  string
> = {
  COMMUNITY_MEMBER_NOT_ON_ROSTER:
    "admin:communities.settings.memberError.notOnRoster",
  COMMUNITY_MEMBER_ACCOUNT_INACTIVE:
    "admin:communities.settings.memberError.accountInactive",
  COMMUNITY_CO_OWNER_NOT_MODERATOR:
    "admin:communities.settings.memberError.coOwnerNotModerator",
  COMMUNITY_CO_OWNER_ALREADY_STAFF:
    "admin:communities.settings.memberError.coOwnerAlreadyStaff",
  COMMUNITY_ADMIN_MODERATOR_SELF_APPOINT:
    "communities:error.moderatorSelfAppoint",
  COMMUNITY_ADMIN_FOUNDER_ALREADY_MODERATOR:
    "communities:error.ownerAlreadyModerator",
  COMMUNITY_ADMIN_FOUNDER_NOT_REMOVABLE_AS_MODERATOR:
    "communities:error.ownerStaysModerator",
  COMMUNITY_ADMIN_MEMBER_NOT_MODERATOR: "communities:error.memberNotModerator",
};

function isAdminCommunityMemberErrorCode(
  code: unknown,
): code is AdminCommunityMemberErrorCode {
  return (
    typeof code === "string" &&
    (ADMIN_COMMUNITY_MEMBER_ERROR_CODES as readonly string[]).includes(code)
  );
}

/**
 * The catalog key naming why a staff roster action failed on the member it
 * named, or null when the failure carries none of these codes, so the caller keeps
 * its own toast for every other cause.
 */
export function adminCommunityMemberErrorKey(error: unknown): string | null {
  if (!(error instanceof ApiError)) return null;
  const code = (error.data as { code?: unknown } | null | undefined)?.code;
  return isAdminCommunityMemberErrorCode(code)
    ? ADMIN_COMMUNITY_MEMBER_ERROR_KEY[code]
    : null;
}
