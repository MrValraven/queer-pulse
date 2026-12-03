import { matchPath, useLocation } from "react-router-dom";
import { useAuth, type AuthContextValue } from "./providers/authContext";
import { useDemoMode } from "./providers/DemoModeProvider";
import { isStandaloneLaunch } from "./providers/standaloneLaunch";
import { linkToPath, routes } from "./routeMap";
import { LEGACY_REDIRECTS } from "./routes.redirects.data";
import { safeInternalPath } from "../shared/lib/safeInternalPath";
import type { StaffRoleId } from "../features/admin/staffRoles.registry";
import type { AuthUser } from "../features/auth/api/auth.api";

/**
 * Auth gating policy for the walled-garden model.
 *
 * QueerPulse is invite-only, so the member surface (feed, messages, communities,
 * gatherings, economy, studio, cinema, the account area, admin/mod, …) is
 * closed to logged-out visitors. Marketing, the magazine, the Cinema teaser,
 * resources, safety/crisis pages, policies, and the auth flow stay public so
 * the platform can still attract members and support people in crisis who
 * aren't signed in.
 *
 * "Public" is not the same as "launched": the Cinema teaser at `/cinema`,
 * culture and studio are all ungated here yet resolve to an honest
 * not-launched page in live mode, decided in each feature's `routes.tsx` (see
 * `DEMO_ONLY_NAV_PATTERNS` below for the matching nav rule).
 *
 * This is a denylist: anything not matched here is public by default, which keeps
 * legal/marketing pages from ever being locked by accident. To gate a new page,
 * add its path (or a `/prefix/*` pattern) to GATED_PATTERNS.
 */
