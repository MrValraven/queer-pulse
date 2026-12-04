import {
  apiDelete,
  apiGet,
  apiPatch,
  apiPost,
} from "../../../shared/api/client";

/**
 * Admin members panel (`/admin/members`, admin-only). Mirrors the backend's
 * `src/admin-members/admin-members-response.ts` field for field. Kept
 * self-contained (no cross-import of the frontend view-model types) the same
 * way `adminCommunities.api.ts` is — the adapter file, not this one, is
 * responsible for reconciling the wire shape with the view model.
 */

export type BadgeTone = "plum" | "coral" | "jade" | "violet" | "amber";
export type ModerationState = "under_review" | "frozen" | "limited";

/** The member's platform role — mirrors the backend `UserRole` enum values. */
export type MemberRole = "member" | "moderator" | "admin";

export interface VouchAvatarDTO {
  initials: string;
  tone: BadgeTone;
  slug: string;
  avatarUrl: string | null;
}

/** Which way a vouch runs relative to the center member: `inbound` = they
 *  vouched FOR the member, `outbound` = the member vouched FOR them, `mutual`
 *  = both. */
export type VouchDirection = "inbound" | "outbound" | "mutual";

export interface VouchGraphNodeDTO extends VouchAvatarDTO {
  direction: VouchDirection;
}

export interface AdminMemberCardDTO {
  id: string;
  slug: string;
  name: string;
  initials: string;
  tone: BadgeTone;
  pronouns: string | null;
  verified: boolean;
  role: MemberRole;
  /** Null on the viewer's own row: the backend withholds the count of
   *  reports filed against the person reading the list. */
  openReportCount: number | null;
  joinedAt: string;
  tagline: string | null;
  communities: string[];
  avatarUrl: string | null;
  vouchCount: number;
  vouchedBy: VouchAvatarDTO[];
  /** Additive functional grants on top of `role` (e.g. `magazine_editor`) —
   *  see `staffRoles.registry.ts`. Raw strings here; the adapter narrows to
   *  known `StaffRoleId`s. */
  staffRoles: string[];
}

export interface AdminMemberListDTO {
  items: AdminMemberCardDTO[];
  total: number;
  page: number;
  pageSize: number;
}

export interface FlaggedMemberDTO {
  id: string;
  slug: string;
  handle: string;
  initials: string;
  tone: BadgeTone;
  avatarUrl: string | null;
  openReportCount: number;
  topReasonCode: string | null;
  moderationState: ModerationState;
  joinedAt: string;
  latestReportDetail: string | null;
}

export interface AdminMemberModerationEntryDTO {
  tone: "good" | "neutral" | "bad";
  action: string;
  reasonCode: string | null;
  actorName: string | null;
  note: string | null;
  at: string;
  reportId: string | null;
}

/** A member's seat in one community (backend `AdminMemberCommunityRole`).
 *  `co_owner` is a staff seat of its own. */
export type AdminMemberCommunityRole = "owner" | "co_owner" | "mod" | "member";

export interface AdminMemberDetailDTO {
  id: string;
  slug: string;
  name: string;
  initials: string;
  tone: BadgeTone;
  pronouns: string | null;
  verified: boolean;
  role: MemberRole;
  isSystem: boolean;
  /** True while the member is under an active suspension. */
  suspended?: boolean;
  avatarUrl: string | null;
  vouchCount: number;
  outboundVouchCount: number;
  joinedAt: string;
  /** Null when the backend withholds it (the viewer's own detail). */
  openReportCount: number | null;
  communities: { name: string; role: AdminMemberCommunityRole }[];
  contributions: { kind: string; detail: string | null; at: string }[];
  moderationTimeline: AdminMemberModerationEntryDTO[];
  graph: { center: VouchAvatarDTO; nodes: VouchGraphNodeDTO[] };
  /** Additive functional grants on top of `role` (e.g. `magazine_editor`) —
   *  see `staffRoles.registry.ts`. Raw strings here; the adapter narrows to
   *  known `StaffRoleId`s. */
  staffRoles: string[];
  /** The masked form of the address this member signs in with, e.g.
   *  `a\u2022\u2022\u2022a@gmail.com`. `null` when the backend could not read
   *  the auth row at all. The whole value never travels on this read: see
   *  `getAdminMemberSignInEmail`. */
  signInEmailMasked: string | null;
  /** False while an admin has paused this member's invites. Optional so a
   *  frontend deployed ahead of the backend reads "can invite" (the adapter
   *  defaults it to true) and never shows a false "paused". */
  hasInviteAccess?: boolean;
  /** How many of the member's invites are still pending and unexpired, for
   *  the pause confirm. Optional for the same reason; the adapter reads a
   *  missing value as unknown (null). */
  pendingInviteCount?: number;
}

