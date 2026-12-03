/**
 * Clean router paths for the app.
 *
 * For static links, prefer the typed `routes` constants below
 * (e.g. `to={routes.signIn}`) — these are plain React paths with no legacy
 * design-filename strings.
 *
 * `linkToPath()` remains a runtime normalizer for dynamic hrefs that still
 * flow through data (it passes clean paths straight through and turns a bare
 * in-page anchor like `"#discovery"` into the home anchor `"/#discovery"`).
 */

const HTML_SUFFIX = ".html";
const FILE_PREFIX = "QueerPulse ";

/** Slugify the human page name into a path segment. */
function slugify(name: string): string {
  return name
    .trim()
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

/** Map a prototype href to a clean router path (preserving any #anchor). */
export function linkToPath(href: string): string {
  if (!href) return "/";

  // Pure in-page anchor → home anchor
  if (href.startsWith("#")) return `/${href}`;

  const [file = "", anchor] = href.split("#");
  const hash = anchor ? `#${anchor}` : "";

  if (!file.endsWith(HTML_SUFFIX)) {
    // Already a path or external — pass through
    return href;
  }

  let name = file.slice(0, -HTML_SUFFIX.length);
  if (name.startsWith(FILE_PREFIX)) name = name.slice(FILE_PREFIX.length);

  // The homepage itself
  if (name === "Homepage" || name === "Homepage v2") return `/${hash}`;

  return `/${slugify(name)}${hash}`;
}

/**
 * Typed clean-path constants for every page. Prefer these over passing the
 * legacy "QueerPulse <Name>.html" design-filename strings through linkToPath().
 * Values are the exact slugs linkToPath() produces (kept in sync via slugify).
 */
export const routes = {
  admin: "/admin",
  adminCommunities: "/admin/communities",
  /** SOC-01: the topic directory console (`TopicsAdminPage`). Create, edit,
   *  archive and delete the topics behind `/topics` and `/topic/:tag`. */
  adminTopics: "/admin/topics",
  /** Studio discovery: the featured hero, the two shelves and the scenes
   *  (`StudioAdminPage`). Moderator and Admin. */
  adminStudio: "/admin/studio",
  /** Cinema staff console (`CinemaAdminPage`): films, collections, programme,
   *  open calls, submissions and the waiting queue. Maintainer only. */
  adminCinema: "/admin/cinema",
  /** The Cinema film editor (`CinemaAdminFilmPage`) for one title id.
   *  Maintainer only. */
  adminCinemaFilm: "/admin/cinema/films/:id",
  /** Music events console (`AdminMusicEventsPage`): QueerPulse-hosted music
   *  events, their invite requests and lineup replies. Admin and the
   *  `music_manager_producer` grant. */
  adminMusicEvents: "/admin/music-events",
  /** The create page for a QueerPulse-hosted music event. */
  adminMusicEventNew: "/admin/music-events/new",
  /** One music event's host console. */
  adminMusicEvent: "/admin/music-events/:slug",
  /** Leads directory (`AdminLeadsPage`): the people staff reach out to.
   *  Admin and the `music_manager_producer` grant. */
  adminLeads: "/admin/leads",
  /** Cultural Production (`AdminCulturalProductionPage`): event ideas, tasks
   *  and guides. Moderator, Admin, and the `cultural_producer` and
   *  `music_manager_producer` grants. */
  adminCulturalProduction: "/admin/cultural-production",
  /** One guide's page (`culturalGuidePath`). */
  adminCulturalGuide: "/admin/cultural-production/guides/:guideId",
  /** Pulse Live quiz templates: the staff list. Moderator and Admin. */
  adminQuizshowTemplates: "/admin/quizshow/templates",
  /** One template in the full-screen studio (`adminQuizshowTemplatePath`). */
  adminQuizshowTemplate: "/admin/quizshow/templates/:templateId",
  /** Pulse Live win badges: the badge library. Moderator and Admin. */
  adminQuizshowBadges: "/admin/quizshow/badges",
  /** Pulse Live events with a quiz: the staff list. Moderator and Admin. */
  adminQuizshowEvents: "/admin/quizshow/events",
  /** One event's badge setup (`adminQuizshowEventBadgesPath`). */
  adminQuizshowEventBadges: "/admin/quizshow/events/:eventId/badges",
  adminLanding: "/admin/landing",
  adminPressKit: "/admin/press-kit",
  /** Outreach copy library (pitch, group intros, artist invitations). Same
   *  editorial + cultural_producer access as the press kit (`app/accessRules.ts`). */
  adminMarketingMessages: "/admin/marketing-messages",
  adminMarketingVideos: "/admin/marketing-videos",
  adminLogoConcepts: "/admin/logo-concepts",
  adminMembers: "/admin/members",
  // The join-request queue as a route of its own. It also renders as the
  // "pending" tab of /admin/members, but that page is admin-only while the
  // backend authorizes moderators for the whole queue — so moderators reach it
  // here (see the `role: "mod"` rules in `app/accessRules.ts`).
  adminJoinRequests: "/admin/join-requests",
  adminStaff: "/admin/staff",
  /** Who holds early access to each unlaunched feature, with revoke.
   *  Moderator or admin; `AdminEarlyAccessController`. Admins grant from the
   *  member drawer on /admin/members. */
  adminEarlyAccess: "/admin/early-access",
  adminBots: "/admin/bots",
  /** PRD-372: post to one member's official thread or broadcast to all.
   *  Admin only, so it rides the blanket `/admin/*` rule in
   *  `app/accessRules.ts` and has no `role: "mod"` rule. */
  adminOfficialMessages: "/admin/official-messages",
  adminChangemakers: "/admin/changemakers",
  /** Grant, re-focus and revoke the QueerPulse Ambassador status. Admin or
   *  the `partnerships` staff grant (see its `grantsThatOpen` rule in
   *  `app/accessRules.ts`). */
  adminAmbassadors: "/admin/ambassadors",
  adminChangemakerNominations: "/admin/changemaker-nominations",
  adminCommissionInterests: "/admin/commission-interests",
  adminReadingGroupProposals: "/admin/reading-group-proposals",
  /** PRD-461: the staff forum review queue. Moderator or admin, no staff
   *  grant; the triage console's forum row deep-links here. */
  adminForumReview: "/admin/forum",
  adminGuideFeedback: "/admin/guide-feedback",
  adminMagazineSubmissions: "/admin/magazine-submissions",
  adminWriterApplications: "/admin/writer-applications",
  adminModeration: "/admin/moderation",
  adminModResponseTemplates: "/admin/mod-response-templates",
  adminConcerns: "/admin/concerns",
  /** ACQ-03: the generalised intake console — every `intakes` kind plus the
   *  public contact/partnership inquiries, filtered by kind and triage state.
   *  `adminConcerns` above is the governance-concern view of the same console. */
  adminIntakes: "/admin/intakes",
  /** ID-04: the data-subject request (DSAR) review queue. Statutory 30-day
   *  clock per request, so the queue is sorted by deadline, never by arrival. */
  adminDsar: "/admin/dsar",
  adminQueues: "/admin/queues",
  /** PRD-31: ban-evasion escalations raised by community moderators, each
   *  carrying the full cross-community assessment their own console withholds.
   *  `@Roles(Moderator, Admin)`, so it has a `role: "mod"` rule in
   *  `app/accessRules.ts`. */
  adminBanEvasion: "/admin/ban-evasion",
  /** PRD-32: the register of legal, government and law-enforcement demands for
   *  member data, which the public Transparency Report counts. Admin-only:
   *  `AdminLegalRequestsController` is `@Roles(Admin)` alone, so this path is
   *  deliberately has no `role: "mod"` rule in `app/accessRules.ts`. */
  adminLegalRequests: "/admin/legal-requests",
  adminSafeSpaces: "/admin/safe-spaces",
  adminListings: "/admin/listings",
  /** Admin-only. Backend: POST /admin/listings, `@StaffRoles()` with
   *  `@Roles(Admin)`, so a `directory_moderator` grant does NOT reach it. */
  adminListingNew: "/admin/listings/new",
  /** Admin-only. Backend: GET /admin/listings/:ref/editable and PATCH
   *  /admin/listings/:ref, both `@Roles(Admin)`. Edits a listing the platform
   *  holds; the page shows a has-owner state once somebody owns it. */
  adminListingEdit: "/admin/listings/:ref/edit",
  adminMedia: "/admin/media",
  /** The sticker pack builder. Admin-only: `AdminStickersController` is
   *  `@Roles(Admin)` alone, so this path is deliberately absent from
   *  has no `role: "mod"` rule in `app/accessRules.ts`. */
  adminStickerPacks: "/admin/sticker-packs",
  /** The VJ library (AdminVjPage): packs and clips for the projector. Admin
   *  and the `vj_operator` grant (`AdminVjController` is `@Roles(Admin)` with
   *  `@StaffRoles('vj_operator')`); its `grantsThatOpen` rule in
   *  `app/accessRules.ts` elevates the grant here and on every path below. */
  adminVj: "/admin/vj",
  /** The VJ projector screen (PLAN-3), chromeless, under the same gate. */
  adminVjScreen: "/admin/vj/screen",
  /** The VJ phone remote (PLAN-3), under the same gate. */
  adminVjRemote: "/admin/vj/remote",
  adminInvites: "/admin/invites",
  /** The email template library: emails staff copy and send by hand. `/edit/`
   *  keeps the dynamic id clear of the static `new` segment, the same shape as
   *  `adminResourceGuideEdit`. Admin-only via the blanket `/admin/*` gate. */
  adminEmailTemplates: "/admin/email-templates",
  adminEmailTemplateNew: "/admin/email-templates/new",
  adminEmailTemplateEdit: "/admin/email-templates/edit",
  adminGovernance: "/admin/governance",
  adminRoadmap: "/admin/roadmap",
  /** The platform log: staff actions plus public-record member events.
   *  `PlatformLogController` is `@Roles(Moderator, Admin)` and scopes a
   *  moderator to staff actions server-side, so the path has a `role: "mod"`
   *  rule in `app/accessRules.ts`. */
  adminLog: "/admin/log",
  adminHousingCoops: "/admin/housing",
  adminHousingGroups: "/admin/housing-groups",
  /** LOC-19: pre-publication review of rooms posted into a vetted housing
   *  group. Distinct from the post-publication hide on /admin/housing-groups. */
  adminHousingGroupListings: "/admin/housing-group-listings",
  adminHousingListings: "/admin/housing-listings",
  /** LOC-19: landlord directory console (suggestions + introduction requests). */
  adminLandlords: "/admin/landlords",
  adminVerifications: "/admin/verifications",
  adminOrgTiers: "/admin/org-tiers",
  adminResourceListings: "/admin/resource-listings",
  /** CON-08/CON-09: the resource guide console — edit a guide's prose
   *  and stamp its editorial review, stalest first. */
  adminResourceGuides: "/admin/resource-guides",
  /** PRD-264: the glossary console. Nested under the guide console's path on
   *  purpose: the `${adminResourceGuides}/*` rule in `app/accessRules.ts`
   *  already grants it to a `resource_curator`, and the two are one editorial
   *  job. */
  adminGlossary: "/admin/resource-guides/glossary",
  /** The guide workspace: a new guide, and one guide by id
   *  (`${adminResourceGuideEdit}/:id`). `/edit/` keeps the dynamic id clear
   *  of the static `glossary` segment above, and both inherit that rule's
   *  `${adminResourceGuides}/*` grant. */
  adminResourceGuideNew: "/admin/resource-guides/new",
  adminResourceGuideEdit: "/admin/resource-guides/edit",
  /** One guide rendered as readers see it (`${adminResourceGuidePreview}/:id`),
   *  review gate skipped, so an editor can read a guide before stamping it.
   *  Inherits the same `${adminResourceGuides}/*` grant. */
  adminResourceGuidePreview: "/admin/resource-guides/preview",
  adminResourceSuggestions: "/admin/resource-suggestions",
  adminCommunityTagRequests: "/admin/community-tag-requests",
  adminCommunitySpaceRequests: "/admin/community-space-requests",
  /** Creator drafts: every open draft a community, persona or business is
   *  building, Admin only (`AdminCreatorDraftsController` is `@Roles(Admin)`
   *  alone), so the path has no `role: "mod"` rule and rides the blanket
   *  `/admin/*` rule in `app/accessRules.ts`. */
  adminCreatorDrafts: "/admin/creator-drafts",
  /** One draft's read-only preview (`adminCreatorDraftPath`). Each open writes
   *  a `creator_draft_viewed` Platform log row. */
  adminCreatorDraft: "/admin/creator-drafts/:kind/:id",
  /** The Directory wall console: which personas fill the People Directory
   *  hero wall. Admin only through the blanket `/admin/*` gate
   *  (`AdminPersonaWallController` is `@Roles(Admin)` alone). */
  adminPersonaWall: "/admin/personas/wall",
  adminPartnerApplications: "/admin/partner-applications",
  adminSettings: "/admin/settings",
  adminReports: "/admin/reports",
  /** SUS-05: confirmed volunteer sessions and hours over a period, with
   *  per-opportunity and per-community breakdowns. The answer to "how many
   *  volunteer hours did QueerPulse contribute". Aggregates only. */
  adminVolunteerHours: "/admin/volunteer-hours",
  adminStatusIncidents: "/admin/status-incidents",
  /** Reach and depth per product feature, classified into the four states
   *  (busy/browsed-but-empty/quiet/not-launched) a moderator needs to see. */
  adminFeatureUsage: "/admin/feature-usage",
  /** The staff Utilities hub: browser-only tools for moderators and admins. */
  adminUtilities: "/admin/utilities",
  /** The PDF toolkit: merge, split, reorder and rotate pages in the browser. */
  adminUtilitiesPdf: "/admin/utilities/pdf",
  about: "/about",
  account: "/account",
  accountProfile: "/account/profile",
  accountLocked: "/system/account-locked",
  activism: "/about/volunteer/guide",
  appealOutcome: "/safety/appeal-outcome",
  appealSubmit: "/safety/appeal",
  applicationStatus: "/work/application-status",
  arriving: "/local/arriving",
  badges: "/account/badges",
  article: "/magazine/article",
  deck: "/magazine/deck",
  author: "/magazine/author",
  /** CNT-9 — the authors directory (`AuthorsDirectoryPage`), distinct from
   *  `author` above (a single writer's page, `/magazine/author/:slug`). */
  magazineAuthors: "/magazine/authors",
  /** CNT-20 — the section/topic browse page (`MagazineSectionsPage`); a
   *  section's filtered article list lives at `${magazineSections}/:section`. */
  magazineSections: "/magazine/sections",
  /** CON-12 — the magazine's own search (`MagazineSearchPage`). Reads `?q=`
   *  (free text over the published archive) and `?tag=` (every article
   *  carrying one tag); the two combine. Tag pills link here. */
  magazineSearch: "/magazine/search",
  /** PRD-105 — the decks index (`DecksPage`), the browse surface decks never
   *  had: the front only ever showed the newest one, and search and the
   *  section browse both query articles. Distinct from `deck` above, which is
   *  one deck's reader (`/magazine/deck?id=<slug>`). */
  magazineDecks: "/magazine/decks",
  barter: "/work/barter",
  /** PRD-42/43 — the member's own swap board: listings they posted (close,
   *  edit) and the proposals they SENT, which had no surface at all. Sits
   *  beside `MY_BARTER_PROPOSALS_PATH`, the inbox for proposals RECEIVED.
   *  Registered before `${barter}/:id` so "mine" can never be read as an id. */
  myBarter: "/work/barter/mine",
  businessDirectory: "/business-directory",
  /** The book club directory (live list with paging and "Your book clubs"). */
  bookClubs: "/book-clubs",
  /** The short "Start a book club" form. */
  startBookClub: "/book-clubs/new",
  /** One book club's page, served by the shared community engine. */
  bookClubDetail: "/book-club/:slug",
  /** One post's permalink inside a book club. */
  bookClubPost: "/book-club/:slug/post/:postId",
  calendar: "/calendar",
  /** Public per-token page a scanned card resolves to (`/cards/verify/:token`,
   *  declared in `cards/routes.tsx`); never gated, never in the sitemap. */
  cardVerify: "/cards/verify",
  changelog: "/about/roadmap/changelog",
  roadmap: "/about/roadmap",
  changemakers: "/changemakers",
  cinema: "/cinema",
  codeOfConduct: "/about/governance/code-of-conduct",
  collections: "/account/collections",
  /** Members-only per-token page a shared saved list resolves to
   *  (`/lists/:token`, declared in `members/routes.tsx`). Gated in
   *  a `signedOut: "members"` rule in `app/accessRules.ts` and by
   *  `ActiveMemberGuard` on the backend read, so a
   *  signed-out reader goes through sign-in with `?next=`. Never in the sitemap. */
  sharedSavedList: "/lists",
  comingOut: "/coming-out",
  communities: "/communities",
  startCommunity: "/communities/start",
  company: "/work/companies",
  connections: "/account/connections",
  constitution: "/about/governance/constitution",
  contact: "/about/contact",
  cookies: "/policies/cookies",
  imprint: "/policies/imprint",
  culture: "/magazine/culture",
  dataExport: "/account/data-export",
  dating: "/dating",
  deleteAccount: "/account/delete-account",
  directory: "/local/directory",
  venue: "/local/venue",
  drafts: "/account/drafts",
  dsar: "/policies/privacy/data-request",
  economy: "/economy",
  invoiceTool: "/economy/invoice",
  contractTool: "/economy/contract",
  scopeTool: "/economy/scope",
  reciboVerdeGuide: "/economy/recibo-verde-guide",
  takeHomeTool: "/economy/take-home",
  ivaTracker: "/economy/iva-tracker",
  setAsideTool: "/economy/set-aside",
  dayRateTool: "/economy/day-rate",
  rateBoard: "/economy/rate-board",
  slidingScaleTool: "/economy/sliding-scale",
  comparatorTool: "/economy/freelance-vs-salaried",
  runningGuide: "/resources/running-guide",
  accessibleLisbon: "/resources/accessible-lisbon",
  peerSupport: "/resources/peer-support",
  artCritGuide: "/resources/art-crit-guide",
  sharedEquipment: "/resources/shared-equipment",
  groupShowArchive: "/resources/group-show-archive",
  firstMeetupGuide: "/resources/first-meetup-guide",
  queerPaediatricians: "/resources/queer-paediatricians",
  schoolFormsGuide: "/resources/school-forms-guide",
  communityPrivacy: "/resources/community-privacy",
  comingOutAtWork: "/resources/coming-out-at-work",
  lgbtqAgingGuide: "/resources/lgbtq-aging-guide",
  oralHistoryProject: "/resources/oral-history-project",
  ingredientsMap: "/resources/ingredients-map",
  qtipocOrganisations: "/resources/qtipoc-organisations",
  qtipocArchive: "/resources/qtipoc-archive",
  disabilityHealthcare: "/resources/disability-healthcare",
  spoonTheory: "/resources/spoon-theory",
  /** CON-10: the category-grouped index of EVERY guide route. Seventeen
   *  guides had no `routes.*` reference anywhere and were reachable only by
   *  typing the URL; this is what links them. */
  guideIndex: "/resources/guides",
  /** CON-08: the slug-addressable renderer for a database-managed guide.
   *  Also the honest landing place for a guide whose curated route is
   *  missing, instead of silently bouncing the reader to the library. */
  resourceGuide: "/resources/guide",
  editProfile: "/account/edit-profile",
  employerReviews: "/work/employer-reviews",
  caregivers: "/caregivers",
  events: "/events",
  family: "/family",
  flatmates: "/local/housing/flatmates",
  forOrganisations: "/about/for-organisations",
  /** Unlisted audience landing pages, noIndex, reached from the homepage strip and the footer. */
  forBusinesses: "/for/businesses",
  forCommunities: "/for/communities",
  forPerformers: "/for/performers",
  forPractitioners: "/for/practitioners",
  forum: "/forum",
  /** The full-page forum composer. A member-only sibling of the forum itself,
   *  so the `/forum/*` rule in `app/accessRules.ts` gates it. The bare `/forum`
   *  entry does not, because matchPath treats it as an exact match. */
  forumNew: "/forum/new",
  /** One-time founder bootstrap. Public, and 404s from the API once used. */
  genesis: "/genesis",
  gatherings: "/gatherings",
  /** Pulse Live's player screen (quizshow): `/play` takes a join code, `/play/:code` plays a session. The TV pairing page (`/play/tv`) and the helper remote (`/play/remote`) sit under it. */
  play: "/play",
  /** The standalone friend-match questionnaire (F3): `?return=` sends the
   *  member back to the gathering card that opened it. */
  goTogetherQuestionnaire: "/go-together/questionnaire",
  /** The day-after meet-again feedback prompt (F3), keyed on the formed
   *  group: `${routes.goTogetherFeedback}/:groupId`. */
  goTogetherFeedback: "/go-together/feedback",
  glossary: "/resources/glossary",
  governance: "/about/governance",
  /** PRD-261. Where someone who submitted a concern checks what happened to
   *  it, using the reference code they were handed on submit. PUBLIC by
   *  construction: a concern can be raised without an account, and the code is
   *  the entire credential. `authGate.ts` gates by denylist and nothing under
   *  `/about` is on it, so this stays reachable logged out. */
  concernStatus: "/about/governance/concern-status",
  /** Legacy path: redirects to Funding & Grants' Open calls (routes.redirects.data.ts). */
  grants: "/work/grants",
  guidelines: "/policies/guidelines",
  harmReduction: "/resources/harm-reduction",
  hateCrime: "/safety/hate-crime",
  help: "/about/help",
  homepage: "/",
  host: "/host",
  housing: "/local/housing",
  housingViewings: "/local/housing/viewings",
  housingCoop: "/local/housing/coop",
  housingGroups: "/local/housing/groups",
  tenantRights: "/local/housing/rights",
  intersectionality: "/resources/intersectionality",
  invite: "/auth/invite",
  inviteLanding: "/auth/invite/QP-7F3K-2026",
  issue: "/magazine/issue",
  issues: "/magazine/issues",
  jobs: "/work/jobs",
  postJob: "/work/jobs/post",
  /** PRD-44 — the poster's own index of the jobs they published, and the only
   *  way back to a job whose slug they no longer hold. `GET /me/jobs` backs it;
   *  the edit form at `${jobs}/:slug/edit` hangs off each row. Registered
   *  before `${jobs}/:slug` so "mine" can never be read as a slug. */
  myJobs: "/work/jobs/mine",
  legal: "/safety/legal",
  library: "/resources/library",
  listBusiness: "/local/directory/list",
  listBusinessEdit: "/local/directory/list/:ref/edit",
  /** BF-05: where a member tracks an ownership claim they filed on a listing
   *  somebody else added (`GET /listings/claims/mine`). Under the directory
   *  because a pending claim is not yet a place they run; once approved, the
   *  listing itself shows up in "Places you run" on their profile. */
  listingClaims: "/local/directory/claims",
  magazine: "/magazine",
  magazineEditor: "/magazine/editor",
  magazineWriter: "/magazine/writer",
  deckEditor: "/magazine/editor/deck",
  magazinePiece: "/magazine/editor/piece/:id",
  magazineIssueProd: "/magazine/editor/issue/:number",
  /** CON-16 — the content lifecycle desk: what the published archive is still
   *  telling readers, and which pieces are due a promised re-review. */
  magazineLifecycle: "/magazine/editor/lifecycle",
  magazineWrite: "/magazine/editor/write/:id",
  map: "/local/map",
  members: "/members",
  mentalHealth: "/resources/mental-health",
  mentorship: "/work/mentorship",
  messages: "/messages",
  /** PRD-358: the group invite-link landing page (`${groupJoin}/:token`,
   *  declared in `messages/routes.tsx`). Named `groupJoin` rather than
   *  `inviteLink` to avoid a clash with the platform's own `inviteLink`
   *  (the `/auth/invite/:code` account-invite link) — a wholly different
   *  flow. Gated by `/messages/*` in `app/accessRules.ts`, same as the rest of the
   *  inbox. */
  groupJoin: "/messages/join",
  myEvents: "/account/events",
  /** The member's own wallet of membership cards. Sits under the already
   *  gated `/account/*` rule in `app/accessRules.ts`, so no new gate is needed. */
  myCards: "/account/cards",
  /** The member's own record of the reports they have FILED, reading
   *  `GET /reports/mine` — a receipt list, never a moderation queue (that is
   *  `routes.adminModeration`, staff only). Under `/account` rather than
   *  `/safety` on purpose: the rest of `/safety/*` is public reading a
   *  signed-out person needs, while this is one member's own record, so it
   *  belongs behind the already gated `/account/*` rule in
   *  `app/accessRules.ts`, so no new gate and no new robots.txt Disallow is
   *  needed. */
  myReports: "/account/reports",
  microGrants: "/work/grants/micro",
  notifications: "/notifications",
  offer: "/work/offer",
  parents: "/parents",
  partner: "/about/partners",
  partners: "/about/partners",
  partnerApply: "/about/partners/apply",
  /** PRD-263: where an APPROVED partner maintains its own public profile.
   *  Under `/account` on purpose, not under `/about/partners/*`: it is a
   *  member surface, so it inherits the `/account/*` auth gate and robots
   *  Disallow that already exist rather than needing a new gated prefix. */
  partnerProfileEdit: "/account/partner-profile",
  perks: "/account/perks",
  pitchTracker: "/magazine/pitches",
  platforms: "/about/platforms",
  pressArchive: "/about/press-kit/archive",
  pressKit: "/about/press-kit",
  privacy: "/policies/privacy",
  pronounsGuide: "/resources/pronouns-guide",
  publicProfile: "/public-profile",
  pushDevices: "/account/push-devices",
  queer101: "/resources/101",
  readingGroups: "/reading-groups",
  report: "/safety/report",
  reporting: "/safety/reporting",
  resources: "/resources",
  safety: "/safety",
  search: "/search",
  security: "/account/security",
  /** LG-01: the published accessibility statement. Public by design: someone
   *  who cannot get past the sign-in is exactly who needs to read it. No law
   *  currently requires the document; see the `legal` section of
   *  `src/features/marketing/accessibilityStatement.data.tsx`. */
  policiesAccessibility: "/policies/accessibility",
  /** ID-15: the responsible-disclosure policy for security researchers. It
   *  used to live at `security` above, which a member reasonably expects to
   *  be their own account-security hub; the policy is a public document, so
   *  it sits with the other policies. */
  policiesSecurity: "/policies/security",
  sessions: "/account/sessions",
  settings: "/account/settings",
  sexualHealth: "/resources/sexual-health",
  signIn: "/auth/sign-in",
  simulations: "/simulations",
  sober: "/resources/sober",
  solidarity: "/work/solidarity",
  spacesMap: "/spaces-map",
  status: "/system/status",
  story: "/magazine/story",
  storySafety: "/magazine/story-safety",
  storyTomas: "/magazine/story-tomas",
  studio: "/studio",
  studioAlbum: "/studio/album",
  studioArtist: "/studio/artist",
  studioBrowse: "/studio/browse",
  studioCheckout: "/studio/checkout",
  studioCollection: "/studio/collection",
  studioPlaylist: "/studio/playlist",
  studioCredits: "/studio/credits",
  studioDashboard: "/studio/dashboard",
  studioListening: "/studio/listening",
  studioMe: "/studio/me",
  studioPayments: "/studio/payments",
  studioE: "/studio",
  studioLanding: "/studio",
  studioLibrary: "/studio/library",
  studioLiked: "/studio/liked",
  studioLive: "/studio/live",
  studioScene: "/studio/scene",
  studioSearch: "/studio/search",
  studioSet: "/studio/set",
  studioSheetStore: "/studio/sheet-store",
  studioTrack: "/studio/track",
  submitStory: "/magazine/submit-story",
  magazineApplyToWrite: "/magazine/apply-to-write",
  // Subprofiles: the public persona directory + the owner's dashboard. Param
  // routes (/p/:handle, the legacy /members/:slug/:subslug fallback, the
  // editor) are declared in routes.tsx and linked via the helpers below.
  subprofiles: "/subprofiles",
  subprofilesDashboard: "/account/subprofiles",
  /** PRD-48 — one index of every "I submitted a thing and am waiting to hear"
   *  across the platform: partner applications, swap proposals sent, resource
   *  suggestions. Each vertical grew its own intake with its own status
   *  vocabulary and no shared place to read the outcome; this is that place. */
  mySubmissions: "/account/submissions",
  /** Studio purchases: the buyer's own list and downloads, outside the Studio gate (contract 3.6). */
  musicPurchases: "/account/music-purchases",
  topic: "/topic",
  /** DISC-4 — the topics directory (`TopicsDirectoryPage`), distinct from
   *  `topic` above (the singular per-tag feed, `/topic/:tag`). */
  topics: "/topics",
  terms: "/policies/terms",
  transHealthcare: "/resources/trans-healthcare",
  transHub: "/resources/trans-hub",
  /** The public Transparency Report, the document Article VI clause 3 of the
   *  Constitution names. Sits under `/about/governance` alongside the
   *  Constitution and the Code of Conduct because it is a governing document,
   *  and it is public for the same reason they are. */
  transparencyReport: "/about/governance/transparency",
  visas: "/local/visas",
  volunteer: "/about/volunteer",
  postVolunteer: "/about/volunteer/post",
  editVolunteer: "/about/volunteer/opportunity/:slug/edit",
  manageVolunteerApplicants: "/about/volunteer/manage",
  welcome: "/auth/welcome",
  wellbeing: "/resources/wellbeing",
  work: "/account/work",
  workProfile: "/account/work-profile",

  // Additional typed entry points (auth, lifecycle, studio & system states),
  // used by the settings → Simulations panel to launch real member journeys.
  requestInvite: "/auth/request-invite",
  /** ACQ-01: an applicant checks what happened to their request, keyed on
   *  the opaque token shown once at submission (`?token=`). Public: there is
   *  no account behind an applicant. */
  joinRequestStatus: "/auth/request-invite/status",
  /** PRD-306: type an invite code you were given without the link around it.
   *  Codes get read out loud, screenshotted and pasted on their own, and the
   *  only doors in were the full `/auth/invite/:code` link or Google sign-in.
   *  This page normalises what was typed and hands off to that same landing
   *  route, which already owns every valid / expired / used / revoked state.
   *  NOT `/auth/invite`: that path is the MEMBER's send-an-invite page above. */
  enterInviteCode: "/auth/invite-code",
  inviteExpired: "/system/invite-expired",
  verificationNeeded: "/system/verification-needed",
  rsvp: "/rsvp",
  createGathering: "/create-gathering",
  /** Add a month of events from one of your own (`/create-gathering/month`,
   *  optional `?from=<slug>`). Gated through `/create-gathering/*` in
   *  `app/accessRules.ts` and Disallowed in robots.txt through the `/create-gathering`
   *  prefix. */
  addEventMonth: "/create-gathering/month",
  /** A guest community's invite to host a gathering together
   *  (`/collab-invites/:inviteId`), answered by its owners, co-owners and
   *  mods. Gated, and Disallowed in robots.txt. */
  collabInvite: "/collab-invites",
  blockMute: "/safety/block-mute",
  film: "/film",
  cinemaMembership: "/cinema/membership",
  cinemaWatch: "/cinema/watch",
  studioUpload: "/studio/upload",
  studioPayouts: "/studio/payouts",
  studioCalls: "/studio/calls",
  studioSolidarityFund: "/studio/solidarity-fund",
  studioSetSubmission: "/studio/set-submission",
  studioTriage: "/studio/triage",
  studioFlagReview: "/studio/flag-review",
  studioCouncil: "/studio/council",
  studioAbout: "/studio/about",
  studioAccessibility: "/studio/accessibility",
  studioSettings: "/studio/settings",
  // Studio safety: the claimant's copyright claims (`?claim=<id>` focuses
  // one) and the claim form (`?track=<id>`, or `?release=<id>` to pick a
  // track first). Member-gated under /studio/* and de-indexed by robots'
  // `Disallow: /studio`.
  studioClaims: "/studio/claims",
  studioClaimNew: "/studio/claims/new",
  studioTerms: "/studio/terms",
  studioHelp: "/studio/help",
  studioPress: "/studio/press",
  studioPressEdit: "/studio/press/edit",
  studioPressPrint: "/studio/press/print",
  studioPreview: "/studio/preview",
  studioEndCard: "/studio/end-card",
  studioNotifications: "/studio/notifications",
  studioReceipt: "/studio/receipt",
  studioRights: "/studio/rights",
  studioProgram: "/studio/program",
  studioBroadcast: "/studio/broadcast",
  studioWelcome: "/studio/welcome",
  studioWithdrawn: "/studio/withdrawn",
  accountBanned: "/system/account-banned",
  accountSuspended: "/system/account-suspended",
  maintenance: "/system/maintenance",
  offline: "/system/offline",
  pwaPrompt: "/system/pwa-prompt",
  feed: "/feed",
  onboarding: "/auth/onboarding",
  gettingStarted: "/account/getting-started",
  cinemaBrowse: "/cinema/browse",
  cinemaCollections: "/cinema/collections",
  cinemaFilmmaker: "/cinema/filmmakers",
  cinemaCurator: "/cinema/curators",
  cinemaAbout: "/cinema/about",
  cinemaSubmit: "/cinema/submit",
  cinemaShorts: "/cinema/made-here",
  cinemaOpenCalls: "/cinema/open-calls",
  cinemaRights: "/cinema/rights",
  /** One Cinema film page (`LiveCinemaFilmPage`). Granted members only. */
  cinemaFilm: "/cinema/films/:slug",
  /** The watch page for one Cinema film (`LiveCinemaWatchPage`). Granted
   *  members only. */
  cinemaFilmWatch: "/cinema/films/:slug/watch",
  /** One Cinema collection (`LiveCinemaCollectionPage`). Granted members
   *  only. */
  cinemaCollection: "/cinema/collections/:slug",
  /** A filmmaker profile (`LiveCinemaFilmmakerPage`). Granted members only. */
  cinemaFilmmakerProfile: "/cinema/filmmakers/:handle",
  /** A curator profile (`LiveCinemaCuratorPage`). Granted members only. */
  cinemaCuratorProfile: "/cinema/curators/:handle",
  /** The member's own submissions (`LiveCinemaMySubmissionsPage`). Granted
   *  members only. */
  cinemaSubmitMine: "/cinema/submit/mine",
  /** My credits (`LiveCinemaMyCreditsPage`). Any signed-in member, with or
   *  without a Cinema grant. */
  cinemaMyCredits: "/cinema/credits",
} as const;

export type RouteKey = keyof typeof routes;

/** Staff drill-in to a community's mod panel. */
export const adminCommunityMod = (slug: string) =>
  `/admin/communities/${slug}/mod`;
/** One community's admin detail, optionally opened on one of its tabs. */
export const adminCommunityDetail = (slug: string, tab?: string) =>
  tab ? `/admin/communities/${slug}?tab=${tab}` : `/admin/communities/${slug}`;
/** One creator draft's staff preview page. */
export const adminCreatorDraftPath = (kind: string, id: string) =>
  `/admin/creator-drafts/${kind}/${encodeURIComponent(id)}`;
/** One Pulse Live quiz template's builder page. */
export const adminQuizshowTemplatePath = (templateId: string) =>
  `${routes.adminQuizshowTemplates}/${encodeURIComponent(templateId)}`;
/** One event's win badge setup page. */
export const adminQuizshowEventBadgesPath = (eventId: string) =>
  `${routes.adminQuizshowEvents}/${encodeURIComponent(eventId)}/badges`;
/** The creator drafts list, optionally filtered to one kind. */
export const adminCreatorDraftsPath = (kind?: string | null) =>
  kind ? `/admin/creator-drafts?kind=${kind}` : "/admin/creator-drafts";
/** Direct mod-panel access for a community moderator. */
export const modPanel = (slug: string) => `/mod/${slug}`;
/** A community's printable sheet of membership cards. Owner and mod only. */
export const modCardPrint = (slug: string) => `/mod/${slug}/cards/print`;
/** A recipient's personal invite landing — resolves the inviter from the code. */
export const inviteLink = (code: string) => `/auth/invite/${code}`;
/** A forum thread's detail page. */
export const thread = (id: number | string) => `/thread/${id}`;
/** A community topic (hashtag) feed page. Accepts a bare tag or a "#tag". */
export const topicPath = (tag: string) =>
  `/topic/${tag.replace(/^#/, "").toLowerCase()}`;
/** A community's detail page (`/community/:slug`). */
export const communityPath = (slug: string) => `/community/${slug}`;
/** A book club's detail page (`/book-club/:slug`). */
export const bookClubPath = (slug: string) => `/book-club/${slug}`;
/** One post's permalink inside a book club (`/book-club/:slug/post/:postId`). */
export const bookClubPostPath = (slug: string, postId: string) =>
  `${bookClubPath(slug)}/post/${postId}`;

/** The community kind as `routeMap` reads it. Mirrors `CommunityKind` in
 *  `communities.api.ts`; inlined because this shared module must not import
 *  from a feature slice. A missing kind reads as a community. */
type RouteCommunityKind = "community" | "book_club";

/** The detail link for a community or a book club, picked by its kind. */
export function communityHref(target: {
  kind?: RouteCommunityKind | null;
  slug: string;
}): string {
  return target.kind === "book_club"
    ? bookClubPath(target.slug)
    : communityPath(target.slug);
}

/** A post permalink under the prefix that matches the row's kind. */
export function communityPostHref(target: {
  kind?: RouteCommunityKind | null;
  slug: string;
  postId: string;
}): string {
  return target.kind === "book_club"
    ? bookClubPostPath(target.slug, target.postId)
    : `${communityPath(target.slug)}/post/${target.postId}`;
}

/** The directory each kind lives in: `/book-clubs` or `/communities`. */
export function communityDirectoryPath(
  kind?: RouteCommunityKind | null,
): string {
  return kind === "book_club" ? routes.bookClubs : routes.communities;
}
/** One collab invite's response page (`/collab-invites/:inviteId`). */
export const collabInvitePath = (inviteId: string) =>
  `${routes.collabInvite}/${inviteId}`;
/** A business's detail page in the local directory (`/local/directory/:slug`). */
export const businessPath = (slug: string) => `${routes.directory}/${slug}`;

/** The owner editor for one subprofile (`/account/subprofiles/:id/edit`). */
export const subprofileEditPath = (id: string) =>
  `/account/subprofiles/${id}/edit`;
/** Any persona's public page by its handle. */
export const personaPath = (handle: string) => `/p/${handle}`;
/** The persona page's Updates block (Studio v3 persona posts). */
export const personaUpdatesPath = (handle: string) =>
  `${personaPath(handle)}#updates`;
/** The persona editor on the pane that holds the social links. */
export const subprofileLinksEditPath = (id: string) =>
  `${subprofileEditPath(id)}?pane=presence`;
/** Legacy address of a linked persona; only built as a fallback for one with
 *  no handle yet, and redirected to `/p/<handle>` when it has one. */
export const nestedPersonaPath = (ownerSlug: string, slug: string) =>
  `/members/${ownerSlug}/${slug}`;