const GATED_PATTERNS: string[] = [
  // Account hub + all settings sub-flows
  "/account",
  "/account/*",
  // Work / economy (jobs, housing, mentorship, freelance tools, …)
  "/work",
  "/work/*",
  "/economy",
  "/economy/*",
  // Music studio (creator platform)
  "/studio",
  "/studio/*",
  // Admin & moderation panels
  "/admin",
  "/admin/*",
  "/mod/*",
  // Magazine editorial tools (dashboard + deck authoring) — staff-only
  "/magazine/editor",
  "/magazine/editor/*",
  // Magazine writer workspace (work/pitches/submissions/payments): staff-only
  "/magazine/writer",
  "/magazine/writer/*",
  // Personal member surfaces
  "/feed",
  "/search",
  "/members",
  "/members/*",
  "/member-directory-filter",
  // The persona directory. `GET /subprofiles/directory` sits under the
  // controller's class-level `ActiveMemberGuard` with no `@Public()`, so
  // without this a signed-out visitor rendered the page and parked on
  // "We couldn't load the directory" behind a Retry that can never succeed.
  // Only the directory itself: the standalone persona page `/p/:handle` reads
  // the `@Public()` `by-handle/:handle` route and stays public, and a linked
  // persona at `/members/:slug/:subslug` is already covered by `/members/*`.
  // ENG-156.
  "/subprofiles",
  "/dating",
  "/reading-groups",
  // Book clubs are their own type: the directory, the start form and a club's
  // own pages (`/book-club/:slug`, `/book-club/:slug/post/:postId`). The old
  // `/reading-groups` link stays gated above and redirects to the directory.
  "/book-clubs",
  "/book-clubs/*",
  "/book-club/*",
  "/family",
  "/messages",
  // `/messages/join/:token` (PRD-358, the group invite-link landing page) is a
  // child route: matchPath treats the bare "/messages" as an EXACT match, the
  // same gap the `/forum` comment above already names, so without the
  // wildcard the join link would be reachable while signed out.
  "/messages/*",
  "/notifications",
  // Shared saved lists (/lists/:token) are members-only by product decision.
  "/lists/*",
  // Communities
  "/communities",
  "/communities/*",
  "/community/*",
  // Gatherings, events & the social calendar
  "/calendar",
  "/events",
  "/gatherings",
  "/gatherings/*",
  "/rsvp",
  "/host",
  "/create-gathering",
  // The month page (`/create-gathering/month`). matchPath reads the bare pattern as exact.
  "/create-gathering/*",
  // Pulse Live (quizshow). `/play` itself, My games (`/play/games`, its
  // game pages and their print sheets) and the helper remote (`/play/remote`
  // and `/play/remote/:sessionId`) are members only; the presenter, the remote
  // and the print sheet of an event sit under /gatherings/* above. The join
  // page `/play/:code` and the TV pairing page `/play/tv` are deliberately
  // absent: a signed-out guest or a TV with no account opens them (the join
  // page shows its own pre-sign-in card). No wildcard on `/play`, because
  // matchPath reads the bare pattern as exact and `/play/*` would gate both.
  // A new static `/play/<segment>` must be added here (and to
  // scripts/publicPaths.mjs) or be deliberately public.
  "/play",
  "/play/games",
  "/play/games/*",
  "/play/remote",
  "/play/remote/*",
  // A guest community's collab invite (`/collab-invites/:inviteId`), read
  // and answered by that community's owners, co-owners and mods.
  "/collab-invites",
  "/collab-invites/*",
  // The Go together friend-match questionnaire and day-after feedback prompt
  // (F3). `/go-together/*` covers both, the same wildcard pattern `/forum/*`
  // needs just below: the bare "/go-together" is never a route on its own, so
  // without the wildcard the questionnaire and feedback children would be
  // publicly reachable.
  "/go-together",
  "/go-together/*",
  // Forum. `/forum/*` is what covers the full-page composer at `/forum/new`:
  // matchPath treats the bare "/forum" as an EXACT match, so without the
  // wildcard every child route under it would be publicly reachable.
  "/forum",
  "/forum/*",
  "/thread",
  "/thread/*",
  // Community stories & pathways. The coming-out guide (/coming-out) is a public
  // support page — it renders in the marketing PageShell and, like the resources
  // and safety/crisis pages, must reach a questioning visitor who isn't signed
  // in, so it is intentionally NOT gated here. `/parents` only redirects to the
  // gated `/family`, so gating it keeps the bounce consistent.
  "/changemakers",
  "/changemaker/*",
  "/parents",
  "/caregivers",
  // Member-only actions
  "/magazine/submit-story",
  "/magazine/apply-to-write",
  // Partners and volunteering are for members only (2026-12-02): the backend
  // answers every `/partners` and `/volunteering` read with a 401 for a
  // signed-out caller, so the pages that read them go to sign-in first. The
  // splats cover the partner directory, each partner page, the partner
  // application, the volunteer listing, each opportunity, the activism guide
  // (`/about/volunteer/guide`) and the organiser-side post, edit and manage
  // pages. Written as literals because `scripts/publicPaths.mjs` mirrors this
  // list by text.
  "/about/partners",
  "/about/partners/*",
  "/about/volunteer",
  "/about/volunteer/*",
  // The old standalone story-submission tracker, now a legacy redirect into
  // the writer workspace's Submissions tab (`routes.redirects.data.ts`). Kept
  // here so a signed-out visitor still goes to sign-in; after sign-in the
  // redirect lands on `/magazine/writer`, where the `magazine_writer` gate in
  // CAPABILITY_PATTERNS below applies.
  routes.pitchTracker,
  // Block & mute is an account-settings surface that lives under /safety, where
  // the crisis pages around it are deliberately public.
  routes.blockMute,
  // The one-time onboarding wizard (and its legacy `/auth/welcome` alias). The
  // one-time gate further down only fires for members who are already logged
  // in, so without this a logged-out visitor rendered the whole wizard.
  routes.onboarding,
  routes.welcome,
  // Local discovery: directory & map. The retired `/local/safe-spaces` path
  // stays ungated so its legacy redirect to the homepage fires.
  "/local/directory",
  "/local/directory/*",
  "/local/map",
  "/local/venue",
  "/local/venue/*",
  // Housing board, listing detail, flatmates tab and co-ops are all
  // member-only. The `/*` splat covers every descendant, `/local/housing/coop`
  // and `/local/housing/coop/*` included.
  "/local/housing",
  "/local/housing/*",
  // The arriving and visa guides are admin-only for now while they are not
  // ready for members. Gated here so a signed-out visitor goes to sign-in;
  // ADMIN_PATTERNS below turns away every signed-in member who is not an admin.
  routes.arriving,
  routes.visas,
  "/business-directory",
  "/spaces-map",
  // Cinema: every Cinema page is for granted members (design 4.1). Signed-out
  // visitors keep only the teaser at `/cinema` (PUBLIC_EXCEPTIONS below).
  // `/cinema/credits` is gated here because it needs a session; the rule that
  // lets any signed-in member open it without a grant lives in `cinemaRoutes`.
  "/cinema",
  "/cinema/*",
  // Culture's commission-interest form (PRD-46). The Culture landing page is
  // public and unlaunched, but this one child route is a live member action:
  // `POST /commissions/interest` is `ActiveMemberGuard`ed, so a logged-out
  // visitor could only ever fill the form in and be 401'd on submit. Written as
  // a literal because `scripts/publicPaths.mjs` mirrors this list by text and
  // the constant lives in `features/culture/commissionInterest.paths.ts`; the
  // two must be changed together.
  "/magazine/culture/commission-interest",
];

