import { ApiError } from "../../shared/api/client";

/**
 * The reason codes the staff roster routes (`/admin/communities/:slug`
 * reassign owner, remove member, add and remove moderator) answer a 404 with
 * when the member named cannot be acted on (queerpulse-backend
 * `communities/community-roster-errors.ts`).
 */
export const ADMIN_COMMUNITY_MEMBER_ERROR_CODES = [
  "COMMUNITY_MEMBER_NOT_ON_ROSTER",
  "COMMUNITY_MEMBER_ACCOUNT_INACTIVE",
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
 * named, or null when the failure carries neither code, so the caller keeps
 * its own toast for every other cause.
 */
export function adminCommunityMemberErrorKey(error: unknown): string | null {
  if (!(error instanceof ApiError)) return null;
  const code = (error.data as { code?: unknown } | null | undefined)?.code;
  return isAdminCommunityMemberErrorCode(code)
    ? ADMIN_COMMUNITY_MEMBER_ERROR_KEY[code]
    : null;
}
