import { useCallback } from "react";
import { matchPath, useLocation } from "react-router-dom";
import { ACCESS_TABLES } from "./accessRules";
import { useAuth, type AuthContextValue } from "./providers/authContext";
import { useDemoMode } from "./providers/DemoModeProvider";
import { isStandaloneLaunch } from "./providers/standaloneLaunch";
import { linkToPath, routes } from "./routeMap";
import { LEGACY_REDIRECTS } from "./routes.redirects.data";
import { safeInternalPath } from "../shared/lib/safeInternalPath";
import type { StaffRoleId } from "../features/admin/staffRoles.registry";
import { useTeamRole, type TeamRole } from "../features/admin/adminRole";
import type { AuthUser, MemberRole } from "../features/auth/api/auth.api";
import { useMyStaffRoles } from "../features/auth/api/useMyStaffRoles";

/**
 * Auth gating policy for the walled-garden model.
 *
 * The gate decides with tables projected from `src/app/accessRules.ts`
 * (`ACCESS_TABLES`), where every rule carries the reasoning behind it. To gate
 * a new page, add a rule there: the build scripts and the robots check read
 * the same module, so the sitemap, the prerender set and this gate stay in
 * step with no second edit.
 */

/** Patterns closed to signed-out visitors (the denylist). */
const GATED_PATTERNS = ACCESS_TABLES.gated;

/** Public escape hatches that fall inside a gated prefix. */
const PUBLIC_EXCEPTIONS = ACCESS_TABLES.publicExceptions;

function matchesAny(pathname: string, patterns: readonly string[]): boolean {
  return patterns.some((pattern) => matchPath(pattern, pathname) !== null);
}

/** The unfinished Work & Economy surface, hidden in shipped builds. */
const COMING_SOON_PATTERNS = ACCESS_TABLES.comingSoon;

/**
 * True when a path belongs to the not-yet-launched Work & Economy surface and
 * should be hidden. Always false in local development so the area stays
 * reachable while it's being built.
 */
export function isComingSoonPath(pathname: string): boolean {
  if (import.meta.env.DEV) return false;
  return matchesAny(pathname, COMING_SOON_PATTERNS);
}