/**
 * Public escape hatches that fall *inside* a gated prefix. The studio ships its
 * own sign-in and error screens, which must stay reachable without a session.
 */
const PUBLIC_EXCEPTIONS: string[] = [
  // The Cinema teaser. Every other `/cinema/*` path is gated above.
  "/cinema",
  "/studio/sign-in",
  "/studio/404",
  "/studio/500",
  "/studio/off-air",
  // The studio's public shopfront: the logged-out landing renders at /studio
  // itself, and the outward-facing info pages stay readable without a session
  // so prospective members can reach them. The press kit is for granted
  // members only (Studio v3); its printed one-sheet is what reaches press.
  "/studio",
  "/studio/about",
  "/studio/accessibility",
  "/studio/terms",
  "/studio/help",
  "/studio/end-card",
];

function matchesAny(pathname: string, patterns: string[]): boolean {
  return patterns.some((pattern) => matchPath(pattern, pathname) !== null);
}

/**
 * The "Work & Economy" surface (Career + Economy columns of the Work meganav,
 * plus the freelance calculators that hang off `/economy`) is still being
 * finished, so for now it's hidden from members: its nav entry is dropped and
 * its routes bounce to the roadmap, where a "Coming soon" card lists what's
 * landing. Matched explicitly rather than by a `/work/*` prefix because Housing
 * lives under `/work/landlord` and `/work/housing` and is a separate, live
 * surface that must stay reachable.
 *
 * Active only in shipped builds. `import.meta.env.DEV` is `true` under
 * `pnpm dev`, so the whole area stays reachable for local development, and is
 * inlined to `false` by `vite build`, so every deployed artifact hides it — see
 * `isComingSoonPath`.
 */
// "/work/grants" left this list on 2026-10-05: it now redirects to the live Funding & Grants view, and this gate runs before any redirect.
const COMING_SOON_PATTERNS: string[] = [
  // Career column
  "/account/work",
  "/account/work-profile",
  "/work/jobs",
  "/work/jobs/*",
  "/work/companies",
  "/work/companies/*",
  "/work/mentorship",
  "/work/mentorship/*",
  "/work/employer-reviews",
  "/work/application-status",
  // Economy column + the freelance calculators reached from it
  "/work/barter",
  "/work/barter/*",
  "/work/solidarity",
  "/work/offer",
  "/economy",
  "/economy/*",
];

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

// Pulse Live (quizshow) stays out of COMING_SOON_PATTERNS: it is gated per
// viewer in `app/routes.tsx` (`useIsQuizshowVisible`, after the sign-in gate),
// so members holding the early-access grant reach hosting before launch.
// Playing (`/play`, `/play/:code`, the TV page `/play/tv` and the helper remote
// `/play/remote`) stays open to every signed-in member.
const QUIZSHOW_HOSTING_PATTERNS: string[] = [
  "/play/games",
  "/play/games/*",
  "/gatherings/:slug/quizshow/*",
];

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

// The Pulse Live staff console: the quiz templates list and one template, the
// win badge library, the events list and one event's badge setup.
// Also listed in MOD_ACCESSIBLE_ADMIN_PATTERNS below.
const QUIZSHOW_STAFF_PATTERNS: string[] = [
  routes.adminQuizshowTemplates,
  `${routes.adminQuizshowTemplates}/*`,
  routes.adminQuizshowBadges,
  routes.adminQuizshowEvents,
  `${routes.adminQuizshowEvents}/*`,
];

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

/**
 * Demo-only surfaces whose nav/footer entries must disappear in live mode.
 *
 * Culture (`/magazine/culture`) renders four empty tabs live: the club picks,
 * commission board, showcase and radio listings are curated editorial content
 * that only exists in the demo mocks, and there is no pipeline by which
 * anything ever appears there. Its routes resolve to an honest not-launched
 * page in live mode (see `cultureRoutes`), so the meganav must stop
 * advertising it as a destination too. CON-14.
 *
 * Cinema and Studio deliberately stay OUT of this list: both also resolve to a
 * not-launched page in live mode for members without a grant, but they keep
 * their nav entries as an honest "this is being built" signal, which is the
 * pattern Studio has shipped since its live-mode gate landed.
 *
 * Unlike COMING_SOON_PATTERNS this is keyed on demo mode rather than on
 * `import.meta.env.DEV`, so a deployed demo build keeps the full mock
 * experience. Every call site passes `demoMode` in.
 */
const DEMO_ONLY_NAV_PATTERNS: string[] = [
  routes.culture,
  `${routes.culture}/*`,
  // The legacy `/culture` alias, which redirects to `routes.culture`.
  "/culture",
];

