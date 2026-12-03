import {
  apiGet,
  apiPost,
  ensureCsrf,
  postUnversionedResult,
  type UnversionedPostResult,
} from "../../../shared/api/client";
import { API_BASE_URL } from "../../../shared/api/config";
import { validateAuthUser } from "../../../shared/api/validation";
import type { PolicyVersions } from "../../../shared/api/consent.api";
import { TERMS_VERSION } from "./ageAttestation.api";
import type { CropRect } from "../../../shared/components/ui/cropGeometry";
import type { PhotoFraming } from "../../../shared/contracts/contracts";

/**
 * `deactivated` covers BOTH member-initiated pauses and the 30-day erasure
 * grace period — the backend sets the same status for each, since both mean
 * "hidden everywhere but recoverable". Every `ActiveMemberGuard` route 403s for
 * these members, so the app must route them somewhere useful rather than let
 * them land on a feed that fails to load (see authGate.ts).
 */
export type MemberStatus = "active" | "suspended" | "deactivated";
export type MemberRole = "member" | "moderator" | "admin";

export interface AuthUser {
  id: string;
  email: string;
  /**
   * The session this browser holds (its refresh-token family), as the access
   * token names it. Sign-out and Quick Exit bind their logout to it, so a
   * logout that lands late can never end a newer session (ENG-741). `null`
   * or absent when the backend or the token predates the field; the logout
   * is then unbound, as before.
   */
  sessionId?: string | null;
  status: MemberStatus;
  role: MemberRole;
  /**
   * ISO timestamp of the member's 18+ self-attestation, or null if they haven't
   * passed the age gate yet (spec 06). A member with a null value must be forced
   * through the onboarding attestation before they can use the app.
   */
  ageAttestedAt: string | null;
  /**
   * ISO timestamp of when the member finished the one-time post-signup
   * onboarding wizard, or null while they're still mid-onboarding. The auth
   * gate reads this to bounce an already-onboarded member off `/auth/onboarding`
   * (see authGate.ts) — the wizard is one-time, so landing back on it (usually
   * via browser autofill of the saved URL) should not replay it. Backfilled to
   * the account's creation time for members who predate this field.
   */
  onboardedAt: string | null;
  /**
   * For a suspended member: ISO expiry of a timed suspension, or `null` while
   * their status is "suspended" — a `null` here means a permanent ban (routed to
   * the account-banned page vs the timed account-suspended one). `null`/absent
   * for everyone else. A suspended member is locked out of every gated endpoint,
   * so `/auth/me` (JWT-only) is where the account-suspended page reads this.
   */
  suspendedUntil?: string | null;
  /**
   * The moderator's reason for a suspension/ban — `note` (the member-facing text)
   * + `reasonCode` category — sourced from the member's latest moderation-outcome
   * notification. `null` when the member isn't suspended, or when no reason is on
   * record (a suspension predating that notification); the page then shows
   * generic copy.
   */
  suspension?: { note: string; reasonCode: string } | null;
  /**
   * Additive "staff role" grants (e.g. `magazine_editor`) held on top of the
   * account tier (`role`) — orthogonal capabilities, not a higher tier. Defaults
   * to `[]` at the validation seam (`validateAuthUser`) when the backend payload
   * omits it, so older/partial `/auth/me` responses never crash. Untyped as
   * `StaffRoleId[]` here to avoid a dependency from `auth` → `admin`; callers
   * narrow with `isStaffRoleId`/`STAFF_ROLE_IDS` (see `useMyStaffRoles`).
   */
  staffRoles: string[];
  /**
   * Early-access grants this member holds for features that are still
   * unlaunched (e.g. `quizshow`), granted per member by an admin. Defaults to
   * `[]` at the validation seam (`validateAuthUser`) when the backend payload
   * omits it, the same way as `staffRoles`. Untyped as `EarlyAccessFeatureKey[]`
   * so a key the backend adds first never fails validation; callers narrow
   * with `isEarlyAccessFeatureKey` (see `useHasEarlyAccess`).
   */
  earlyAccessFeatures: string[];
  /**
   * True when the account has a Google identity linked, so step-up can offer
   * Google. Set by `validateAuthUser`, which defaults it to true when the
   * backend omits it.
   */
  hasGoogle?: boolean;
  /**
   * The Terms + Community Guidelines revisions this member has agreed to,
   * paired with the ones currently in effect (ID-14). When either `accepted*`
   * is behind (or `null`) the re-acceptance sheet opens over the member surface
   * — see `needsPolicyReacceptance` in `app/authGate.ts`.
   *
   * Optional so an older backend that predates the field simply never triggers
   * the sheet, rather than failing `validateAuthUser` and holding every gated
   * route.
   */
  policyVersions?: PolicyVersions;
  profile: {
    slug: string;
    firstName: string;
    lastName: string;
    pronouns?: string;
    avatarUrl?: string | null;
    /** Saved reframe crop for `avatarUrl` (fractions of the source image),
     *  when the member cropped their avatar in the reframe editor. */
    avatarCrop?: CropRect | null;
    /** Saved focal point and zoom for the tall portrait of `avatarUrl`.
     *  Present only beside a photo the viewer may see. */
    photoFraming?: PhotoFraming | null;
  };
}