/** The orders `GET /admin/members` accepts as `sort`. `name` (first name A to
 *  Z) is the server's default, so it is never sent. The join-date orders put
 *  the most recent (`newest`) or the earliest (`oldest`) member first. */
export const MEMBER_SORTS = ["name", "name_desc", "newest", "oldest"] as const;
export type MemberSort = (typeof MEMBER_SORTS)[number];

/** Paginated member grid for the admin panel, optionally filtered and
 *  name-searched (`q`, matched server-side across every page). Admin-only —
 *  403s otherwise. */
export const getAdminMembers = (parameters: {
  page?: number;
  filter?: "all" | "verified" | "new";
  q?: string;
  sort?: MemberSort;
}) => {
  const searchParams = new URLSearchParams();
  if (parameters.page) searchParams.set("page", String(parameters.page));
  if (parameters.filter && parameters.filter !== "all") {
    searchParams.set("filter", parameters.filter);
  }
  if (parameters.q) searchParams.set("q", parameters.q);
  if (parameters.sort && parameters.sort !== "name") {
    searchParams.set("sort", parameters.sort);
  }
  const querySuffix = searchParams.toString();
  return apiGet<AdminMemberListDTO>(
    `/admin/members${querySuffix ? `?${querySuffix}` : ""}`,
  );
};

/** Every member with at least one open report, for the flagged-members queue. */
export const getAdminFlagged = () =>
  apiGet<FlaggedMemberDTO[]>("/admin/members/flagged");

/** One member's detail view, including their moderation timeline and vouch graph. */
export const getAdminMember = (memberId: string) =>
  apiGet<AdminMemberDetailDTO>(`/admin/members/${memberId}`);

/** One member's sign-in address in full. Mirrors the backend
 *  `MemberSignInEmailDTO`. */
export interface MemberSignInEmailDTO {
  memberId: string;
  slug: string;
  email: string;
}

/**
 * Reveal one member's full sign-in address. Admin-only.
 *
 * A SEPARATE READ FROM THE DRAWER'S DETAIL, on purpose. The backend writes a
 * `mod_audit_logs` row naming the admin who asked, so this must never be
 * prefetched, folded into the detail query, or fired on drawer open: every call
 * is a recorded look at a real person's third-party identity, and a call nobody
 * asked for would put an admin's name against a read they never made.
 */
export const getAdminMemberSignInEmail = (memberId: string) =>
  apiGet<MemberSignInEmailDTO>(`/admin/members/${memberId}/sign-in-email`);

/** The shape returned after a role change, so the roster/drawer can patch in
 *  place. Mirrors the backend `AdminMemberRoleDTO`. */
export interface AdminMemberRoleDTO {
  id: string;
  slug: string;
  role: MemberRole;
  isSystem: boolean;
}

/** Grant or revoke `moderator` / `admin` on one member. Admin-only; the backend
 *  enforces the guardrails (no self-change, no house account, never the last
 *  admin) and 403/409s otherwise. */
export const patchAdminMemberRole = (memberId: string, role: MemberRole) =>
  apiPatch<AdminMemberRoleDTO>(`/admin/members/${memberId}/role`, { role });

/** The shape returned after an invite access change. Mirrors the backend
 *  `AdminMemberInviteAccessDTO`. */
export interface AdminMemberInviteAccessDTO {
  userId: string;
  slug: string;
  hasInviteAccess: boolean;
}

/** Pause or turn back on one member's ability to invite new people.
 *  Admin-only and audited (`invite_access_changed`). `memberId` may be the
 *  slug or the user id. A no-op answers the same 200 shape. */
export const patchAdminMemberInviteAccess = (
  memberId: string,
  hasInviteAccess: boolean,
) =>
  apiPatch<AdminMemberInviteAccessDTO>(
    `/admin/members/${memberId}/invite-access`,
    { hasInviteAccess },
  );

/** The `PATCH /mod/users/:userId/suspension` body. Mirrors the backend
 *  `LiftSuspensionDto`: the route refuses any other key and requires both the
 *  reason code and the note. `reportId` is sent whenever the lift answers a
 *  report. */
export interface LiftSuspensionInput {
  reasonCode: string;
  note: string;
  reportId?: string;
}

/**
 * Lift a member's active suspension (reinstate them), consuming the backend's
 * moderator endpoint `PATCH /mod/users/:userId/suspension` (liftSuspension).
 * Moderator/admin-only; the backend enforces the guardrails and 403s otherwise.
 */
export const liftUserSuspension = (
  userId: string,
  input: LiftSuspensionInput,
) => apiPatch<void>(`/mod/users/${userId}/suspension`, input);

/** The shape returned after verifying a member. Mirrors the backend
 *  `VerifiedMemberDTO`. */
export interface VerifiedMemberDTO {
  id: string;
  slug: string;
  verified: boolean;
  verifiedAt: string | null;
}