/**
 * Culture paths the `${routes.culture}/*` pattern above would otherwise swallow,
 * and must not.
 *
 * The commission-interest form is live in both modes (PRD-46): it posts to
 * `POST /commissions/interest` and lands in the staffed
 * `/admin/commission-interests` queue, so a link to it is an honest link in live
 * mode and hiding it would put back the dead end this route exists to remove.
 * Nothing in the nav points here today, and this keeps that true by choice
 * rather than by luck.
 */
const DEMO_ONLY_NAV_EXCEPTIONS: string[] = [
  "/magazine/culture/commission-interest",
];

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

/**
 * Role-gated surfaces. Being logged in is not enough for these — the admin panel
 * requires an admin, the community/`/mod` moderation surfaces require a moderator
 * (or admin). Enforced client-side in live mode; the backend remains the source
 * of truth and must 403 each call regardless.
 */
const ADMIN_PATTERNS: string[] = [
  "/admin",
  "/admin/*",
  // The arriving and visa guides are admin-only for now while they are not
  // ready for members (also in GATED_PATTERNS for signed-out visitors).
  routes.arriving,
  routes.visas,
];
const MOD_PATTERNS: string[] = ["/mod/*"];

/**
 * Admin-prefixed surfaces whose backend controller authorizes Moderators as
 * well as Admins (e.g. `@Roles(Moderator, Admin)` on `moderation.controller.ts`
 * for the report queue). Checked before the blanket `/admin/*` admin-only match
 * in `requiredRole` so these specific routes downgrade to the same "mod" tier
 * as `/mod/*`, while the rest of the admin console stays admin-only.
 */