// A malformed /auth/me silently holds or corrupts every gated route, so it is
// the one response we validate at runtime (P1-12). `validateAuthUser` narrows
// the body or throws, turning backend shape-drift into a loud ApiError(422)
// instead of an app full of `undefined`. (No timeout override → the 15s default.)
export const fetchMe = () =>
  apiGet<AuthUser>("/auth/me", undefined, validateAuthUser);
// Logout is UNVERSIONED (`/auth/logout`, not `/v1/auth/logout`): the backend
// controller is `@Version(VERSION_NEUTRAL)` so the request stays under the
// `path=/auth` scope of the refresh-token cookie. A versioned call would omit
// that cookie, and the backend's revoke-row + socket-disconnect step would
// silently no-op. The caller clears local session state whatever the result,
// and reads it only to settle the pending-logout marker (`pendingLogout.ts`):
// a 2xx clears it, any failure keeps it for the next app load to retry. A
// stale CSRF token gets one retry inside `postUnversionedResult`.
//
// `pushEndpoint` names this device's push subscription, so the backend removes
// it in the same request that revokes the session (ENG-225). `sessionId`
// names the session this logout means to end (`AuthUser.sessionId`): the
// backend then ends only that session and leaves a newer one in the browser
// untouched (ENG-741). Each is omitted when unknown, and with neither the
// body is empty exactly as before. `keepalive` lets the request finish when
// the tab is closed right after "Sign out".
export const postLogout = (
  pushEndpoint?: string,
  sessionId?: string | null,
): Promise<UnversionedPostResult> => {
  const body = {
    ...(pushEndpoint ? { pushEndpoint } : {}),
    ...(sessionId ? { sessionId } : {}),
  };
  return postUnversionedResult("/auth/logout", {
    body: Object.keys(body).length > 0 ? body : undefined,
    keepalive: true,
  });
};
/**
 * Stamp the member as having finished onboarding (idempotent server-side — the
 * first completion time wins). Fired when a new member reaches the wizard's
 * final step; demo mode never calls it. Best-effort: the caller ignores
 * failures, since the gate and the migration's backfill cover the common cases.
 *
 * `guidelinesVersion` should be the value read from `GET /platform-status`
 * (`usePlatformStatus().data?.guidelinesVersion`) — the single source of
 * truth for the current revision, so this file no longer keeps its own
 * hardcoded copy that could drift from the backend's
 * `CURRENT_GUIDELINES_VERSION` (users.service.ts). Omit it (e.g. the status
 * query hasn't resolved yet) and the backend falls back to its own current
 * version, which is the correct answer either way.
 */
export const postCompleteOnboarding = (guidelinesVersion?: string) =>
  apiPost<{ onboardedAt: string }>("/auth/onboarding/complete", {
    guidelinesVersion,
  });
export const bootstrapCsrf = ensureCsrf;

/** Optional knobs for the Google consent hop — see `redirectToGoogle`. */
export type GoogleRedirectOptions = {
  invite?: string;
  ageAttested?: boolean;
  switchAccount?: boolean;
};

/**
 * Full-page navigation to the Google consent screen (not a fetch). Pass
 * `redirectTo` to tell the backend where to send the browser back after a
 * successful login — otherwise the callback uses its own default landing page.
 * Pass `invite` when registering off an invite link so the backend redeems it
 * during signup; a brand-new Google user with no invite is rejected.
 *
 * `ageAttested` carries the 18+ self-attestation ticked on the invite landing
 * page. The backend REQUIRES it to create a new account (Terms §eligibility) and
 * stamps `users.age_attested_at` from it — a returning member doesn't need it,
 * so sign-in omits it. It rides the OAuth `state` param across the consent hop.
 *
 * `switchAccount` asks the backend for Google's account chooser
 * (`prompt=select_account`) instead of letting Google reuse the one session it
 * already has. Set it on a RETRY after a failed sign-in: without it the second
 * click re-sends the same identity that just bounced, so a member signed into
 * the wrong Google account can never offer a different one.
 */
export function redirectToGoogle(
  redirectTo?: string,
  options: GoogleRedirectOptions = {},
): void {
  const { invite, ageAttested, switchAccount } = options;
  const params = new URLSearchParams();
  if (invite) params.set("invite", invite);
  if (redirectTo) params.set("redirect", redirectTo);
  if (ageAttested) {
    params.set("ageAttested", "1");
    params.set("termsVersion", TERMS_VERSION);
  }
  if (switchAccount) params.set("switchAccount", "1");
  const qs = params.toString();
  window.location.href = `${API_BASE_URL}/auth/google${qs ? `?${qs}` : ""}`;
}