/** Verify a member (stamps who/when). Moderator/admin-only; the backend 404s an
 *  unknown member and is idempotent (verifying twice is a no-op). */
export const verifyMember = (memberId: string) =>
  apiPost<VerifiedMemberDTO>(`/admin/members/${memberId}/verify`, {});

/** The shape returned after restricting a member. Mirrors the backend
 *  `RestrictedMemberDTO`. */
export interface RestrictedMemberDTO {
  id: string;
  status: string;
  /** ISO expiry; `null` = permanent (a ban). */
  suspendedUntil: string | null;
}

/** The `POST /admin/members/:id/restrict` body. `duration` omitted = permanent
 *  (a ban); `"7d"`/`"24h"`/`"30d"` = a time-boxed suspension. `reasonCode` is a
 *  shared reason-catalogue code; `note` is the member-facing text. */
export interface RestrictMemberInput {
  reasonCode: string;
  note: string;
  duration?: string;
}

/** Restrict a member platform-wide. Moderator/admin-only; the backend enforces
 *  the guardrails (not yourself, not a staff/house account) and 403/404s
 *  otherwise, surfaced by the global mutation-error toast. */
export const restrictMember = (memberId: string, input: RestrictMemberInput) =>
  apiPost<RestrictedMemberDTO>(`/admin/members/${memberId}/restrict`, input);

/**
 * A member's SCOPED restriction (`users.restricted`), which is a different
 * thing from the suspension `RestrictedMemberDTO` above reports: a restricted
 * member stays active and keeps reading, but the write paths
 * `NotRestrictedGuard` covers refuse them until it lifts. Mirrors the backend
 * `MemberRestrictionDTO`.
 */
export interface MemberRestrictionDTO {
  id: string;
  restricted: boolean;
  /** ISO expiry; `null` when there is no restriction in force. */
  restrictedUntil: string | null;
}

/** Read a member's scoped restriction, so the drawer knows whether there is one
 *  to offer a lift for. Moderator/admin-only. */
export const getMemberRestriction = (memberId: string) =>
  apiGet<MemberRestrictionDTO>(`/admin/members/${memberId}/restriction`);

/** The `PATCH /admin/members/:id/restriction` body — the reason cited and the
 *  member-facing text they read in the outcome notification. */
export interface LiftRestrictionInput {
  reasonCode: string;
  note: string;
  reportId?: string;
}

/**
 * Lift a member's scoped restriction (TS-09). The counterpart `liftSuspension`
 * always had and `restrict` never did: before this endpoint the only way out of
 * a restriction was winning an appeal or waiting for it to lapse. Idempotent —
 * lifting one that is not in force returns the current state rather than an
 * error.
 */
export const liftMemberRestriction = (
  memberId: string,
  input: LiftRestrictionInput,
) =>
  apiPatch<MemberRestrictionDTO>(
    `/admin/members/${memberId}/restriction`,
    input,
  );

/** The shape returned after citing evidence against a member (ADM-9). Mirrors
 *  the backend `CitedMemberDTO`. */
export interface CitedMemberDTO {
  id: string;
  slug: string;
  note: string;
  citedAt: string;
}

/** Cite evidence against a member — a free-text note attached to their audit
 *  trail, called from the trust network graph inspector's "Cite" action.
 *  Moderator/admin-only; the backend 404s an unknown member. */
export const citeMember = (memberId: string, note: string) =>
  apiPost<CitedMemberDTO>(`/admin/members/${memberId}/cite`, { note });

/** The shape returned after a staff-role grant/revoke, so the roster/drawer
 *  can patch in place. Mirrors the backend's grant/revoke response. */
export interface AdminStaffRolesDTO {
  userId: string;
  slug: string;
  staffRoles: string[];
}

/**
 * Grant one additive staff role (e.g. `magazine_editor`) to a member.
 * Admin-only; the backend enforces the guardrails (no house account) and
 * 403/404s otherwise.
 *
 * `reason` is the admin's own words for why the grant was made, written to the
 * `staff_role_granted` audit row beside their name (PRD-288). The grant gates
 * which admin queues that person can work, so "who did this and why" has to
 * survive the click.
 */
export const grantStaffRole = (
  memberId: string,
  role: string,
  reason: string,
) =>
  apiPost<AdminStaffRolesDTO>(`/admin/members/${memberId}/staff-roles`, {
    role,
    reason,
  });

/** Revoke one additive staff role from a member. Admin-only. `reason` is
 *  recorded the same way {@link grantStaffRole}'s is. */
export const revokeStaffRole = (
  memberId: string,
  role: string,
  reason: string,
) =>
  apiDelete<AdminStaffRolesDTO>(
    `/admin/members/${memberId}/staff-roles/${role}`,
    { reason },
  );