const MOD_ACCESSIBLE_ADMIN_PATTERNS: string[] = [
  // The Utilities hub and its tools. There is no backend controller: every
  // tool runs in the browser on files that never leave the device. Moderators
  // and admins only, and absent from CAPABILITY_ELEVATED_PATTERNS so no staff
  // grant opens it.
  routes.adminUtilities,
  `${routes.adminUtilities}/*`,
  routes.adminModeration,
  `${routes.adminModeration}/*`,
  // PRD-282. The triage console over every staff queue.
  // `AdminQueuesController` is `@Roles(Moderator, Admin)` plus a spread of
  // `@StaffRoles(...)` under `RolesOrStaffGuard`, and it filters the response
  // body per queue, so a moderator who opens it sees their own eleven queues
  // and learns nothing about the other twenty. Bouncing them here would leave
  // the deadline-bearing queues they work daily with no standing signal at all,
  // which is the defect this screen exists to close.
  //
  // No `/*` sibling: the console has no child routes.
  routes.adminQueues,
  // `admin-verification.controller.ts` is `@Roles(Moderator, Admin)` on the
  // whole controller (the level console, the review queue, bulk decisions and
  // per-member history alike), so moderators are meant to work this queue.
  routes.adminVerifications,
  `${routes.adminVerifications}/*`,
  // Same for the platform join-request queue: every route on
  // `join-requests.controller.ts` that a reviewer touches (list, bulk, sample,
  // PATCH :id) carries `@Roles(Moderator, Admin)`. The queue also renders as a
  // tab of the admin-only `/admin/members`; this dedicated path is how a
  // moderator gets to it.
  routes.adminJoinRequests,
  // The DSAR review queue (ID-04). Its controller authorizes
  // `@Roles(Moderator, Admin)`, and the queue runs on a statutory 30-day clock
  // per request — a surface with a legal deadline cannot depend on an admin
  // being the one who happens to be online.
  routes.adminDsar,
  `${routes.adminDsar}/*`,
  // The ban-evasion escalation queue (PRD-31). `BanEvasionController` is
  // `@Roles(Moderator, Admin)` at class level, and every row is a community
  // moderator waiting on an answer about an applicant they can only see one bit
  // about. `routes.adminLegalRequests` is deliberately absent from this list:
  // its controller is `@Roles(Admin)` alone, so it stays on the blanket
  // admin-only match below.
  routes.adminBanEvasion,
  `${routes.adminBanEvasion}/*`,
  // The status-incident console (ID-16), likewise `@Roles(Moderator, Admin)`.
  // Publishing "we know, we are on it" during an outage is the one job that is
  // useless if it waits: whoever notices first has to be able to post it.
  routes.adminStatusIncidents,
  `${routes.adminStatusIncidents}/*`,
  // The housing review queue (LOC-01). `AdminHousingListingsController` is
  // guarded by `HousingModerationGuard`, which passes Moderator or Admin OR a
  // member holding `housing_moderator`. The role half is expressed here; the
  // additive half is CAPABILITY_ELEVATED_PATTERNS below. Every member listing
  // sits invisible until somebody works this queue, so it cannot wait for an
  // admin to be the one online.
  routes.adminHousingListings,
  `${routes.adminHousingListings}/*`,
  // LOC-19. The group-listing review queue is the same `HousingModerationGuard`
  // union as the housing queue above (so it appears in
  // CAPABILITY_ELEVATED_PATTERNS too); the landlord console is a plain
  // `@Roles(Moderator, Admin)`. Both are queues a moderator works daily, and
  // both answer a submission a member is waiting on.
  routes.adminHousingGroupListings,
  `${routes.adminHousingGroupListings}/*`,
  routes.adminLandlords,
  `${routes.adminLandlords}/*`,
  // PRD-462. The housing-groups console (group join-request triage and the
  // post-publication hide) is `AdminHousingGroupsController`, guarded by the
  // same `HousingModerationGuard` union, so it sits here and in
  // CAPABILITY_ELEVATED_PATTERNS below. People asking to join a gated group
  // wait on this queue, so the moderators the backend admits must reach it.
  routes.adminHousingGroups,
  `${routes.adminHousingGroups}/*`,
  // SUS-05. The volunteer-hours report is `@Roles(Moderator, Admin)` on the
  // backend, so it belongs here rather than behind the blanket admin-only
  // match: a moderator already sees the whole rail, and the link would
  // otherwise bounce them off a page their own session is authorized for.
  // It carries no capability grant (see `adminNav.data.ts`), so it appears in
  // this list only, never in CAPABILITY_ELEVATED_PATTERNS.
  routes.adminVolunteerHours,
  // PRD-461. The forum review queue. `AdminForumController` is
  // `@Roles(Moderator, Admin)` with an empty `@StaffRoles()`, so no grant opens
  // it and it stays out of CAPABILITY_ELEVATED_PATTERNS. Held threads are
  // invisible to every member until a moderator decides, so the people doing
  // the reviewing have to reach the page. No `/*` sibling: it has no child
  // routes.
  routes.adminForumReview,
  // The platform log. `PlatformLogController` is `@Roles(Moderator, Admin)`
  // and drops member events for a moderator on the server, so a moderator
  // opening it sees the staff-action trail they already read at /mod/audit.
  // No `/*` sibling: the page has no child routes.
  routes.adminLog,
  // Studio discovery. `AdminStudioCurationController`,
  // `AdminStudioScenesController` and `AdminStudioSpotlightController` are
  // `@Roles(Moderator, Admin)`, so moderators keep the Studio home shelves,
  // scenes and spotlight picks through this list. The
  // `music_manager_producer` grant opens the same path through
  // CAPABILITY_ELEVATED_PATTERNS.
  routes.adminStudio,
  `${routes.adminStudio}/*`,
  // The Cinema console. The Maintainer guard is `@Roles(Moderator, Admin)` plus
  // `@StaffRoles('editorial')`, so moderators open it with admins and the
  // `editorial` grant opens it through CAPABILITY_ELEVATED_PATTERNS.
  routes.adminCinema,
  `${routes.adminCinema}/*`,
  // Cultural Production. `AdminCulturalProductionController` is
  // `@Roles(Moderator, Admin)`, so moderators keep the ideas, tasks and guides
  // through this list. The `cultural_producer` and `music_manager_producer`
  // grants open the same paths through CAPABILITY_ELEVATED_PATTERNS.
  routes.adminCulturalProduction,
  `${routes.adminCulturalProduction}/*`,
  // Pulse Live quiz templates. `AdminQuizshowTemplatesController` is
  // `@Roles(Moderator, Admin)` plus `@Feature('quizshow')`, so moderators keep
  // the templates with admins. No grant opens it, so it stays out of
  // CAPABILITY_ELEVATED_PATTERNS. Pulse Live access is checked after this
  // role gate, in `app/routes.tsx` (`isQuizshowStaffPath`).
  ...QUIZSHOW_STAFF_PATTERNS,
  // The early-access roster. `AdminEarlyAccessController` is
  // `@Roles(Moderator, Admin)`, so moderators can see who holds each
  // unlaunched feature and revoke a grant; granting happens in the admin-only
  // member drawer. No grant opens it, so it stays out of
  // CAPABILITY_ELEVATED_PATTERNS. No `/*` sibling: the page has no child
  // routes.
  routes.adminEarlyAccess,
];

