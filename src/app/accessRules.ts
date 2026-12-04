import type { StaffRoleId } from "../features/admin/staffRoles.registry";
import { routes } from "./routeMap.ts";

/**
 * Route access rules: one ordered list that says, for every path pattern the
 * platform treats specially, who may open it and how it is advertised.
 *
 * QueerPulse is invite-only, so the member surface (feed, messages,
 * communities, events, economy, studio, cinema, the account area, admin and
 * mod, and more) is closed to signed-out visitors. Marketing, the magazine,
 * the Cinema teaser, resources, safety and crisis pages, policies and the
 * auth flow stay public so the platform can still attract members and
 * support people in crisis who are not signed in.
 *
 * This is a denylist: a path no rule matches is public by default, which
 * keeps legal and marketing pages from ever being locked by accident. To gate
 * a new page, add a rule with `signedOut: "members"` for its path (or a
 * `/prefix/*` pattern).
 *
 * "Public" is not the same as "launched": the Cinema teaser at `/cinema`,
 * culture and studio are all ungated here yet resolve to an honest
 * not-launched page in live mode, decided in each feature's `routes.tsx` (see
 * the `demoOnlyNav` rules below for the matching nav rule).
 *
 * Readers: the app gate (`authGate.ts`) projects these rules into its tables
 * through `ACCESS_TABLES`, and the build scripts (`scripts/publicPaths.mjs`,
 * `scripts/check-robots.mjs`, `scripts/generate-sitemap.mjs`,
 * `scripts/prerender.mjs`) read the same tables, so the sitemap, the
 * prerender set and the gate can never drift apart. `public/robots.txt` is
 * held to the gated patterns by `check-robots`.
 *
 * Plain data, loadable by Node directly: the only runtime import is
 * `routeMap.ts`, and nothing here throws while the module evaluates.
 */

/**
 * "members": closed to signed-out visitors. "public": a public exception that
 * falls inside a members prefix.
 */
export type SignedOutAccess = "members" | "public";

/** The account tier a path demands beyond being signed in. */
export type RoleTier = "admin" | "mod";

/** How far a surface has launched, when that changes who sees it. */
export type LaunchState =
  /** The unfinished Work & Economy surface, hidden in shipped builds. */
  | "comingSoon"
  /** Demo-only surfaces whose nav and footer entries disappear in live mode. */
  | "demoOnlyNav"
  /** A path inside a `demoOnlyNav` pattern that is live in both modes. */
  | "liveInDemoOnlyNav"
  /** Pulse Live (quizshow) hosting paths, behind `useIsQuizshowVisible`. */
  | "quizshowHosting"
  /** The Pulse Live staff console, behind `useIsQuizshowVisible`. */
  | "quizshowStaff";

/**
 * How a public page is advertised: listed in the sitemap, listed and
 * prerendered in full, or listed and baked as a head-only share card.
 */
export type Indexing = "sitemap" | "sitemapPrerendered" | "sitemapShareCard";

export interface AccessRule {
  /** matchPath patterns: exact `/x`, `/x/:param`, or a trailing splat `/x/*`. */
  patterns: readonly string[];
  /**
   * "members": closed to signed-out visitors. "public": a public exception
   * inside a members prefix (the studio shopfront, the Cinema teaser).
   */
  signedOut?: SignedOutAccess;
  /**
   * The sign-in and sign-up entry pages that only make sense to a signed-out
   * visitor. A signed-in member has nothing to do there, so the gate bounces
   * them to their feed (or the `?next=` they were headed for). Post-signup
   * pages (onboarding, member-sends-an-invite) are intentionally absent:
   * being signed in is the whole point of those.
   */
  isGuestOnly?: boolean;
  /**
   * Being signed in is not enough: the admin panel requires an admin, the
   * community and `/mod` moderation surfaces require a moderator (or admin).
   * Enforced client-side in live mode; the backend remains the source of
   * truth and must 403 each call regardless.
   *
   * "mod" on an `/admin` path marks a surface whose backend controller
   * authorizes Moderators as well as Admins (for example
   * `@Roles(Moderator, Admin)` on `moderation.controller.ts` for the report
   * queue). `requiredRole` checks every "mod" pattern before the blanket
   * `/admin/*` admin-only match, so these routes downgrade to the same "mod"
   * tier as `/mod/*` while the rest of the admin console stays admin-only.
   */
  role?: RoleTier;
  /**
   * A grant NARROWS the surface: closed to the ordinary member tier whatever
   * the `role`, and opened by holding this additive staff-role grant (or by
   * being an admin, a superset: see the `role !== "admin"` short-circuit in
   * `useAuthGateRedirect`).
   */
  grantRequired?: StaffRoleId;
  /**
   * Grants that each WIDEN the surface: the path already carries a role
   * requirement, and holding any one of these grants satisfies it on its
   * own. The mirror image of `grantRequired`.
   *
   * This exists because `requiredRole` and `requiredCapability` are checked
   * in series, so the role test rejects a plain member before their grant is
   * ever consulted. Without it a member holding `housing_moderator` and
   * nothing else would be bounced from a queue their own backend guard admits
   * them to.
   *
   * A list because `elevatingCapabilities` returns the FIRST matching entry
   * and stops, so a path reachable by several grants cannot be expressed as
   * sibling rules: only the earliest would ever be consulted, and every other
   * holder would be bounced from a screen their own backend guard admits them
   * to. Keep every path inside at most one rule that carries this field.
   *
   * Keep each rule pinned to a backend guard that genuinely accepts the union.
   */
  grantsThatOpen?: readonly StaffRoleId[];
  launch?: LaunchState;
  indexing?: Indexing;
}

export interface AccessTables {
  gated: readonly string[];
  publicExceptions: readonly string[];
  guestOnly: readonly string[];
  admin: readonly string[];
  /** Every role "mod" pattern; `requiredRole` checks it before `admin`. */
  moderator: readonly string[];
  requiredGrants: readonly {
    patterns: readonly string[];
    capability: StaffRoleId;
  }[];
  elevatingGrants: readonly {
    patterns: readonly string[];
    capabilities: readonly StaffRoleId[];
  }[];
  comingSoon: readonly string[];
  demoOnlyNav: readonly string[];
  demoOnlyNavExceptions: readonly string[];
  quizshowHosting: readonly string[];
  quizshowStaff: readonly string[];
  sitemapPaths: readonly string[];
  prerenderPaths: readonly string[];
  shareCardPaths: readonly string[];
}