/** The link-href form of `isComingSoonPath` (see `isGatedLink`). */
export function isComingSoonLink(href: string): boolean {
  const path = linkToPath(href).split(/[?#]/)[0] || "/";
  if (!path.startsWith("/")) return false; // external / mailto / tel
  return isComingSoonPath(path);
}

/** The Pulse Live (quizshow) hosting paths, behind `useIsQuizshowVisible`. */
const QUIZSHOW_HOSTING_PATTERNS = ACCESS_TABLES.quizshowHosting;

/**
 * True for the Pulse Live (quizshow) hosting paths: My games and the game pages
 * under `/play/games` (print sheets included), and the presenter screen, remote
 * and print sheet under an event. `AppRoutes` sends a signed-in viewer for whom
 * `useIsQuizshowVisible` is false from these to the roadmap. `/play`,
 * `/play/:code`, `/play/tv` and the helper remote under `/play/remote` are not
 * hosting paths, so any signed-in member plays or helps; signed out, only
 * `/play/:code` and `/play/tv` stay reachable and the sign-in gate
 * (GATED_PATTERNS) answers first for the rest.
 */
export function isQuizshowHostingPath(pathname: string): boolean {
  return matchesAny(pathname, QUIZSHOW_HOSTING_PATTERNS);
}

/** The Pulse Live staff console paths (also in MODERATOR_PATTERNS). */
const QUIZSHOW_STAFF_PATTERNS = ACCESS_TABLES.quizshowStaff;

/**
 * True for the Pulse Live staff pages: the quiz templates list and a single
 * template, the win badge library, the events list and one event's badge
 * setup. The role gate admits moderators and admins there first; then
 * `AppRoutes` sends staff for whom `useIsQuizshowVisible` is false to their
 * landing page (admins to the admin home, moderators to the queues console),
 * as the backend `@Feature('quizshow')` guard would refuse every read.
 */
export function isQuizshowStaffPath(pathname: string): boolean {
  return matchesAny(pathname, QUIZSHOW_STAFF_PATTERNS);
}

/** Demo-only surfaces whose nav and footer entries disappear in live mode. */
const DEMO_ONLY_NAV_PATTERNS = ACCESS_TABLES.demoOnlyNav;

/** Paths inside a demo-only pattern that stay live in both modes. */
const DEMO_ONLY_NAV_EXCEPTIONS = ACCESS_TABLES.demoOnlyNavExceptions;

/** True when a path is a demo-only surface hidden from the live-mode nav. */
export function isDemoOnlyNavPath(pathname: string): boolean {
  if (matchesAny(pathname, DEMO_ONLY_NAV_EXCEPTIONS)) return false;
  return matchesAny(pathname, DEMO_ONLY_NAV_PATTERNS);
}

/** The link-href form of `isDemoOnlyNavPath` (see `isGatedLink`). */
export function isDemoOnlyNavLink(href: string): boolean {
  const path = linkToPath(href).split(/[?#]/)[0] || "/";
  if (!path.startsWith("/")) return false; // external / mailto / tel
  return isDemoOnlyNavPath(path);
}

/** Admin-only surfaces (the blanket `/admin/*` match and the admin guides). */
const ADMIN_PATTERNS = ACCESS_TABLES.admin;

/**
 * Moderator surfaces: `/mod/*` and every `/admin` path whose backend admits
 * Moderators too (the Pulse Live staff console included). `requiredRole`
 * checks it before ADMIN_PATTERNS.
 */
const MODERATOR_PATTERNS = ACCESS_TABLES.moderator;

/** Surfaces a staff-role grant narrows: closed unless the grant is held. */
const CAPABILITY_PATTERNS = ACCESS_TABLES.requiredGrants;

/**
 * Surfaces a staff-role grant opens on top of their role requirement. Entries
 * that predate PRD-282 each carry one grant, matching their old scalar field.
 */
const CAPABILITY_ELEVATED_PATTERNS = ACCESS_TABLES.elevatingGrants;

/**
 * The staff roles that each, on their own, satisfy `pathname`'s role
 * requirement. Empty when no grant elevates into it.
 */
export function elevatingCapabilities(pathname: string): StaffRoleId[] {
  for (const entry of CAPABILITY_ELEVATED_PATTERNS) {
    if (matchesAny(pathname, entry.patterns)) return [...entry.capabilities];
  }
  return [];
}

/** The sign-in entry pages that only make sense to a signed-out visitor. */
const GUEST_ONLY_PATTERNS = ACCESS_TABLES.guestOnly;

/** True when a path is only meaningful to logged-out visitors. */
export function isGuestOnlyPath(pathname: string): boolean {
  return matchesAny(pathname, GUEST_ONLY_PATTERNS);
}

/**
 * Paths the policy re-acceptance sheet must never cover (ID-14).
 *
 * Being asked to agree again is a hard stop on the member surface, and a hard
 * stop has to leave three doors open or it stops being a request and becomes a
 * hostage situation:
 *   - the DOCUMENTS themselves. Nobody can be asked to agree to something they
 *     are not allowed to go and read, so Terms, Privacy and the Community
 *     Guidelines stay open. (The sheet's own links point here, and it re-opens
 *     the moment they navigate anywhere else, so reading is a detour rather
 *     than an escape.)
 *   - LEAVING. `routes.deleteAccount` is carved out for the same reason the
 *     onboarding and deactivation gates already carve it out: a member who has
 *     decided to go should never have to agree to a new rule on the way out.
 *   - SIGNING OUT, which needs no path — the sheet has its own sign-out button.
 *
 * Only the member surface is covered in the first place (see
 * `usePolicyReacceptanceRequired`), so public marketing, the magazine, support
 * and the crisis pages are untouched whether or not they are listed here.
 */
const POLICY_REACCEPTANCE_EXEMPT_PATHS: string[] = [
  routes.terms,
  routes.privacy,
  routes.guidelines,
  routes.deleteAccount,
];

/**
 * True when the member's agreement is behind the revisions now in effect.
 *
 * `null`/absent `accepted*` counts as behind on purpose. Those columns were
 * never backfilled (agreeing is a specific act, so a manufactured version would
 * be a lie), which means a null is not "they are fine", it is "we have no
 * evidence they ever saw this" — and the whole point of the item is to stop
 * moderating people under rules nobody can show they were shown.
 *
 * Absent `policyVersions` entirely (an older backend, or a payload the
 * validator dropped) is NOT behind: with no signal at all, silently blocking
 * every member out of the app would be a far worse failure than asking nobody.
 */
export function needsPolicyReacceptance(
  policyVersions: AuthUser["policyVersions"],
): boolean {
  if (!policyVersions) return false;
  return (
    policyVersions.acceptedTerms !== policyVersions.currentTerms ||
    policyVersions.acceptedGuidelines !== policyVersions.currentGuidelines
  );
}

/**
 * Whether the re-acceptance sheet should be showing right now (ID-14).
 *
 * Deliberately a separate hook from `useAuthGateRedirect` rather than another
 * branch inside it: this gate has no destination to redirect TO. There is no
 * "re-accept" page — the member stays exactly where they are and a blocking
 * sheet covers the surface, so agreeing returns them to what they were doing
 * instead of dumping them on the feed. `App.tsx` mounts the sheet next to the
 * consent banner and reads this.
 *
 * Live mode only, and only for a settled, ordinary session:
 *   - demo mode records no acceptance and has no real member row;
 *   - `checking` means `/auth/me` is still in flight, so the answer is not yet
 *     knowable and flashing the sheet on every reload would be worse than
 *     waiting;
 *   - a member still mid-onboarding agrees to the guidelines at the end of the
 *     wizard, so asking them in a sheet on top of it would ask twice;
 *   - a suspended or deactivated member is already redirected to a page that
 *     explains their status, and a sheet over it would bury that explanation
 *     behind a request they cannot act on usefully anyway.
 */
export function usePolicyReacceptanceRequired(): boolean {
  const { loggedIn, checking, status, user } = useAuth();
  const { demoMode } = useDemoMode();
  const { pathname } = useLocation();

  if (demoMode || checking || !loggedIn) return false;
  if (status !== "active") return false;
  if (!user?.onboardedAt) return false;
  if (POLICY_REACCEPTANCE_EXEMPT_PATHS.includes(pathname)) return false;
  if (!isGatedPath(pathname)) return false;
  return needsPolicyReacceptance(user.policyVersions);
}

/** The role a path demands, or null when logged-in access is sufficient. */
export function requiredRole(pathname: string): "admin" | "mod" | null {
  if (matchesAny(pathname, MODERATOR_PATTERNS)) return "mod";
  if (matchesAny(pathname, ADMIN_PATTERNS)) return "admin";
  return null;
}

/** The staff role a path demands, or null when the account tier is sufficient. */
export function requiredCapability(pathname: string): StaffRoleId | null {
  for (const entry of CAPABILITY_PATTERNS) {
    if (matchesAny(pathname, entry.patterns)) return entry.capability;
  }
  return null;
}

/**
 * True when `pathname` is closed to logged-out visitors — i.e. it matches a
 * gated pattern and isn't a public escape hatch. This is the single source of
 * truth shared by the route guard and the nav/footer link filtering.
 */
export function isGatedPath(pathname: string): boolean {
  if (matchesAny(pathname, PUBLIC_EXCEPTIONS)) return false;
  return matchesAny(pathname, GATED_PATTERNS);
}

/**
 * True when a link destination is gated. Accepts the same href strings the
 * nav/footer feed to `linkToPath()` (clean paths, legacy design filenames, or
 * in-page anchors); the trailing #anchor is dropped before matching, and
 * external/non-path hrefs are treated as public.
 */
export function isGatedLink(href: string): boolean {
  const path = linkToPath(href).split(/[?#]/)[0] || "/";
  if (!path.startsWith("/")) return false; // external / mailto / tel
  return isGatedPath(path);
}

/**
 * Returns a predicate that decides whether a nav/footer link should be shown to
 * the current visitor: logged-out visitors don't see links into the gated
 * member surface, and signed-in viewers also lose links their account tier and
 * staff-role grants cannot open (`useCanOpenRoute`).
 */
export function useIsLinkVisible(): (href: string) => boolean {
  const { loggedIn } = useAuth();
  const { demoMode } = useDemoMode();
  const { role } = useTeamRole();
  const canOpenRoute = useCanOpenRoute(role);
  return (href: string) =>
    !isComingSoonLink(href) &&
    (demoMode || !isDemoOnlyNavLink(href)) &&
    (loggedIn || !isGatedLink(href)) &&
    canOpenRoute(href);
}

/**
 * Public legal, help and contact pages a deactivated member can still read
 * (PRD-330). Someone deciding whether to cancel an erasure needs Terms and
 * Privacy, and someone stuck in that state needs Help and a way to reach the
 * team. Every one of them is public, so this grants nothing new.
 */
const PUBLIC_READING_PAGES: string[] = [
  routes.terms,
  routes.privacy,
  routes.guidelines,
  routes.cookies,
  routes.policiesAccessibility,
  routes.policiesSecurity,
  routes.imprint,
  routes.help,
  routes.contact,
];

/**
 * The pages above plus every short alias that redirects to one of them
 * (`/terms`, `/help`, `/contact` and the rest). The gate runs before
 * `LEGACY_REDIRECTS` does, so an alias missing here would bounce a deactivated
 * member to delete-account before it could redirect. Derived from the redirect
 * table, so a new alias is covered with no second edit.
 */
const READABLE_WHILE_DEACTIVATED: string[] = [
  ...PUBLIC_READING_PAGES,
  ...LEGACY_REDIRECTS.filter(([, target]) =>
    PUBLIC_READING_PAGES.includes(target),
  ).map(([alias]) => alias),
];

/**
 * True when a signed-in member's account tier and staff-role grants fall short
 * of what `pathname` demands: an admin or mod surface without the role (or an
 * elevating grant), or a capability-gated surface (e.g. /magazine/editor)
 * without the matching grant. Admins are a superset of every capability.
 */
function isClosedByStaffGate(
  pathname: string,
  role: AuthContextValue["role"],
  staffRoles: readonly string[] | null | undefined,
): boolean {
  const grants = staffRoles ?? [];
  const need = requiredRole(pathname);
  // An additive grant can satisfy a role requirement on its own, wherever
  // the backend guard accepts the same union (CAPABILITY_ELEVATED_PATTERNS).
  const hasElevatingGrant = elevatingCapabilities(pathname).some((capability) =>
    grants.includes(capability),
  );
  if (need === "admin" && role !== "admin" && !hasElevatingGrant) return true;
  if (
    need === "mod" &&
    role !== "moderator" &&
    role !== "admin" &&
    !hasElevatingGrant
  ) {
    return true;
  }
  const capability = requiredCapability(pathname);
  return Boolean(
    capability && role !== "admin" && !grants.includes(capability),
  );
}

/** Who is looking: the account tier and the staff-role grants held on top. */
export interface RouteViewer {
  role: MemberRole | null | undefined;
  staffRoles: readonly string[] | null | undefined;
}

/**
 * Whether `viewer` may open the page behind `href`, decided by the staff
 * route gate. The one viewer-aware form of the gate, shared by the admin rail
 * badges, the account menu, the role-links check and nav link filtering.
 * Accepts the same href strings as `isGatedLink`; external and non-path hrefs
 * are open. Pure: the demo-mode bypass lives only in `useAuthGateRedirect`.
 */
export function isRouteOpenToViewer(
  href: string,
  viewer: RouteViewer,
): boolean {
  const path = linkToPath(href).split(/[?#]/)[0] || "/";
  if (!path.startsWith("/")) return true; // external / mailto / tel
  return !isClosedByStaffGate(path, viewer.role ?? null, viewer.staffRoles);
}

/**
 * `isRouteOpenToViewer` for the current viewer holding `role`. Grants come
 * from `useMyStaffRoles`, which lists every grant for an admin and follows the
 * demo role switcher. The role is a parameter because every caller already
 * holds the viewer's role (the simulated one in the demo, `useAuth().role`
 * live). Used by the admin rail badges, the account menu, the role-links check
 * and nav link filtering.
 */
export function useCanOpenRoute(role: TeamRole): (href: string) => boolean {
  const staffRoles = useMyStaffRoles();
  return useCallback(
    (href: string) => isRouteOpenToViewer(href, { role, staffRoles }),
    [role, staffRoles],
  );
}

/**
 * True while the gate is turning a signed-in member away from a staff or admin
 * surface they followed a link to. `StaffOnlyBounceToast` reads this to tell
 * them why they landed on their feed. It is true only when the redirect the
 * gate chose is the staff bounce itself, so the deactivated, suspended and
 * demo-sandbox branches (which decide first) never raise it.
 */
export function useIsStaffOnlyBounce(): boolean {
  const { loggedIn, role, staffRoles } = useAuth();
  const { pathname } = useLocation();
  const gateRedirect = useAuthGateRedirect();
  return (
    loggedIn &&
    gateRedirect === routes.feed &&
    isClosedByStaffGate(pathname, role, staffRoles)
  );
}

/**
 * When a logged-out visitor lands on a gated route, returns the sign-in path
 * with a `?next=` back-link so they return here after authenticating. Returns
 * null when the visitor is allowed through (logged in, or on a public route).
 */
export function useAuthGateRedirect(): string | null {
  const { loggedIn, checking, role, status, user, staffRoles } = useAuth();
  const { demoMode } = useDemoMode();
  const { pathname, search, hash } = useLocation();

  // Live-mode session probe still in flight: don't decide the gate yet, or we'd
  // bounce a signed-in member reloading a gated page to sign-in before /auth/me
  // confirms. AppRoutes holds gated paths on a loader meanwhile.
  if (checking) return null;

  if (loggedIn) {
    // A deactivated member — paused, or inside the 30-day erasure grace window —
    // is hidden everywhere and 403s on every ActiveMemberGuard route. Letting
    // them through to /feed would render an app where nothing loads and no
    // screen explains why. Send them to the delete-account page instead: it
    // hosts both the pending-erasure banner (with the cancel button that is the
    // only way back out of grace) and the reactivation copy. Demo mode has no
    // real status, so this never fires there.
    //
    // Note the backend auto-reactivates a *deactivated* member on Google
    // sign-in, so in practice this catches the erasure-grace case.
    if (!demoMode && status === "deactivated") {
      // Three carve-outs, all for the same reason — a blanket redirect would
      // hide the one page that explains what is happening.
      //   - `routes.deleteAccount` is the destination itself, and hosts the
      //     cancel button that is the only way back out of erasure grace.
      //   - `routes.status` is the public platform-status page (ID-16). It is
      //     the single surface that tells someone whether the PLATFORM is down
      //     rather than their account being broken. Bouncing a deactivated
      //     member off it during an outage leaves them looking at a
      //     delete-account screen with no way to learn that nothing is wrong
      //     with them. It is public, so this grants nothing they could not
      //     already read signed out.
      //   - `routes.dataExport` is the LAST window in which the export is worth
      //     anything: this branch mostly catches the erasure grace, so the data
      //     is about to be deleted permanently. See the note on the suspended
      //     branch below for why the export and deletion pages are exempt from
      //     every account-state bounce, and please do not tidy this away.
      //   - The legal, help and contact pages and their short aliases
      //     (`READABLE_WHILE_DEACTIVATED`, PRD-330).
      const reachableWhileDeactivated: string[] = [
        routes.deleteAccount,
        routes.dataExport,
        routes.status,
        ...READABLE_WHILE_DEACTIVATED,
      ];
      return reachableWhileDeactivated.includes(pathname)
        ? null
        : routes.deleteAccount;
    }
    // Opening the INSTALLED app. The manifest's start_url is "/?mode=standalone"
    // (see providers/standaloneLaunch.ts), and "/" is the marketing homepage
    // for everyone, so without this a signed-in member tapping the home-screen
    // icon landed on the landing page every time. The launch marker is the
    // only thing that distinguishes this from a member choosing to open "/"
    // from inside the app, which stays reachable. Signed-out launches fall
    // through and keep the homepage. Placed BEFORE the suspended check so a
    // suspended member's launch still reaches /feed, whose own gate then
    // shows them the page that explains the suspension.
    if (pathname === routes.homepage && isStandaloneLaunch(search)) {
      return routes.feed;
    }
    // A suspended member: their sessions are revoked and every ActiveMemberGuard
    // route 403s, so a gated page would render a blank screen with no
    // explanation. Send them to the account-suspended page (or account-banned
    // when the suspension is permanent — status "suspended" with no
    // `suspendedUntil`), which now shows the real reason + expiry from /auth/me.
    // Unlike a deactivation, a suspension still lets them read PUBLIC content
    // (magazine, policies, crisis pages), so only a *gated* path bounces — and
    // the status + appeal pages are always allowed so the reason and the appeal
    // stay reachable. Demo mode has no real status, so this never fires there.
    if (!demoMode && status === "suspended") {
      const target = user?.suspendedUntil
        ? routes.accountSuspended
        : routes.accountBanned;
      // `routes.dataExport` and `routes.deleteAccount` are exempt DELIBERATELY,
      // and the exemption must survive the next tidy-up of this list.
      //
      // Leaving and taking your data with you are the two things moderation
      // state may never take away. They are also the two things the banned page
      // itself sends people to do: its "Request full data erasure" button
      // targets `routes.deleteAccount`, and a separate button targets
      // `routes.dataExport` for a plain data download. Without these two
      // entries that erasure button was a loop (bounce to
      // /system/account-banned, press, bounce again) with no way through for
      // the one class of member who most needs it, since a permanent ban is
      // `status === "suspended"` with no `suspendedUntil` and therefore lands
      // on exactly that page.
      //
      // The server already agrees and always has: `AccountController` carries
      // no `ActiveMemberGuard` precisely so that "account lifecycle actions
      // (deactivate, deletion, export, DSAR, sessions) must remain reachable"
      // (queerpulse-backend/src/account/account.controller.ts). So this closes a
      // gap where the CLIENT gate forbade what the API allowed. Both paths stay
      // gated for everyone signed out; this exempts them from the account-state
      // bounce only.
      const alwaysAllowed: string[] = [
        routes.accountSuspended,
        routes.accountBanned,
        routes.appealSubmit,
        routes.appealOutcome,
        routes.dataExport,
        routes.deleteAccount,
      ];
      if (alwaysAllowed.includes(pathname)) return null;
      return isGatedPath(pathname) ? target : null;
    }
    // Role-gate admin/mod surfaces. Demo mode is intentionally an explorable
    // sandbox where the admin panel is reachable (its team role is simulated via
    // the demo-only role store in features/admin/adminRole.ts), so role isn't enforced
    // there — but that sandbox exists for local development only. Requiring DEV
    // as well as demo means no shipped build can ever reach the bypass, even one
    // deliberately built with VITE_DEMO=1: `import.meta.env.DEV` is inlined false
    // by `vite build`, so the guard below is unconditional in every artifact.
    //
    // A member turned away lands on their own feed, where
    // `StaffOnlyBounceToast` (see `useIsStaffOnlyBounce`) says their account
    // has no access to that page (PRD-330). The marketing homepage gave them
    // no reason.
    if (
      (!demoMode || !import.meta.env.DEV) &&
      isClosedByStaffGate(pathname, role, staffRoles)
    ) {
      return routes.feed;
    }
    // Nothing to sign into when you're already in — send members on to their
    // feed (or the `?next=` they were headed for) instead of the auth screens.
    if (isGuestOnlyPath(pathname)) {
      return safeInternalPath(new URLSearchParams(search).get("next"));
    }
    // The post-signup onboarding wizard is one-time. A member who already
    // finished it (onboardedAt set — backfilled for pre-existing members) has no
    // reason to be back here; browser autofill of the saved /auth/onboarding URL
    // is the usual way they land on it, and replaying it can silently re-submit
    // profile fields (the intents step overwrites `lookingFor`). Bounce them to
    // their feed. A member still mid-onboarding (onboardedAt null) falls through
    // and keeps the wizard. Demo mode is left explorable so the flow can be
    // previewed — it only ever fires in live mode.
    if (
      !demoMode &&
      user?.onboardedAt &&
      matchPath(routes.onboarding, pathname)
    ) {
      return routes.feed;
    }
    // The forward direction of the same one-time gate: a member still
    // mid-onboarding (onboardedAt null) who navigates straight to the member
    // surface (e.g. a bookmarked /feed, or the address bar) is nudged back into
    // the wizard instead of being left to wander it unfinished. Scoped to
    // `isGatedPath` — the same member-only surface GATED_PATTERNS already
    // fences off from logged-out visitors — rather than every logged-in-reachable
    // page, so it reads as one denylist: public marketing, magazine/cinema
    // browsing, legal (terms/privacy), support/contact, and the auth flow
    // (sign-in/request-invite) are never gated, so none of them are touched
    // here either — reading Terms or reaching contact support never gets
    // trapped. `routes.deleteAccount` is carved out explicitly even though
    // it lives under the gated `/account/*` prefix: a member who wants to leave
    // the platform shouldn't have to finish onboarding first, mirroring the
    // deactivated-member carve-out for the same page above. This is a
    // client-side nudge only — it does not change what the backend allows.
    if (
      !demoMode &&
      !user?.onboardedAt &&
      pathname !== routes.deleteAccount &&
      !matchPath(routes.onboarding, pathname) &&
      isGatedPath(pathname)
    ) {
      return routes.onboarding;
    }
    return null;
  }
  if (!isGatedPath(pathname)) return null;

  // The whole location rides along (PRD-320): a deep link such as
  // `/local/housing?tab=flatmates` or a `?rsvp=` link has to land on the same
  // tab after sign-in. Both consumers keep the query and hash on the way back:
  // `safeInternalPath` (sign-in page, guest-only bounce above) returns
  // `pathname + search + hash` for a same-origin value, and the backend's
  // `safeRedirectPath` passes a value that starts with a single `/` and holds
  // no scheme, backslash or whitespace.
  return `${routes.signIn}?next=${encodeURIComponent(pathname + search + hash)}`;
}