/**
 * Capability-gated surfaces: closed to the ordinary member tier regardless of
 * `role`, and opened by holding the matching additive staff-role grant (or by
 * being an admin, a superset — see the `role !== "admin"` short-circuit in
 * `useAuthGateRedirect`). Magazine editorial tools moved here from
 * MOD_PATTERNS: a moderator no longer gets them for free, only members holding
 * `magazine_editor` (plus admins).
 */
const CAPABILITY_PATTERNS: { patterns: string[]; capability: StaffRoleId }[] = [
  {
    patterns: ["/magazine/editor", "/magazine/editor/*"],
    capability: "magazine_editor",
  },
  {
    // The writer workspace. It also hosts the member submission tracker as its
    // Submissions tab (`/magazine/pitches` redirects there), behind this same
    // grant. The backend is unchanged: the workspace's pitches tab reads
    // `GET /magazine/writer/pitches` behind `@StaffRoles('magazine_writer')`,
    // while the Submissions tab reads `GET /magazine/submissions/mine`, which
    // is still guarded by `ActiveMemberGuard` alone.
    patterns: ["/magazine/writer", "/magazine/writer/*"],
    capability: "magazine_writer",
  },
];

/**
 * Surfaces an additive staff-role grant OPENS.
 *
 * The mirror image of CAPABILITY_PATTERNS. There, a grant NARROWS a surface: the
 * path is closed to the ordinary member tier and the capability is the only way
 * in besides being an admin. Here a grant WIDENS one: the path already carries a
 * role requirement, and holding the capability satisfies it on its own.
 *
 * This exists because `requiredRole` and `requiredCapability` are checked in
 * series, so the role test rejects a plain member before their grant is ever
 * consulted. Without this list a member holding `housing_moderator` and nothing
 * else would be bounced from a queue their own backend guard admits them to.
 *
 * Keep each entry pinned to a backend guard that genuinely accepts the union.
 */