// --- Public indexed pages ---------------------------------------------------
//
// The quiet public surface listed in the sitemap. The sitemap lists these in
// rule order, so this section comes first and the Studio landing (in the
// studio section below) closes the list.
//
// A curated SUBSET is prerendered to static HTML ("sitemapPrerendered"); the
// rest are served as normal SPA routes. The sitemap and the prerendered set
// deliberately DIVERGE: the sitemap costs no build data, so it keeps
// advertising every public page to search engines (Googlebot renders JS and
// finds them), while prerendering is kept minimal to save build time and
// data.
//
// Scope decision (see
// docs/superpowers/specs/2026-07-20-seo-and-ai-discoverability-design.md):
// QueerPulse deliberately does NOT index the magazine, cinema, activism,
// archive or sustainer surfaces; they rely on word-of-mouth and direct
// sharing. The Studio landing (/studio) is the one indexed exception since
// 2026-10-28; every /studio/* sub-route stays gated and disallowed. The
// resources surface is likewise excluded from prerender and sitemap: it is
// served as normal SPA routes. The safety pages are the front door.
//
// Two hard rules for anything indexed:
//   1. It must not be gated (assertNoGatedPaths enforces this).
//   2. Its content must be verifiably safe to serialise at BUILD time. The
//      prerender runs against the production bundle. Demo mode is an
//      explicit VITE_DEMO=1 opt-in and is NEVER inferred from a missing
//      VITE_API_URL (see src/shared/api/config.ts), so with a real
//      VITE_API_URL an API-backed page will FETCH during the pass, and bakes
//      whatever it gets (including an empty-state fallback if the build
//      machine cannot reach the API). With VITE_DEMO=1 it bakes fixture data
//      as though it were real. Both are ways to ship a misleading page to
//      crawlers. Known API-backed indexed paths: /safety, /safety/legal. They
//      are kept because their content is genuinely worth indexing, but the
//      build machine MUST be able to reach the API. Audit any new path
//      against this before adding it.
//
// Dynamic `:slug` routes are never indexed here: there is no canonical
// content source to enumerate, and profiles are gated regardless.
const PUBLIC_INDEXED_RULES: readonly AccessRule[] = [
  {
    // The homepage, the one prerendered page: it is the most valuable page to
    // serve as static HTML to a JS-less crawler (OAI-SearchBot,
    // Claude-SearchBot, PerplexityBot). Prerendering runs a headless Chromium
    // against the production bundle and bakes the settled DOM for each path,
    // a real build-time and data cost that grows with every path, so the set
    // stays this small. Dynamic persona pages (/p/:handle) are intentionally
    // NOT prerendered: their count is unbounded.
    patterns: ["/"],
    indexing: "sitemapPrerendered",
  },
  {
    // About and governance.
    patterns: [
      "/about",
      "/about/governance",
      "/about/contact",
      "/about/press-kit",
      "/about/for-organisations",
      "/about/help",
    ],
    indexing: "sitemap",
  },
  {
    // Policies.
    patterns: [
      "/policies/privacy",
      "/policies/terms",
      "/policies/cookies",
      "/policies/guidelines",
    ],
    indexing: "sitemap",
  },
  {
    // The responsible-disclosure policy. Public by design: a security
    // researcher reporting a vulnerability has no account. ID-15.
    patterns: ["/policies/security"],
    indexing: "sitemap",
  },
  {
    // The accessibility statement. Public by design and deliberately
    // indexable: a legally required document is no use if only signed-in
    // members find it. LG-01.
    patterns: ["/policies/accessibility"],
    indexing: "sitemap",
  },
  {
    // Safety and crisis, and the coming-out guide: the indexed front door
    // (PRD-331). /safety and /safety/legal render through ManagedGuide
    // (useManagedGuide), so they are API-backed: the build machine must be
    // able to reach the API for their content to be current.
    // /safety/hate-crime, /safety/report and /coming-out are static pages with
    // no such dependency. Block & mute (/safety/block-mute) stays unindexed: it
    // is a gated account-settings surface hosted under the public /safety
    // prefix.
    //
    // The coming-out guide is a public support page: it renders in the
    // marketing PageShell and, like the resources and safety and crisis pages,
    // must reach a questioning visitor who is not signed in, so no rule gates
    // it.
    patterns: [
      "/safety",
      "/safety/hate-crime",
      "/safety/legal",
      "/safety/report",
      "/coming-out",
    ],
    indexing: "sitemap",
  },
];

// --- Account ----------------------------------------------------------------
const ACCOUNT_RULES: readonly AccessRule[] = [
  {
    // Account hub and all settings sub-flows.
    patterns: ["/account", "/account/*"],
    signedOut: "members",
  },
];

// --- Work and economy -------------------------------------------------------
//
// The "Work & Economy" surface (Career and Economy columns of the Work
// meganav, plus the freelance calculators that hang off `/economy`) is still
// being finished, so for now it is hidden from members: its nav entry is
// dropped and its routes bounce to the roadmap, where a "Coming soon" card
// lists what is landing. The `comingSoon` rules name each path explicitly
// because Housing lives under `/work/landlord` and `/work/housing` and is a
// separate, live surface that must stay reachable, so a `/work/*` prefix
// would swallow it.
//
// `isComingSoonPath` in authGate applies these only in shipped builds:
// Vite's DEV flag is `true` under `pnpm dev`, so the whole area stays
// reachable for local development, and is inlined to `false` by `vite build`,
// so every deployed artifact hides it.
//
// "/work/grants" left the coming-soon list on 2026-10-05: it now redirects to
// the live Funding & Grants view, and this gate runs before any redirect.
const WORK_AND_ECONOMY_RULES: readonly AccessRule[] = [
  {
    // Work and economy (jobs, housing, mentorship, freelance tools and more).
    patterns: ["/work", "/work/*"],
    signedOut: "members",
  },
  {
    // Career column.
    patterns: [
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
    ],
    launch: "comingSoon",
  },
  {
    // Economy column and the freelance calculators reached from it.
    patterns: [
      "/work/barter",
      "/work/barter/*",
      "/work/solidarity",
      "/work/offer",
    ],
    launch: "comingSoon",
  },
  {
    patterns: ["/economy", "/economy/*"],
    signedOut: "members",
    launch: "comingSoon",
  },
];