const CAPABILITY_ELEVATED_PATTERNS: {
  patterns: string[];
  /**
   * ANY ONE of these grants opens the path on its own. A list rather than a
   * single grant because `elevatingCapabilities` returns the FIRST matching
   * entry and stops, so a path reachable by several grants cannot be expressed
   * as sibling entries: only the earliest would ever be consulted, and every
   * other holder would be bounced from a screen their own backend guard admits
   * them to. Every entry that predates PRD-282 carries exactly one id, which is
   * byte-for-byte the behaviour it had as a scalar field.
   */
  capabilities: StaffRoleId[];
}[] = [
  {
    // `HousingModerationGuard`: Moderator or Admin, OR `housing_moderator`.
    // All three housing consoles are guarded by it (the housing-groups one
    // since PRD-462), so all three elevate the same way.
    patterns: [
      routes.adminHousingListings,
      `${routes.adminHousingListings}/*`,
      routes.adminHousingGroupListings,
      `${routes.adminHousingGroupListings}/*`,
      routes.adminHousingGroups,
      `${routes.adminHousingGroups}/*`,
    ],
    capabilities: ["housing_moderator"],
  },
  // OPS-03. Each entry below matches one `@StaffRoles(...)` on the backend,
  // where `RolesOrStaffGuard` passes the account tier OR the grant. Keep this
  // list and `adminNav.data.ts`'s `capabilities` in step: the rail decides what
  // a holder is offered, this decides what they can open.
  {
    // `AdminListingsController`, `AdminSafeSpaceNominationsController` and
    // `AdminSafeSpaceBadgesController`. The flag queue is NOT included (it is
    // the only place a flagger's identity and free text are served), so the
    // safe-spaces page hides that tab for a holder without the mod tier.
    //
    // `routes.adminListings` is matched EXACTLY, with no `/*` beside it, and
    // re-adding that wildcard would silently re-open a page a grant holder
    // cannot use. `/admin/listings/new` is the admin create page, and
    // `POST /admin/listings` carries an empty `@StaffRoles()` alongside
    // `@Roles(Admin)`, so a `directory_moderator` is 403ed at submit. Matched
    // here, they would walk the whole six-step wizard and be refused at the
    // end. The exact pattern still covers the queue's own query strings
    // (`?tab=claims`), because `matchPath` tests the pathname alone. The
    // create page's rail entry carries `isAdminOnly: true` and no
    // `capabilities`, which is the other half of the same decision.
    patterns: [
      routes.adminListings,
      routes.adminSafeSpaces,
      `${routes.adminSafeSpaces}/*`,
    ],
    capabilities: ["directory_moderator"],
  },
  {
    // The resource library: guides, service listings, member suggestions and
    // the feedback ratings. Publishing or deleting a guide stays admin-only,
    // enforced per method on the backend.
    patterns: [
      routes.adminResourceGuides,
      `${routes.adminResourceGuides}/*`,
      routes.adminResourceListings,
      `${routes.adminResourceListings}/*`,
      routes.adminResourceSuggestions,
      `${routes.adminResourceSuggestions}/*`,
      routes.adminGuideFeedback,
      `${routes.adminGuideFeedback}/*`,
    ],
    capabilities: ["resource_curator"],
  },
  {
    // Story submissions, writer applications and commission interest.
    patterns: [
      routes.adminMagazineSubmissions,
      `${routes.adminMagazineSubmissions}/*`,
      routes.adminWriterApplications,
      `${routes.adminWriterApplications}/*`,
      routes.adminCommissionInterests,
      `${routes.adminCommissionInterests}/*`,
    ],
    capabilities: ["editorial"],
  },
  {
    // The public-face content surfaces (press kit, marketing messages, landing
    // slots, marketing films, logo concepts), shared by `editorial` and
    // `cultural_producer`. A
    // separate entry from the editorial queues above because
    // `elevatingCapabilities` stops at the first match: folded into that entry,
    // a cultural producer would either be bounced from these or let into the
    // submission queues too.
    patterns: [
      routes.adminPressKit,
      `${routes.adminPressKit}/*`,
      routes.adminMarketingMessages,
      `${routes.adminMarketingMessages}/*`,
      routes.adminMarketingVideos,
      `${routes.adminMarketingVideos}/*`,
      routes.adminLogoConcepts,
      `${routes.adminLogoConcepts}/*`,
      routes.adminLanding,
      `${routes.adminLanding}/*`,
    ],
    capabilities: ["editorial", "cultural_producer"],
  },
  {
    // Community care work. The last-resort overrides (freeze, archive,
    // reassign owner, remove a member) stay admin-only per method.
    patterns: [
      routes.adminCommunities,
      `${routes.adminCommunities}/*`,
      routes.adminCommunityTagRequests,
      `${routes.adminCommunityTagRequests}/*`,
      routes.adminCommunitySpaceRequests,
      `${routes.adminCommunitySpaceRequests}/*`,
      routes.adminTopics,
      `${routes.adminTopics}/*`,
      routes.adminReadingGroupProposals,
      `${routes.adminReadingGroupProposals}/*`,
    ],
    capabilities: ["communities"],
  },
  {
    patterns: [
      routes.adminPartnerApplications,
      `${routes.adminPartnerApplications}/*`,
      routes.adminOrgTiers,
      `${routes.adminOrgTiers}/*`,
      routes.adminChangemakers,
      `${routes.adminChangemakers}/*`,
      routes.adminAmbassadors,
      `${routes.adminAmbassadors}/*`,
      routes.adminChangemakerNominations,
      `${routes.adminChangemakerNominations}/*`,
    ],
    capabilities: ["partnerships"],
  },
  {
    // Product insight: the roadmap board (`AdminRoadmapController`) and the
    // feature usage panel (`AdminFeatureUsageController`). `/admin/reports` is
    // deliberately absent: it carries governance finance history, which the
    // backend's staff-roles registry says no grant ever opens.
    patterns: [
      routes.adminRoadmap,
      `${routes.adminRoadmap}/*`,
      routes.adminFeatureUsage,
      `${routes.adminFeatureUsage}/*`,
    ],
    capabilities: ["product_manager"],
  },
  {
    // PRD-282, the triage console over every staff queue. `AdminQueuesController`
    // spreads `@StaffRoles(...)` from every grant that owns at least one queue
    // and then filters the RESPONSE BODY per queue, so any one of these
    // reaches the screen and sees only the queues it can work. This is the entry
    // that needed a list rather than a single grant: as sibling entries only
    // the first would ever be consulted, and every other holder would be
    // bounced from the one screen that tells them their queue is late.
    //
    // `product_manager` owns the roadmap-ideas queue. `magazine_editor`,
    // `magazine_writer` and `cultural_producer` are deliberately absent. None
    // of them owns a queue in `ADMIN_QUEUE_REGISTRY`, so none of them reaches
    // the endpoint.
    patterns: [routes.adminQueues],
    capabilities: [
      "housing_moderator",
      "directory_moderator",
      "resource_curator",
      "editorial",
      "communities",
      "partnerships",
      "product_manager",
    ],
  },
  {
    // `AdminMusicEventsController` (`RolesOrStaffGuard`, `@Roles(Admin)`): the
    // account tier Admin OR the `music_manager_producer` grant. It stays out of
    // `MOD_ACCESSIBLE_ADMIN_PATTERNS` because the backend tier is Admin alone.
    patterns: [routes.adminMusicEvents, `${routes.adminMusicEvents}/*`],
    capabilities: ["music_manager_producer"],
  },
  {
    // `AdminLeadsController` (`RolesOrStaffGuard`, `@Roles(Admin)`,
    // `@StaffRoles('music_manager_producer')`): the account tier Admin OR the
    // `music_manager_producer` grant. It stays out of
    // `MOD_ACCESSIBLE_ADMIN_PATTERNS` because the backend tier is Admin alone,
    // so a moderator gets a 403 from every leads endpoint.
    patterns: [routes.adminLeads, `${routes.adminLeads}/*`],
    capabilities: ["music_manager_producer"],
  },
  {
    // `AdminCulturalProductionController` (`RolesOrStaffGuard`,
    // `@Roles(Moderator, Admin)`, `@StaffRoles('cultural_producer',
    // 'music_manager_producer')`). Either grant opens the page and its guide
    // pages on its own; moderators come in through
    // MOD_ACCESSIBLE_ADMIN_PATTERNS.
    patterns: [
      routes.adminCulturalProduction,
      `${routes.adminCulturalProduction}/*`,
    ],
    capabilities: ["cultural_producer", "music_manager_producer"],
  },
  {
    // Studio discovery. `AdminStudioCurationController`,
    // `AdminStudioScenesController` and `AdminStudioSpotlightController` are
    // guarded by `RolesOrStaffGuard`: `@Roles(Moderator, Admin)` plus
    // `@StaffRoles('music_manager_producer')`. The landing, founding and
    // access-request controllers stay tier-only, so `StudioAdminPage` hides
    // those tabs for a grant-only viewer.
    patterns: [routes.adminStudio, `${routes.adminStudio}/*`],
    capabilities: ["music_manager_producer"],
  },
  {
    // The Cinema console. `@Roles(Moderator, Admin)` plus
    // `@StaffRoles('editorial')`: the account tier OR the `editorial` grant.
    // Waiting and the drawer line are Moderator routes, so `CinemaAdminPage`
    // hides Waiting for an editorial-only viewer; Delete is Admin only and the
    // editor hides it.
    patterns: [routes.adminCinema, `${routes.adminCinema}/*`],
    capabilities: ["editorial"],
  },
  {
    // VJ. `AdminVjController`, the `/vj` socket and the VJ uploads are guarded
    // by `RolesOrStaffGuard` with `@Roles(Admin)` and
    // `@StaffRoles('vj_operator')`: the account tier Admin OR the `vj_operator`
    // grant. The `/*` sibling carries the chromeless projector screen
    // (`routes.adminVjScreen`) and phone remote (`routes.adminVjRemote`), so a
    // grant-only holder opens all three. It stays out of
    // `MOD_ACCESSIBLE_ADMIN_PATTERNS` because the backend tier is Admin alone,
    // so a moderator without the grant gets a 403 from every VJ endpoint.
    patterns: [routes.adminVj, `${routes.adminVj}/*`],
    capabilities: ["vj_operator"],
  },
];