// --- Studio -----------------------------------------------------------------
const STUDIO_RULES: readonly AccessRule[] = [
  {
    // Music studio (creator platform).
    patterns: ["/studio", "/studio/*"],
    signedOut: "members",
  },
  {
    // The studio ships its own sign-in screen, which must stay reachable
    // without a session, and which only makes sense to a signed-out visitor.
    patterns: ["/studio/sign-in"],
    signedOut: "public",
    isGuestOnly: true,
  },
  {
    // The studio's own error screens, reachable without a session.
    patterns: ["/studio/404", "/studio/500", "/studio/off-air"],
    signedOut: "public",
  },
  {
    // The studio's public shopfront: the signed-out landing renders at
    // /studio itself. Indexed since 2026-10-28 and baked HEAD-ONLY as a share
    // card: /studio is also Studio home for a member with a Studio grant, so a
    // baked visitor body would flash on every member's cold load, and a
    // VITE_DEMO build would bake Studio home itself. scripts/prerender.mjs
    // copies only the page-specific head tags (title, description, canonical,
    // robots, og:*, twitter:*) into the untouched shell and leaves #root
    // EMPTY, so the page boots exactly as it would from spa.html and no
    // rendered body ever reaches a crawler. The last indexed rule, so it
    // closes the sitemap.
    patterns: ["/studio"],
    signedOut: "public",
    indexing: "sitemapShareCard",
  },
  {
    // The outward-facing studio info pages stay readable without a session so
    // prospective members can reach them. The press kit is for granted
    // members only (Studio v3); its printed one-sheet is what reaches press.
    patterns: [
      "/studio/about",
      "/studio/accessibility",
      "/studio/terms",
      "/studio/help",
      "/studio/end-card",
    ],
    signedOut: "public",
  },
];

// --- Admin console and moderation -------------------------------------------
const ADMIN_CONSOLE_RULES: readonly AccessRule[] = [
  {
    // Admin panel: admins only, apart from the "mod" paths below.
    patterns: ["/admin", "/admin/*"],
    signedOut: "members",
    role: "admin",
  },
  {
    // Moderation panels.
    patterns: ["/mod/*"],
    signedOut: "members",
    role: "mod",
  },
  {
    // The Utilities hub and its tools. There is no backend controller: every
    // tool runs in the browser on files that never leave the device.
    // Moderators and admins only, and no `grantsThatOpen` so no staff grant
    // opens it.
    patterns: [routes.adminUtilities, `${routes.adminUtilities}/*`],
    role: "mod",
  },
  {
    patterns: [routes.adminModeration, `${routes.adminModeration}/*`],
    role: "mod",
  },
  {
    // PRD-282. The triage console over every staff queue.
    // `AdminQueuesController` is `@Roles(Moderator, Admin)` plus a spread of
    // `@StaffRoles(...)` under `RolesOrStaffGuard`, and it filters the
    // response body per queue, so a moderator who opens it sees their own
    // eleven queues and learns nothing about the other twenty. Bouncing them
    // here would leave the deadline-bearing queues they work daily with no
    // standing signal at all, which is the defect this screen exists to close.
    //
    // The grants: any one of them reaches the screen and sees only the queues
    // it can work, since the controller spreads `@StaffRoles(...)` from every
    // grant that owns at least one queue and then filters the RESPONSE BODY.
    // This is the rule that needed a list of grants: as sibling entries only
    // the first would ever be consulted, and every other holder would be
    // bounced from the one screen that tells them their queue is late.
    // `product_manager` owns the roadmap-ideas queue. `magazine_editor`,
    // `magazine_writer` and `cultural_producer` are deliberately absent. None
    // of them owns a queue in `ADMIN_QUEUE_REGISTRY`, so none of them reaches
    // the endpoint.
    //
    // No `/*` sibling: the console has no child routes.
    patterns: [routes.adminQueues],
    role: "mod",
    grantsThatOpen: [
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
    // `admin-verification.controller.ts` is `@Roles(Moderator, Admin)` on the
    // whole controller (the level console, the review queue, bulk decisions
    // and per-member history alike), so moderators are meant to work this
    // queue.
    patterns: [routes.adminVerifications, `${routes.adminVerifications}/*`],
    role: "mod",
  },
  {
    // Same for the platform join-request queue: every route on
    // `join-requests.controller.ts` that a reviewer touches (list, bulk,
    // sample, PATCH :id) carries `@Roles(Moderator, Admin)`. The queue also
    // renders as a tab of the admin-only `/admin/members`; this dedicated path
    // is how a moderator gets to it.
    patterns: [routes.adminJoinRequests],
    role: "mod",
  },
  {
    // The DSAR review queue (ID-04). Its controller authorizes
    // `@Roles(Moderator, Admin)`, and the queue runs on a statutory 30-day
    // clock per request: a surface with a legal deadline cannot depend on an
    // admin being the one who happens to be online.
    patterns: [routes.adminDsar, `${routes.adminDsar}/*`],
    role: "mod",
  },
  {
    // The ban-evasion escalation queue (PRD-31). `BanEvasionController` is
    // `@Roles(Moderator, Admin)` at class level, and every row is a community
    // moderator waiting on an answer about an applicant they can only see one
    // bit about. `routes.adminLegalRequests` is deliberately absent from the
    // "mod" rules: its controller is `@Roles(Admin)` alone, so it stays on
    // the blanket admin-only match.
    patterns: [routes.adminBanEvasion, `${routes.adminBanEvasion}/*`],
    role: "mod",
  },
  {
    // The status-incident console (ID-16), likewise
    // `@Roles(Moderator, Admin)`. Publishing "we know, we are on it" during an
    // outage is the one job that is useless if it waits: whoever notices
    // first has to be able to post it.
    patterns: [routes.adminStatusIncidents, `${routes.adminStatusIncidents}/*`],
    role: "mod",
  },
  {
    // The housing consoles, all guarded by `HousingModerationGuard`, which
    // passes Moderator or Admin OR a member holding `housing_moderator`. The
    // role half is `role: "mod"`; the additive half is `grantsThatOpen`.
    //
    // The housing review queue (LOC-01): every member listing sits invisible
    // until somebody works this queue, so it cannot wait for an admin to be
    // the one online. LOC-19: the group-listing review queue is the same
    // union, a queue a moderator works daily that answers a submission a
    // member is waiting on. PRD-462: the housing-groups console (group
    // join-request triage and the post-publication hide) is
    // `AdminHousingGroupsController`, guarded by the same union; people asking
    // to join a gated group wait on this queue, so the moderators the backend
    // admits must reach it.
    patterns: [
      routes.adminHousingListings,
      `${routes.adminHousingListings}/*`,
      routes.adminHousingGroupListings,
      `${routes.adminHousingGroupListings}/*`,
      routes.adminHousingGroups,
      `${routes.adminHousingGroups}/*`,
    ],
    role: "mod",
    grantsThatOpen: ["housing_moderator"],
  },
  {
    // LOC-19. The landlord console is a plain `@Roles(Moderator, Admin)`: a
    // queue a moderator works daily that answers a submission a member is
    // waiting on.
    patterns: [routes.adminLandlords, `${routes.adminLandlords}/*`],
    role: "mod",
  },
  {
    // SUS-05. The volunteer-hours report is `@Roles(Moderator, Admin)` on the
    // backend, so it belongs with the "mod" rules: a moderator already sees
    // the whole rail, and behind the blanket admin-only match the link would
    // bounce them off a page their own session is authorized for. It carries
    // no capability grant (see `adminNav.data.ts`), so it has no
    // `grantsThatOpen`.
    patterns: [routes.adminVolunteerHours],
    role: "mod",
  },
  {
    // PRD-461. The forum review queue. `AdminForumController` is
    // `@Roles(Moderator, Admin)` with an empty `@StaffRoles()`, so no grant
    // opens it. Held threads are invisible to every member until a moderator
    // decides, so the people doing the reviewing have to reach the page. No
    // `/*` sibling: it has no child routes.
    patterns: [routes.adminForumReview],
    role: "mod",
  },
  {
    // The platform log. `PlatformLogController` is `@Roles(Moderator, Admin)`
    // and drops member events for a moderator on the server, so a moderator
    // opening it sees the staff-action trail they already read at /mod/audit.
    // No `/*` sibling: the page has no child routes.
    patterns: [routes.adminLog],
    role: "mod",
  },
  {
    // Studio discovery. `AdminStudioCurationController`,
    // `AdminStudioScenesController` and `AdminStudioSpotlightController` are
    // guarded by `RolesOrStaffGuard`: `@Roles(Moderator, Admin)` plus
    // `@StaffRoles('music_manager_producer')`. Moderators keep the Studio home
    // shelves, scenes and spotlight picks, and the grant opens the same path.
    // The landing, founding and access-request controllers stay tier-only, so
    // `StudioAdminPage` hides those tabs for a grant-only viewer.
    patterns: [routes.adminStudio, `${routes.adminStudio}/*`],
    role: "mod",
    grantsThatOpen: ["music_manager_producer"],
  },
  {
    // The Cinema console. The Maintainer guard is `@Roles(Moderator, Admin)`
    // plus `@StaffRoles('editorial')`: the account tier OR the `editorial`
    // grant, so moderators open it with admins and the grant opens it too.
    // Waiting and the drawer line are Moderator routes, so `CinemaAdminPage`
    // hides Waiting for an editorial-only viewer; Delete is Admin only and the
    // editor hides it.
    patterns: [routes.adminCinema, `${routes.adminCinema}/*`],
    role: "mod",
    grantsThatOpen: ["editorial"],
  },
  {
    // Cultural Production. `AdminCulturalProductionController`
    // (`RolesOrStaffGuard`, `@Roles(Moderator, Admin)`,
    // `@StaffRoles('cultural_producer', 'music_manager_producer')`).
    // Moderators keep the ideas, tasks and guides, and either grant opens the
    // page and its guide pages on its own.
    patterns: [
      routes.adminCulturalProduction,
      `${routes.adminCulturalProduction}/*`,
    ],
    role: "mod",
    grantsThatOpen: ["cultural_producer", "music_manager_producer"],
  },
  {
    // The Pulse Live staff console: the quiz templates list and one template,
    // the win badge library, the events list and one event's badge setup.
    // `AdminQuizshowTemplatesController` is `@Roles(Moderator, Admin)` plus
    // `@Feature('quizshow')`, so moderators keep the templates with admins. No
    // grant opens it. Pulse Live access is checked after this role gate, in
    // `app/routes.tsx` (`isQuizshowStaffPath`): `AppRoutes` sends staff for
    // whom `useIsQuizshowVisible` is false to their landing page (admins to
    // the admin home, moderators to the queues console), as the backend
    // `@Feature('quizshow')` guard would refuse every read.
    patterns: [
      routes.adminQuizshowTemplates,
      `${routes.adminQuizshowTemplates}/*`,
      routes.adminQuizshowBadges,
      routes.adminQuizshowEvents,
      `${routes.adminQuizshowEvents}/*`,
    ],
    role: "mod",
    launch: "quizshowStaff",
  },
  {
    // The early-access roster. `AdminEarlyAccessController` is
    // `@Roles(Moderator, Admin)`, so moderators can see who holds each
    // unlaunched feature and revoke a grant; granting happens in the
    // admin-only member drawer. No grant opens it. No `/*` sibling: the page
    // has no child routes.
    patterns: [routes.adminEarlyAccess],
    role: "mod",
  },
  // OPS-03. Each rule below matches one `@StaffRoles(...)` on the backend,
  // where `RolesOrStaffGuard` passes the account tier OR the grant. The admin
  // rail (`adminNav.data.ts`) reads each item's `capabilities` from these rules
  // through the gate, so what a holder is offered and what they can open come
  // from the same rule.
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
    //
    // User decision D8 (2026-12-04): moderators open these pages too. All
    // three controllers are `@Roles(Moderator, Admin)` plus
    // `@StaffRoles('directory_moderator')`, so the tier half is "mod".
    patterns: [
      routes.adminListings,
      routes.adminSafeSpaces,
      `${routes.adminSafeSpaces}/*`,
    ],
    role: "mod",
    grantsThatOpen: ["directory_moderator"],
  },
  {
    // The resource guide console, its glossary
    // (`routes.adminGlossary` sits under this prefix) and the guide workspace.
    // User decision D8 (2026-12-04): moderators open them.
    // `AdminResourcesController` and `AdminGlossaryController` are
    // `@Roles(Moderator, Admin)` plus `@StaffRoles('resource_curator')`;
    // publishing, unpublishing and deleting a guide narrow back to
    // `@Roles(Admin)` per method. Kept apart from the rule below because
    // the rest of the resource library is `@Roles(Admin)` at the class level.
    patterns: [routes.adminResourceGuides, `${routes.adminResourceGuides}/*`],
    role: "mod",
    grantsThatOpen: ["resource_curator"],
  },
  {
    // The rest of the resource library: service listings, member suggestions
    // and the guide feedback ratings. Admins and `resource_curator` holders.
    patterns: [
      routes.adminResourceListings,
      `${routes.adminResourceListings}/*`,
      routes.adminResourceSuggestions,
      `${routes.adminResourceSuggestions}/*`,
      routes.adminGuideFeedback,
      `${routes.adminGuideFeedback}/*`,
    ],
    grantsThatOpen: ["resource_curator"],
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
    grantsThatOpen: ["editorial"],
  },
  {
    // The public-face content surfaces (press kit, marketing messages,
    // landing slots, marketing films, logo concepts), shared by `editorial`
    // and `cultural_producer`. A separate rule from the editorial queues above
    // because `elevatingCapabilities` stops at the first match: folded into
    // that rule, a cultural producer would either be bounced from these or let
    // into the submission queues too.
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
    grantsThatOpen: ["editorial", "cultural_producer"],
  },
  {
    // Community care work. The last-resort overrides (freeze, archive,
    // reassign owner, remove a member) stay admin-only per method.
    patterns: [
      routes.adminCommunities,
      `${routes.adminCommunities}/*`,
      routes.adminCommunitySpaceRequests,
      `${routes.adminCommunitySpaceRequests}/*`,
    ],
    grantsThatOpen: ["communities"],
  },
  {
    // The community queues moderators work. User decision D8 (2026-12-04):
    // moderators open them. `AdminCommunityTagRequestsController`,
    // `AdminTopicsController` and `AdminReadingGroupProposalsController` are
    // each `@Roles(Moderator, Admin)` plus `@StaffRoles('communities')`.
    patterns: [
      routes.adminCommunityTagRequests,
      `${routes.adminCommunityTagRequests}/*`,
      routes.adminTopics,
      `${routes.adminTopics}/*`,
      routes.adminReadingGroupProposals,
      `${routes.adminReadingGroupProposals}/*`,
    ],
    role: "mod",
    grantsThatOpen: ["communities"],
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
    grantsThatOpen: ["partnerships"],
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
    grantsThatOpen: ["product_manager"],
  },
  {
    // `AdminMusicEventsController` (`RolesOrStaffGuard`, `@Roles(Admin)`): the
    // account tier Admin OR the `music_manager_producer` grant. It carries no
    // `role: "mod"` because the backend tier is Admin alone.
    patterns: [routes.adminMusicEvents, `${routes.adminMusicEvents}/*`],
    grantsThatOpen: ["music_manager_producer"],
  },
  {
    // `AdminLeadsController` (`RolesOrStaffGuard`, `@Roles(Admin)`,
    // `@StaffRoles('music_manager_producer')`): the account tier Admin OR the
    // `music_manager_producer` grant. It carries no `role: "mod"` because the
    // backend tier is Admin alone, so a moderator gets a 403 from every leads
    // endpoint.
    patterns: [routes.adminLeads, `${routes.adminLeads}/*`],
    grantsThatOpen: ["music_manager_producer"],
  },
  {
    // VJ. `AdminVjController`, the `/vj` socket and the VJ uploads are guarded
    // by `RolesOrStaffGuard` with `@Roles(Admin)` and
    // `@StaffRoles('vj_operator')`: the account tier Admin OR the
    // `vj_operator` grant. The `/*` sibling carries the chromeless projector
    // screen (`routes.adminVjScreen`) and phone remote (`routes.adminVjRemote`),
    // so a grant-only holder opens all three. It carries no `role: "mod"`
    // because the backend tier is Admin alone, so a moderator without the
    // grant gets a 403 from every VJ endpoint.
    patterns: [routes.adminVj, `${routes.adminVj}/*`],
    grantsThatOpen: ["vj_operator"],
  },
];