/**
 * The staff roles that each, on their own, satisfy `pathname`'s role
 * requirement. Empty when no grant elevates into it.
 */
export function elevatingCapabilities(pathname: string): StaffRoleId[] {
  for (const entry of CAPABILITY_ELEVATED_PATTERNS) {
    if (matchesAny(pathname, entry.patterns)) return entry.capabilities;
  }
  return [];
}

/**
 * Guest-only surfaces: the sign-in / sign-up entry pages that only make sense to
 * a logged-out visitor. A signed-in member has nothing to do here, so the gate
 * bounces them to their feed (or the `?next=` they were headed for). This is the
 * mirror image of GATED_PATTERNS. Post-signup pages (onboarding,
 * member-sends-an-invite) are intentionally NOT here — being logged in is the
 * whole point of those.
 */
const GUEST_ONLY_PATTERNS: string[] = [
  routes.signIn,
  routes.requestInvite,
  "/studio/sign-in",
];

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
  if (matchesAny(pathname, MOD_ACCESSIBLE_ADMIN_PATTERNS)) return "mod";
  if (matchesAny(pathname, ADMIN_PATTERNS)) return "admin";
  if (matchesAny(pathname, MOD_PATTERNS)) return "mod";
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
 * the current visitor: everything is visible to logged-in members, while
 * logged-out visitors don't see links into the gated member surface.
 */
export function useIsLinkVisible(): (href: string) => boolean {
  const { loggedIn } = useAuth();
  const { demoMode } = useDemoMode();
  return (href: string) =>
    !isComingSoonLink(href) &&
    (demoMode || !isDemoOnlyNavLink(href)) &&
    (loggedIn || !isGatedLink(href));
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