// --- Magazine staff tools ---------------------------------------------------
//
// The editorial tools moved from the moderator tier to a grant: a moderator no
// longer gets them for free, only members holding the grant (plus admins).
const MAGAZINE_STAFF_RULES: readonly AccessRule[] = [
  {
    // Magazine editorial tools (dashboard and deck authoring): staff-only.
    patterns: ["/magazine/editor", "/magazine/editor/*"],
    signedOut: "members",
    grantRequired: "magazine_editor",
  },
  {
    // Magazine writer workspace (work, pitches, submissions, payments):
    // staff-only. It also hosts the member submission tracker as its
    // Submissions tab (`/magazine/pitches` redirects there), behind this same
    // grant. The backend is unchanged: the workspace's pitches tab reads
    // `GET /magazine/writer/pitches` behind `@StaffRoles('magazine_writer')`,
    // while the Submissions tab reads `GET /magazine/submissions/mine`, which
    // is still guarded by `ActiveMemberGuard` alone.
    patterns: ["/magazine/writer", "/magazine/writer/*"],
    signedOut: "members",
    grantRequired: "magazine_writer",
  },
];

// --- Member surfaces --------------------------------------------------------
const MEMBER_SURFACE_RULES: readonly AccessRule[] = [
  {
    // Personal member surfaces. `/feed/*` covers the pages below the feed,
    // such as the muted sources list at `/feed/muted` (`FEED_MUTED_PATH`),
    // which a signed-out visitor would otherwise see as an empty list.
    patterns: [
      "/feed",
      "/feed/*",
      "/search",
      "/members",
      "/members/*",
      "/member-directory-filter",
    ],
    signedOut: "members",
  },
  {
    // The persona directory. `GET /subprofiles/directory` sits under the
    // controller's class-level `ActiveMemberGuard` with no `@Public()`, so
    // without this a signed-out visitor rendered the page and parked on
    // "We couldn't load the directory" behind a Retry that can never succeed.
    // Only the directory itself: the standalone persona page `/p/:handle`
    // reads the `@Public()` `by-handle/:handle` route and stays public, and a
    // linked persona at `/members/:slug/:subslug` is already covered by
    // `/members/*`. ENG-156.
    patterns: ["/subprofiles"],
    signedOut: "members",
  },
  {
    patterns: ["/dating", "/reading-groups"],
    signedOut: "members",
  },
  {
    // Book clubs are their own type: the directory, the start form and a
    // club's own pages (`/book-club/:slug`, `/book-club/:slug/post/:postId`).
    // The old `/reading-groups` link stays gated above and redirects to the
    // directory.
    patterns: ["/book-clubs", "/book-clubs/*", "/book-club/*"],
    signedOut: "members",
  },
  {
    patterns: ["/family"],
    signedOut: "members",
  },
  {
    // `/messages/join/:token` (PRD-358, the group invite-link landing page) is
    // a child route: matchPath treats the bare "/messages" as an EXACT match,
    // the same gap the `/forum` rule names, so without the wildcard the join
    // link would be reachable while signed out.
    patterns: ["/messages", "/messages/*"],
    signedOut: "members",
  },
  {
    patterns: ["/notifications"],
    signedOut: "members",
  },
  {
    // Shared saved lists (/lists/:token) are members-only by product decision.
    patterns: ["/lists/*"],
    signedOut: "members",
  },
  {
    // Communities.
    patterns: ["/communities", "/communities/*", "/community/*"],
    signedOut: "members",
  },
];

// --- Events -----------------------------------------------------------------
const EVENT_RULES: readonly AccessRule[] = [
  {
    // Gatherings, events and the social calendar.
    patterns: [
      "/calendar",
      "/events",
      "/gatherings",
      "/gatherings/*",
      "/rsvp",
      "/host",
      "/create-gathering",
    ],
    signedOut: "members",
  },
  {
    // The month page (`/create-gathering/month`). matchPath reads the bare
    // pattern as exact.
    patterns: ["/create-gathering/*"],
    signedOut: "members",
  },
];

// --- Pulse Live (quizshow) --------------------------------------------------
//
// `/play` itself, My games (`/play/games`, its game pages and their print
// sheets) and the helper remote (`/play/remote` and `/play/remote/:sessionId`)
// are members only; the presenter, the remote and the print sheet of an event
// sit under /gatherings/* above. The join page `/play/:code` and the TV
// pairing page `/play/tv` are deliberately absent: a signed-out guest or a TV
// with no account opens them (the join page shows its own pre-sign-in card).
// No wildcard on `/play`, because matchPath reads the bare pattern as exact
// and `/play/*` would gate both. A new static `/play/<segment>` must get a
// members rule here (the build scripts read this module) or be deliberately
// public.
//
// Pulse Live stays out of the `comingSoon` rules: it is gated per viewer in
// `app/routes.tsx` (`useIsQuizshowVisible`, after the sign-in gate), so
// members holding the early-access grant reach hosting before launch. Playing
// (`/play`, `/play/:code`, the TV page `/play/tv` and the helper remote
// `/play/remote`) stays open to every signed-in member.
//
// The `quizshowHosting` rules: My games and the game pages under `/play/games`
// (print sheets included), and the presenter screen, remote and print sheet
// under an event. `AppRoutes` sends a signed-in viewer for whom
// `useIsQuizshowVisible` is false from these to the roadmap. `/play`,
// `/play/:code`, `/play/tv` and the helper remote under `/play/remote` are not
// hosting paths, so any signed-in member plays or helps; signed out, only
// `/play/:code` and `/play/tv` stay reachable and the sign-in gate answers
// first for the rest.
const PULSE_LIVE_RULES: readonly AccessRule[] = [
  {
    patterns: ["/play"],
    signedOut: "members",
  },
  {
    patterns: ["/play/games", "/play/games/*"],
    signedOut: "members",
    launch: "quizshowHosting",
  },
  {
    patterns: ["/play/remote", "/play/remote/*"],
    signedOut: "members",
  },
  {
    // The presenter screen, remote and print sheet of an event (already
    // members only through `/gatherings/*`).
    patterns: ["/gatherings/:slug/quizshow/*"],
    launch: "quizshowHosting",
  },
];

// --- Community participation ------------------------------------------------
const COMMUNITY_PARTICIPATION_RULES: readonly AccessRule[] = [
  {
    // A guest community's collab invite (`/collab-invites/:inviteId`), read
    // and answered by that community's owners, co-owners and mods.
    patterns: ["/collab-invites", "/collab-invites/*"],
    signedOut: "members",
  },
  {
    // The Go together friend-match questionnaire and day-after feedback
    // prompt (F3). `/go-together/*` covers both, the same wildcard pattern
    // `/forum/*` needs just below: the bare "/go-together" is never a route on
    // its own, so without the wildcard the questionnaire and feedback children
    // would be publicly reachable.
    patterns: ["/go-together", "/go-together/*"],
    signedOut: "members",
  },
  {
    // Forum. `/forum/*` is what covers the full-page composer at `/forum/new`:
    // matchPath treats the bare "/forum" as an EXACT match, so without the
    // wildcard every child route under it would be publicly reachable.
    patterns: ["/forum", "/forum/*", "/thread", "/thread/*"],
    signedOut: "members",
  },
  {
    // Community stories and pathways. The coming-out guide (/coming-out) is a
    // public support page (see the public indexed pages above), so it is
    // intentionally NOT gated here. `/parents` only redirects to the gated
    // `/family`, so gating it keeps the bounce consistent.
    patterns: ["/changemakers", "/changemaker/*", "/parents", "/caregivers"],
    signedOut: "members",
  },
  {
    // Member-only magazine actions.
    patterns: ["/magazine/submit-story", "/magazine/apply-to-write"],
    signedOut: "members",
  },
  {
    // Partners and volunteering are for members only (2026-12-02): the
    // backend answers every `/partners` and `/volunteering` read with a 401
    // for a signed-out caller, so the pages that read them go to sign-in
    // first. The splats cover the partner directory, each partner page, the
    // partner application, the volunteer listing, each opportunity, the
    // activism guide (`/about/volunteer/guide`) and the organiser-side post,
    // edit and manage pages.
    patterns: [
      "/about/partners",
      "/about/partners/*",
      "/about/volunteer",
      "/about/volunteer/*",
    ],
    signedOut: "members",
  },
  {
    // The old standalone story-submission tracker, now a legacy redirect into
    // the writer workspace's Submissions tab (`routes.redirects.data.ts`).
    // Kept here so a signed-out visitor still goes to sign-in; after sign-in
    // the redirect lands on `/magazine/writer`, where its `magazine_writer`
    // grant rule applies.
    patterns: [routes.pitchTracker],
    signedOut: "members",
  },
  {
    // Block & mute is an account-settings surface that lives under /safety,
    // where the crisis pages around it are deliberately public.
    patterns: [routes.blockMute],
    signedOut: "members",
  },
];

// --- Sign-in and onboarding -------------------------------------------------
const AUTH_RULES: readonly AccessRule[] = [
  {
    // The sign-in and request-invite entry pages (see `isGuestOnly`).
    patterns: [routes.signIn, routes.requestInvite],
    isGuestOnly: true,
  },
  {
    // The one-time onboarding wizard (and its legacy `/auth/welcome` alias).
    // The one-time gate in `useAuthGateRedirect` only fires for members who
    // are already signed in, so without this a signed-out visitor rendered
    // the whole wizard.
    patterns: [routes.onboarding, routes.welcome],
    signedOut: "members",
  },
];

// --- Local ------------------------------------------------------------------
const LOCAL_RULES: readonly AccessRule[] = [
  {
    // Local discovery: directory and map. The retired `/local/safe-spaces`
    // path stays ungated so its legacy redirect to the homepage fires.
    patterns: [
      "/local/directory",
      "/local/directory/*",
      "/local/map",
      "/local/venue",
      "/local/venue/*",
    ],
    signedOut: "members",
  },
  {
    // Housing board, listing detail, flatmates tab and co-ops are all
    // member-only. The `/*` splat covers every descendant,
    // `/local/housing/coop` and `/local/housing/coop/*` included.
    patterns: ["/local/housing", "/local/housing/*"],
    signedOut: "members",
  },
  {
    // The arriving and visa guides are admin-only for now while they are not
    // ready for members. Gated so a signed-out visitor goes to sign-in; the
    // admin role turns away every signed-in member who is not an admin.
    patterns: [routes.arriving, routes.visas],
    signedOut: "members",
    role: "admin",
  },
  {
    patterns: ["/business-directory", "/spaces-map"],
    signedOut: "members",
  },
];

// --- Cinema -----------------------------------------------------------------
const CINEMA_RULES: readonly AccessRule[] = [
  {
    // Every Cinema page is for granted members (design 4.1). Signed-out
    // visitors keep only the teaser at `/cinema` (the public rule below).
    // `/cinema/credits` is gated because it needs a session; the rule that
    // lets any signed-in member open it without a grant lives in
    // `cinemaRoutes`.
    patterns: ["/cinema", "/cinema/*"],
    signedOut: "members",
  },
  {
    // The Cinema teaser. Every other `/cinema/*` path is gated above.
    patterns: ["/cinema"],
    signedOut: "public",
  },
];

// --- Culture ----------------------------------------------------------------
//
// Culture (`/magazine/culture`) renders four empty tabs live: the club picks,
// commission board, showcase and radio listings are curated editorial content
// that only exists in the demo mocks, and there is no pipeline by which
// anything ever appears there. Its routes resolve to an honest not-launched
// page in live mode (see `cultureRoutes`), so the meganav must stop
// advertising it as a destination too. CON-14.
//
// Cinema and Studio deliberately carry no `demoOnlyNav`: both also resolve to
// a not-launched page in live mode for members without a grant, but they keep
// their nav entries as an honest "this is being built" signal, which is the
// pattern Studio has shipped since its live-mode gate landed.
//
// The `comingSoon` rules key on Vite's DEV flag; `demoOnlyNav` keys on
// demo mode, so a deployed demo build keeps the full mock experience. Every
// call site passes `demoMode` in.
const CULTURE_RULES: readonly AccessRule[] = [
  {
    // `routes.culture` and the legacy `/culture` alias, which redirects to it.
    patterns: [routes.culture, `${routes.culture}/*`, "/culture"],
    launch: "demoOnlyNav",
  },
  {
    // Culture's commission-interest form (PRD-46). The Culture landing page is
    // public and unlaunched, but this one child route is a live member action:
    // `POST /commissions/interest` is `ActiveMemberGuard`ed, so a signed-out
    // visitor could only ever fill the form in and be 401'd on submit. Written
    // as a literal because the constant lives in
    // `features/culture/commissionInterest.paths.ts`; the two must be changed
    // together.
    //
    // It is live in both modes, so the `${routes.culture}/*` pattern above
    // must not swallow it: it posts to `POST /commissions/interest` and lands
    // in the staffed `/admin/commission-interests` queue, so a link to it is an
    // honest link in live mode and hiding it would put back the dead end this
    // route exists to remove. Nothing in the nav points here today, and this
    // keeps that true by choice.
    patterns: ["/magazine/culture/commission-interest"],
    signedOut: "members",
    launch: "liveInDemoOnlyNav",
  },
];

/**
 * Every access rule, in order. Order matters for the sitemap (it lists the
 * indexed patterns in rule order) and for the first-match grant lookups.
 */
export const ACCESS_RULES: readonly AccessRule[] = [
  ...PUBLIC_INDEXED_RULES,
  ...ACCOUNT_RULES,
  ...WORK_AND_ECONOMY_RULES,
  ...STUDIO_RULES,
  ...ADMIN_CONSOLE_RULES,
  ...MAGAZINE_STAFF_RULES,
  ...MEMBER_SURFACE_RULES,
  ...EVENT_RULES,
  ...PULSE_LIVE_RULES,
  ...COMMUNITY_PARTICIPATION_RULES,
  ...AUTH_RULES,
  ...LOCAL_RULES,
  ...CINEMA_RULES,
  ...CULTURE_RULES,
];

/**
 * The patterns of every rule `isIncluded` accepts, in rule order, keeping the
 * first occurrence of a repeated pattern.
 */
function collectPatterns(
  rules: readonly AccessRule[],
  isIncluded: (rule: AccessRule) => boolean,
): string[] {
  const seenPatterns = new Set<string>();
  const collectedPatterns: string[] = [];
  for (const rule of rules) {
    if (!isIncluded(rule)) continue;
    for (const pattern of rule.patterns) {
      if (seenPatterns.has(pattern)) continue;
      seenPatterns.add(pattern);
      collectedPatterns.push(pattern);
    }
  }
  return collectedPatterns;
}

/** Projects the rules into the flat lists the gate and the scripts read. */
export function projectAccessTables(
  rules: readonly AccessRule[],
): AccessTables {
  const requiredGrants: {
    patterns: readonly string[];
    capability: StaffRoleId;
  }[] = [];
  const elevatingGrants: {
    patterns: readonly string[];
    capabilities: readonly StaffRoleId[];
  }[] = [];
  for (const rule of rules) {
    if (rule.grantRequired) {
      requiredGrants.push({
        patterns: [...rule.patterns],
        capability: rule.grantRequired,
      });
    }
    if (rule.grantsThatOpen) {
      elevatingGrants.push({
        patterns: [...rule.patterns],
        capabilities: [...rule.grantsThatOpen],
      });
    }
  }
  return {
    gated: collectPatterns(rules, (rule) => rule.signedOut === "members"),
    publicExceptions: collectPatterns(
      rules,
      (rule) => rule.signedOut === "public",
    ),
    guestOnly: collectPatterns(rules, (rule) => rule.isGuestOnly === true),
    admin: collectPatterns(rules, (rule) => rule.role === "admin"),
    moderator: collectPatterns(rules, (rule) => rule.role === "mod"),
    requiredGrants,
    elevatingGrants,
    comingSoon: collectPatterns(rules, (rule) => rule.launch === "comingSoon"),
    demoOnlyNav: collectPatterns(
      rules,
      (rule) => rule.launch === "demoOnlyNav",
    ),
    demoOnlyNavExceptions: collectPatterns(
      rules,
      (rule) => rule.launch === "liveInDemoOnlyNav",
    ),
    quizshowHosting: collectPatterns(
      rules,
      (rule) => rule.launch === "quizshowHosting",
    ),
    quizshowStaff: collectPatterns(
      rules,
      (rule) => rule.launch === "quizshowStaff",
    ),
    sitemapPaths: collectPatterns(rules, (rule) => rule.indexing !== undefined),
    prerenderPaths: collectPatterns(
      rules,
      (rule) => rule.indexing === "sitemapPrerendered",
    ),
    shareCardPaths: collectPatterns(
      rules,
      (rule) => rule.indexing === "sitemapShareCard",
    ),
  };
}

/** The projection of `ACCESS_RULES`, computed once. */
export const ACCESS_TABLES: AccessTables = projectAccessTables(ACCESS_RULES);

const compiledPatternCache = new Map<string, RegExp>();

/**
 * A port of react-router v7's `compilePath(path, caseSensitive = false,
 * end = true)`: the same regular expression, built the same way, including
 * how it escapes regex characters and reads `:param`, `:param?` and a
 * trailing `*`. react-router's `matchPath` also throws on a pattern with more
 * optional segments than its limit; no rule uses optional segments, so this
 * port leaves that check out.
 */
function compileAccessPattern(pattern: string): RegExp {
  let regexpSource =
    "^" +
    pattern
      .replace(/\/*\*?$/, "")
      .replace(/^\/*/, "/")
      .replace(/[\\.*+^${}|()[\]]/g, "\\$&")
      .replace(
        /\/:([\w-]+)(\?)?/g,
        (
          matchedText: string,
          _paramName: string,
          optionalMark: string | undefined,
          offset: number,
          source: string,
        ) => {
          if (optionalMark != null) {
            const nextCharacter = source.charAt(offset + matchedText.length);
            if (nextCharacter && nextCharacter !== "/") {
              return "/([^\\/]*)";
            }
            return "(?:/([^\\/]*))?";
          }
          return "/([^\\/]+)";
        },
      )
      .replace(/\/([\w-]+)\?(\/|$)/g, "(/$1)?$2");
  if (pattern.endsWith("*")) {
    regexpSource +=
      pattern === "*" || pattern === "/*" ? "(.*)$" : "(?:\\/(.+)|\\/*)$";
  } else {
    regexpSource += "\\/*$";
  }
  return new RegExp(regexpSource, "i");
}

/**
 * True when `pathname` matches `pattern` the way react-router's
 * `matchPath(pattern, pathname) !== null` decides it: case-insensitive, the
 * whole path (`end: true`), trailing slashes tolerated, `:param` for one
 * non-empty segment, and a trailing `/*` for the base path and everything
 * below it. Dependency-free so the Node build scripts can use it; the app
 * keeps react-router's own `matchPath`.
 */
export function matchesAccessPattern(
  pattern: string,
  pathname: string,
): boolean {
  let matcher = compiledPatternCache.get(pattern);
  if (!matcher) {
    matcher = compileAccessPattern(pattern);
    compiledPatternCache.set(pattern, matcher);
  }
  return matcher.test(pathname);
}
