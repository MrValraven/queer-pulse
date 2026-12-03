import {
  FiActivity,
  FiArchive,
  FiAward,
  FiBarChart2,
  FiBookOpen,
  FiCalendar,
  FiClock,
  FiCheckSquare,
  FiClipboard,
  FiCpu,
  FiDisc,
  FiEdit3,
  FiFeather,
  FiFileText,
  FiFlag,
  FiGlobe,
  FiGrid,
  FiHash,
  FiHeart,
  FiHome,
  FiImage,
  FiInbox,
  FiKey,
  FiLayers,
  FiLayout,
  FiList,
  FiMail,
  FiMap,
  FiMapPin,
  FiMessageSquare,
  FiMonitor,
  FiPenTool,
  FiPhoneCall,
  FiPlusSquare,
  FiFilm,
  FiRadio,
  FiSend,
  FiServer,
  FiSettings,
  FiShield,
  FiSmile,
  FiStar,
  FiTag,
  FiThumbsUp,
  FiTool,
  FiType,
  FiUserCheck,
  FiUserPlus,
  FiUserX,
  FiUsers,
  FiZap,
} from "react-icons/fi";
import type { IconType } from "react-icons";
import {
  elevatingCapabilities,
  requiredCapability,
  requiredRole,
} from "../../../app/authGate";
import { routes } from "../../../app/routeMap";
import { CULTURAL_PRODUCTION_NAV_TO } from "./adminNavPaths";
import type { StaffRoleId } from "../../../features/admin/staffRoles.registry";
import { currentUser } from "../../../features/members/data/demoCurrentUser";

/** Live pending-count source for a nav pill, resolved in AdminSidebar. */
export type AdminNavBadge =
  | "moderation"
  | "members"
  | "partnerships"
  | "verifications"
  | "housingCoops"
  | "listingClaims"
  | "musicEvents"
  | "leads"
  | "culturalProduction";

/** An unlaunched feature whose console pages only some staff can see yet. */
export type AdminNavFeature = "quizshow";

export interface AdminNavItem {
  /** Catalog key for the visible label — resolve with `t()`. */
  labelKey: string;
  to: string;
  icon: IconType;
  end?: boolean;
  /** Which live queue feeds this item's pill; the pill is hidden when its count is 0. */
  badge?: AdminNavBadge;
  /** Pill tone: 'alert' (red) for urgent, 'warn' (amber) for waiting. */
  tone?: "alert" | "warn";
  /**
   * Additive staff grants that reach this destination on their own (OPS-03).
   * Never written by hand: `withGateCapabilities` below reads it from the
   * route gate (`elevatingCapabilities` plus `requiredCapability` in
   * `app/authGate.ts`, which reads `app/accessRules.ts`), so the rail can
   * never offer a link the route gate then bounces. Absent means "account
   * tier only", which is most of the console. A moderator holding none of
   * these grants sees the item only when the gate's `requiredRole` for its
   * path is "mod" (ENG-491).
   */
  capabilities?: StaffRoleId[];
  /**
   * Hide this entry from a moderator (PRD-32). Set it only where the backend
   * controller is `@Roles(Admin)` alone AND the path has no `role: "mod"` rule
   * in `app/accessRules.ts`, so the rail never offers a link the route gate
   * then bounces.
   *
   * Most of the console is already admin-only and carries no flag, because a
   * moderator is bounced by the blanket `/admin/*` match anyway. It matters
   * here because a moderator still sees every account-tier entry, and the
   * legal register is the one entry whose mere presence in a moderator's
   * sidebar says something the register itself is meant to keep narrow. The
   * housing co-ops console carries it too, so its badge query and its link
   * both stay off for a moderator (ENG-491).
   */
  isAdminOnly?: boolean;
  /**
   * The unlaunched feature this destination belongs to. The entry stays hidden
   * unless the viewer can see that feature (`visibleFeatures`), on every
   * branch, admins included, so the rail never offers a page whose backend
   * `@Feature` guard then refuses.
   */
  feature?: AdminNavFeature;
}

export interface AdminNavSection {
  /** Stable key for the open/closed map persisted to localStorage — never
   * derived from the label, so translating a heading cannot lose the state. */
  id: string;
  /** Catalog key for the section heading — resolve with `t()`. */
  labelKey: string;
  /** The heading's mark. It is decoration while the rail is wide and the whole
   * of the heading once the rail is collapsed to icons, where the name is
   * carried by a tooltip instead. */
  icon: IconType;
  /** Whether the section starts open the first time an admin loads the nav.
   * Later visits read the persisted map instead. */
  defaultOpen?: boolean;
  items: AdminNavItem[];
}

/** An item as authored below: everything but its grants, which the gate owns. */
type AuthoredAdminNavItem = Omit<AdminNavItem, "capabilities">;

/** A section as authored below, holding authored items. */
type AuthoredAdminNavSection = Omit<AdminNavSection, "items"> & {
  items: AuthoredAdminNavItem[];
};

/** The route an item's `to` opens, with any `?query` or `#hash` dropped, which
 * is the form every route gate function reads. */
function pathOf(to: string): string {
  return to.split(/[?#]/)[0] || "/";
}

/** The grants that open an item's path, read from the route gate: the grants
 * that elevate into it, then the one grant it demands, if any. */
function gateCapabilities(to: string): StaffRoleId[] {
  const path = pathOf(to);
  const demandedCapability = requiredCapability(path);
  return [
    ...elevatingCapabilities(path),
    ...(demandedCapability ? [demandedCapability] : []),
  ];
}

/** The authored item plus its gate-derived `capabilities`. The field stays
 * absent when no grant opens the path, because `visibleAdminNavSections`
 * reads an absent field as "account tier only". */
function withGateCapabilities(item: AuthoredAdminNavItem): AdminNavItem {
  const capabilities = gateCapabilities(item.to);
  return capabilities.length > 0 ? { ...item, capabilities } : item;
}

/** Sits above the first section, outside any collapsible group: the admin's way
 * home, so it can never end up hidden behind a collapsed heading. */
export const ADMIN_NAV_OVERVIEW: AdminNavItem = withGateCapabilities({
  labelKey: "shared:adminNav.items.overview",
  to: routes.admin,
  icon: FiGrid,
  end: true,
});

// Lives in `adminNavPaths.ts` so entry-side code can read it without pulling
// this whole data file in; re-exported for the existing importers.
export { CULTURAL_PRODUCTION_NAV_TO } from "./adminNavPaths";

/** The rail as authored: labels, icons, order, sections, badges and the
 * `isAdminOnly` and `feature` flags. `ADMIN_NAV_SECTIONS` adds each item's
 * grants from the route gate. */
const AUTHORED_ADMIN_NAV_SECTIONS: AuthoredAdminNavSection[] = [
  {
    id: "trust",
    labelKey: "shared:adminNav.sections.trust",
    icon: FiShield,
    defaultOpen: true,
    items: [
      {
        // PRD-282. Every staff queue on one screen, with how many are waiting
        // and how long the oldest has waited. Filed first in Trust & safety
        // because it answers "does anything have to happen today", which the
        // rest of this rail needed about fifteen page loads to answer.
        //
        // No `badge`. `AdminNavBadge` is a closed union of the six counts
        // `useAdminNavBadges` resolves, and none of them is this endpoint's
        // overdue total. Wiring a seventh would mean mounting `useAdminQueues()`
        // on every admin page, which is up to 30 aggregates per load for a
        // number the rail cannot usefully summarise.
        //
        // `isAdminOnly` stays UNSET on purpose: a moderator and a grant holder
        // are exactly who this screen is for, and the endpoint filters the
        // response body per queue so each sees only their own.
        labelKey: "shared:adminNav.items.queues",
        to: routes.adminQueues,
        icon: FiClock,
      },
      {
        labelKey: "shared:adminNav.items.moderation",
        to: routes.adminModeration,
        icon: FiShield,
        badge: "moderation",
        tone: "alert",
      },
      {
        // PRD-461. Threads members held back for a moderator. The controller is
        // `@Roles(Moderator, Admin)` with an empty `@StaffRoles()`, and the path
        // has a `role: "mod"` rule in `app/accessRules.ts`, so moderators see
        // it and it carries no `capabilities` and no `isAdminOnly`.
        labelKey: "shared:adminNav.items.forumReview",
        to: routes.adminForumReview,
        // N1/M5: distinct from Response templates (FiMessageSquare, same
        // group) and from Intakes (FiInbox, also this group). The row's own
        // actions are a decision, so a check icon reads as "review to
        // approve".
        icon: FiCheckSquare,
      },
      {
        labelKey: "shared:adminNav.items.concerns",
        to: routes.adminConcerns,
        icon: FiFlag,
      },
      {
        // ACQ-03: the intake console — the eleven intake kinds nobody read plus
        // the public contact/partnership inbox. Filed beside Concerns because
        // it is the same job (reading what people sent) and because the two
        // link across: a governance concern shows there as a stub and is
        // triaged here.
        //
        // Deliberately without a `badge`. `AdminNavBadge` is a closed union of
        // the six queues `useAdminNavBadges` resolves, and none of them counts
        // intakes or inquiries; borrowing one would put another queue's number
        // on this link. Widening it into a per-queue registry is OPS-01's job,
        // so this ships honest and unbadged rather than half-building that.
        labelKey: "shared:adminNav.items.intakes",
        to: routes.adminIntakes,
        icon: FiInbox,
      },
      {
        // TS-16: the reason-keyed library a moderator prefills a decision note
        // from. It sits beside the queue that consumes it.
        labelKey: "admin:moderation.templates.navLabel",
        to: routes.adminModResponseTemplates,
        icon: FiMessageSquare,
      },
      {
        // ID-04: the DSAR queue. Filed under Trust & safety rather than
        // People & access: a data-subject request is a statutory obligation
        // with a running clock, the same kind of work as concerns and
        // moderation, not roster administration.
        labelKey: "admin:adminDsar.navLabel",
        to: routes.adminDsar,
        icon: FiFileText,
      },
      {
        // PRD-31: the ban-evasion escalation queue. A community moderator can
        // only be told whether an applicant matches somebody THEIR community
        // banned; escalating is how they ask staff for the cross-community
        // picture, and this is where that question is answered. Filed under
        // Trust & safety beside the queues it comes out of.
        //
        // No `badge`: `AdminNavBadge` is a closed union of the six queues
        // `useAdminNavBadges` resolves, and none of them counts escalations, so
        // any number here would be borrowed from another queue and would lie.
        labelKey: "admin:banEvasionEscalations.navLabel",
        to: routes.adminBanEvasion,
        icon: FiUserX,
      },
      {
        labelKey: "shared:adminNav.items.verifications",
        to: routes.adminVerifications,
        icon: FiUserCheck,
        badge: "verifications",
        tone: "warn",
      },
    ],
  },
  {
    id: "people",
    labelKey: "shared:adminNav.sections.people",
    icon: FiUsers,
    defaultOpen: true,
    items: [
      {
        labelKey: "nav:members",
        to: routes.adminMembers,
        icon: FiUsers,
        badge: "members",
        tone: "warn",
      },
      {
        // The join-request queue. It is also the "pending" tab of Members above,
        // but that page is admin-only while the backend authorizes moderators
        // for the queue itself, so this is the entry a moderator can follow.
        labelKey: "admin:settings.joinRequests.title",
        to: routes.adminJoinRequests,
        icon: FiUserPlus,
        badge: "members",
        tone: "warn",
      },
      {
        labelKey: "shared:adminNav.items.invites",
        to: routes.adminInvites,
        icon: FiMail,
      },
      {
        // The email template library of emails staff send by hand. Beside
        // Invites because it grew out of the invite flow.
        labelKey: "admin:emailTemplates.navLabel",
        to: routes.adminEmailTemplates,
        icon: FiFileText,
      },
      {
        labelKey: "shared:adminNav.items.staff",
        to: routes.adminStaff,
        icon: FiKey,
      },
      {
        // Who holds early access to each unlaunched feature, with revoke.
        // `AdminEarlyAccessController` is `@Roles(Moderator, Admin)` and the
        // path has a `role: "mod"` rule in `app/accessRules.ts`, so moderators
        // and admins both see it: no `capabilities` and no `isAdminOnly`. No
        // `badge`: badges count pending queues, and a roster has nothing
        // waiting on anyone.
        labelKey: "shared:adminNav.items.earlyAccess",
        to: routes.adminEarlyAccess,
        icon: FiZap,
      },
    ],
  },
  {
    id: "communities",
    labelKey: "shared:adminNav.sections.communities",
    icon: FiGlobe,
    items: [
      {
        labelKey: "nav:communities",
        to: routes.adminCommunities,
        icon: FiGlobe,
      },
      {
        labelKey: "shared:adminNav.items.communityTagRequests",
        to: routes.adminCommunityTagRequests,
        icon: FiTag,
      },
      {
        labelKey: "shared:adminNav.items.communitySpaceRequests",
        to: routes.adminCommunitySpaceRequests,
        icon: FiLayers,
      },
      {
        // PRD-462. `HousingModerationGuard` admits Moderator, Admin and the
        // `housing_moderator` grant. The route gate admits the same three, and
        // the rail reads the grant from it.
        labelKey: "shared:adminNav.items.housingGroups",
        to: routes.adminHousingGroups,
        icon: FiHome,
      },
      {
        // OPS-06: `/admin/housing` was registered, backed by live co-op and
        // join-request endpoints, and linked from nowhere. The cross-co-op
        // join-request queue had real people waiting in it, reachable only by
        // typing the URL. Admin-only, like the endpoints behind it, so it
        // carries no `capabilities` grant. `AdminHousingController` is
        // `@Roles(Admin)` alone and `/admin/housing` has no `role: "mod"` rule
        // in `app/accessRules.ts`, hence `isAdminOnly` (ENG-491).
        labelKey: "shared:adminNav.items.housingCoops",
        to: routes.adminHousingCoops,
        icon: FiHome,
        badge: "housingCoops",
        tone: "warn",
        isAdminOnly: true,
      },
      {
        labelKey: "shared:adminNav.items.housingGroupListings",
        to: routes.adminHousingGroupListings,
        icon: FiHome,
        tone: "warn",
      },
      {
        labelKey: "shared:adminNav.items.readingGroupProposals",
        to: routes.adminReadingGroupProposals,
        icon: FiBookOpen,
      },
      {
        // Creator drafts. `@Roles(Admin)` alone on the backend, so no grant
        // reaches it: `isAdminOnly` and zero `capabilities`. The badge stays off on purpose:
        // a draft waits on its creator, and the admin queues rule counts only
        // what waits on staff.
        labelKey: "shared:adminNav.items.creatorDrafts",
        to: routes.adminCreatorDrafts,
        icon: FiEdit3,
        isAdminOnly: true,
      },
      {
        // `AdminMusicEventsController`: Admin or the `music_manager_producer`
        // grant. The route gate elevates the same grant, and the rail reads it
        // from there.
        labelKey: "shared:adminNav.items.musicEvents",
        to: routes.adminMusicEvents,
        icon: FiDisc,
        badge: "musicEvents",
        tone: "warn",
      },
      {
        // `AdminLeadsController`: Admin or the `music_manager_producer`
        // grant. The route gate elevates the same grant, and the rail reads it
        // from there. The pill counts open leads with a follow-up due today or earlier that are
        // the viewer's or nobody's, and the link opens that view. The
        // literal `assignedTo` mirrors `LEAD_LIST_PARAM.assignedTo`; shared
        // layout does not import the leads feature.
        labelKey: "shared:adminNav.items.leads",
        to: `${routes.adminLeads}?assignedTo=me_or_unassigned`,
        icon: FiUsers,
        badge: "leads",
        tone: "warn",
      },
      {
        // `AdminCulturalProductionController`: Moderator or Admin, or the
        // `cultural_producer` or `music_manager_producer` grant. The route gate
        // admits the same, and the rail reads both grants from it. The pill counts the viewer's open tasks due today or
        // earlier, and the link opens that view. The literal query mirrors
        // `CULTURAL_PRODUCTION_PARAM`; shared layout does not import the feature.
        labelKey: "shared:adminNav.items.culturalProduction",
        to: CULTURAL_PRODUCTION_NAV_TO,
        icon: FiClipboard,
        badge: "culturalProduction",
        tone: "warn",
      },
    ],
  },
  {
    id: "directory",
    labelKey: "shared:adminNav.sections.directory",
    icon: FiMapPin,
    items: [
      {
        labelKey: "shared:adminNav.items.safeSpaces",
        to: routes.adminSafeSpaces,
        icon: FiMapPin,
      },
      {
        labelKey: "shared:adminNav.items.topics",
        to: routes.adminTopics,
        icon: FiHash,
      },
      {
        labelKey: "shared:adminNav.items.listings",
        to: routes.adminListings,
        icon: FiFileText,
        // Pending ownership claims. A member claiming a listing as theirs
        // waits on staff, and nothing else in the console said one had come
        // in. The pill counts the claims queue only: submissions in review
        // have their own tabbed counts on the page itself.
        badge: "listingClaims",
        tone: "warn",
        // Exact match only, the same reason the resource-guide console below
        // takes it: the create page sits at `/admin/listings/new`, so prefix
        // matching lit both rows at once while only one was open.
        end: true,
      },
      {
        // Staff authoring a listing for a business that has not joined yet.
        // `POST /admin/listings` carries an empty `@StaffRoles()` alongside
        // `@Roles(Admin)`, so no grant reaches it: hence `isAdminOnly` and
        // no `capabilities`, which together keep a `directory_moderator`
        // holder from being offered a page their POST would be refused from.
        labelKey: "shared:adminNav.items.listingNew",
        to: routes.adminListingNew,
        icon: FiPlusSquare,
        isAdminOnly: true,
      },
      {
        // The Directory wall console. `AdminPersonaWallController` is
        // `@Roles(Admin)` with an empty `@StaffRoles()`, so no grant reaches
        // it: hence `isAdminOnly` and no `capabilities`.
        labelKey: "admin:personaWall.navLabel",
        to: routes.adminPersonaWall,
        icon: FiLayout,
        isAdminOnly: true,
      },
      {
        labelKey: "shared:adminNav.items.housingListings",
        to: routes.adminHousingListings,
        icon: FiHome,
      },
      {
        labelKey: "shared:adminNav.items.landlords",
        to: routes.adminLandlords,
        icon: FiKey,
      },
      {
        labelKey: "shared:adminNav.items.resourceGuides",
        to: routes.adminResourceGuides,
        // Exact match only. The glossary below sits at
        // `/admin/resource-guides/glossary`, so prefix matching lit both rows
        // at once while only one console was open. The guide console has no
        // child routes of its own, so nothing else needs the loose match.
        end: true,
        icon: FiBookOpen,
      },
      // PRD-264: the glossary console. Its route is nested under
      // `adminResourceGuides` on purpose, so it inherits that path's
      // `resource_curator` rule in the route gate (`app/accessRules.ts`, read
      // through `app/authGate.ts`), and the rail derives the same grant from
      // there. A top-level `/admin/glossary` would
      // fall through to the blanket admin-only rule and lock out exactly the
      // curators the backend guard admits.
      {
        labelKey: "shared:adminNav.items.glossary",
        to: routes.adminGlossary,
        icon: FiType,
      },
      {
        labelKey: "shared:adminNav.items.resourceListings",
        to: routes.adminResourceListings,
        icon: FiPhoneCall,
      },
      {
        labelKey: "shared:adminNav.items.resourceSuggestions",
        to: routes.adminResourceSuggestions,
        icon: FiMessageSquare,
      },
    ],
  },
  {
    id: "editorial",
    labelKey: "shared:adminNav.sections.editorial",
    icon: FiFeather,
    items: [
      {
        labelKey: "shared:adminNav.items.magazineSubmissions",
        to: routes.adminMagazineSubmissions,
        icon: FiEdit3,
      },
      {
        labelKey: "shared:adminNav.items.writerApplications",
        to: routes.adminWriterApplications,
        icon: FiFeather,
      },
      {
        labelKey: "shared:adminNav.items.commissionInterests",
        to: routes.adminCommissionInterests,
        icon: FiFeather,
      },
      {
        labelKey: "shared:adminNav.items.guideFeedback",
        to: routes.adminGuideFeedback,
        icon: FiThumbsUp,
      },
      {
        // Studio discovery (/admin/studio): the featured release, the two
        // shelves, the scenes and the artist spotlight on Studio home. The
        // three curation controllers admit the `music_manager_producer`
        // grant, and moderators keep the item because the gate's
        // `requiredRole` for the path is "mod". It carries no `isAdminOnly`.
        labelKey: "shared:adminNav.items.studio",
        to: routes.adminStudio,
        icon: FiRadio,
      },
      {
        // The Cinema console (/admin/cinema): films, collections, programme,
        // open calls, submissions and the Waiting queue. The Maintainer guard
        // (`@Roles(Moderator, Admin)` plus `@StaffRoles('editorial')`) admits
        // moderators and admins with the `editorial` grant, so the item
        // carries no `isAdminOnly` and moderators keep it because the gate's
        // `requiredRole` for the path is "mod". No badge: the `AdminNavBadge`
        // union is closed, and the console's tab counts carry the numbers.
        labelKey: "shared:adminNav.items.cinema",
        to: routes.adminCinema,
        icon: FiFilm,
      },
      {
        // Pulse Live quiz templates (/admin/quizshow/templates).
        // `AdminQuizshowTemplatesController` is `@Roles(Moderator, Admin)`
        // plus `@Feature('quizshow')`, so the item carries no `capabilities`
        // and no `isAdminOnly`, and `feature` hides it from staff without
        // Pulse Live access.
        labelKey: "shared:adminNav.items.quizTemplates",
        to: routes.adminQuizshowTemplates,
        icon: FiLayers,
        feature: "quizshow",
      },
      {
        // Pulse Live win badges (/admin/quizshow/badges): the badge library.
        // The badge controller is `@Roles(Moderator, Admin)` plus
        // `@Feature('quizshow')`, so the item carries no `capabilities` and no
        // `isAdminOnly`.
        labelKey: "shared:adminNav.items.quizBadges",
        to: routes.adminQuizshowBadges,
        icon: FiAward,
        feature: "quizshow",
      },
      {
        // Pulse Live events (/admin/quizshow/events): the events that can
        // carry win badges. Same guard as the badge library,
        // `@Roles(Moderator, Admin)` plus `@Feature('quizshow')`, with no
        // `capabilities` and no `isAdminOnly`.
        labelKey: "shared:adminNav.items.quizEvents",
        to: routes.adminQuizshowEvents,
        icon: FiCalendar,
        feature: "quizshow",
      },
    ],
  },
  {
    id: "partners",
    labelKey: "shared:adminNav.sections.partners",
    icon: FiHeart,
    items: [
      {
        labelKey: "shared:adminNav.items.partnerships",
        to: routes.adminPartnerApplications,
        icon: FiInbox,
        badge: "partnerships",
        tone: "warn",
      },
      {
        labelKey: "shared:adminNav.items.orgTiers",
        to: routes.adminOrgTiers,
        icon: FiLayers,
      },
      {
        labelKey: "community:changemakers.admin.navLabel",
        to: routes.adminChangemakers,
        icon: FiHeart,
      },
      {
        labelKey: "shared:adminNav.items.changemakerNominations",
        to: routes.adminChangemakerNominations,
        icon: FiUserPlus,
      },
      {
        labelKey: "shared:adminNav.items.ambassadors",
        to: routes.adminAmbassadors,
        icon: FiStar,
      },
    ],
  },
  {
    id: "site",
    labelKey: "shared:adminNav.sections.site",
    icon: FiLayout,
    items: [
      {
        labelKey: "shared:adminNav.items.landing",
        to: routes.adminLanding,
        icon: FiHome,
      },
      {
        labelKey: "shared:adminNav.items.roadmap",
        to: routes.adminRoadmap,
        icon: FiMap,
      },
    ],
  },
  {
    id: "marketing",
    labelKey: "shared:adminNav.sections.marketing",
    icon: FiSend,
    items: [
      {
        labelKey: "shared:adminNav.items.marketingMessages",
        to: routes.adminMarketingMessages,
        icon: FiMessageSquare,
      },
      {
        labelKey: "shared:adminNav.items.pressKit",
        to: routes.adminPressKit,
        icon: FiRadio,
      },
      {
        labelKey: "shared:adminNav.items.marketingVideos",
        to: routes.adminMarketingVideos,
        icon: FiFilm,
      },
      {
        labelKey: "shared:adminNav.items.logoConcepts",
        to: routes.adminLogoConcepts,
        icon: FiPenTool,
      },
    ],
  },
  {
    id: "platform",
    labelKey: "shared:adminNav.sections.platform",
    icon: FiServer,
    items: [
      {
        labelKey: "shared:adminNav.items.governance",
        to: routes.adminGovernance,
        icon: FiAward,
      },
      {
        // Visible to moderators: `PlatformLogController` admits them and
        // returns staff actions only, and `routes.adminLog` has a
        // `role: "mod"` rule in `app/accessRules.ts`.
        labelKey: "admin:platformLog.navLabel",
        to: routes.adminLog,
        icon: FiList,
      },
      {
        // PRD-32: the legal and government request register. Filed under
        // Platform beside Governance rather than under Trust & safety: what it
        // feeds is the public Transparency Report, and a register of state
        // demands is not operational moderation work.
        //
        // `isAdminOnly` because `AdminLegalRequestsController` is
        // `@Roles(Admin)` alone. Every row names a state body, a jurisdiction
        // and a number of members it came for, and the moderation rota is a
        // much wider group than the people who should read a police file.
        labelKey: "admin:legalRequests.navLabel",
        to: routes.adminLegalRequests,
        icon: FiArchive,
        isAdminOnly: true,
      },
      {
        labelKey: "shared:adminNav.items.reports",
        to: routes.adminReports,
        icon: FiBarChart2,
      },
      {
        // `AdminFeatureUsageController` is `@Roles(Admin)` plus
        // `@StaffRoles('product_manager')`, and `routes.adminFeatureUsage` is
        // has no `role: "mod"` rule in `app/accessRules.ts`. The grant
        // replaces the old `isAdminOnly` flag: a moderator without
        // `product_manager` is still kept off the link by the capability
        // filter in `visibleAdminNavSections`, while `isAdminOnly` would also
        // have hidden it from the grant holder it now exists for.
        labelKey: "shared:adminNav.items.featureUsage",
        to: routes.adminFeatureUsage,
        icon: FiBarChart2,
      },
      {
        // SUS-05: confirmed volunteer sessions and hours. Filed beside Reports
        // because it is the same job: figures the team can put in front of a
        // partner or a funder.
        //
        // Deliberately without a `badge`. `AdminNavBadge` is a closed union of
        // live PENDING counts, and this is a report, not a queue: nothing here
        // is waiting on anybody, so any number on this link would be borrowed
        // from another queue and would lie.
        //
        // No `capabilities` either. `GET /admin/volunteering/hours` is
        // `@Roles(Moderator, Admin)` with no `@StaffRoles(...)` union, because
        // no grant in `staff-roles.registry.ts` covers volunteering. The
        // moderator half is its `role: "mod"` rule in `app/accessRules.ts`.
        labelKey: "shared:adminNav.items.volunteerHours",
        to: routes.adminVolunteerHours,
        icon: FiClock,
      },
      {
        // ID-16 — the status-incident desk. Filed under Platform next to
        // Reports: it is operations work, and what it publishes is read by
        // people with no session at all.
        labelKey: "system:statusAdmin.navLabel",
        to: routes.adminStatusIncidents,
        icon: FiActivity,
      },
      {
        // No `capabilities` and no `isAdminOnly`: the tools run in the
        // browser with no backend call, so any moderator or admin may use
        // them. `visibleAdminNavSections` keeps this link for moderators and
        // hides it from grant-only members, whose route is refused by the gate.
        labelKey: "shared:adminNav.items.utilities",
        to: routes.adminUtilities,
        icon: FiTool,
      },
      {
        labelKey: "shared:adminNav.items.systemAccounts",
        to: routes.adminBots,
        icon: FiCpu,
      },
      {
        // PRD-372: speaking as QueerPulse in members' official threads. The
        // backend controller is `@Roles(Admin)` alone (product decision: never
        // Moderators), so a moderator's rail must not offer it.
        labelKey: "shared:adminNav.items.officialMessages",
        to: routes.adminOfficialMessages,
        icon: FiRadio,
        isAdminOnly: true,
      },
      {
        labelKey: "shared:adminNav.items.media",
        to: routes.adminMedia,
        icon: FiImage,
      },
      {
        // The backend controller is `@Roles(Admin)` alone, so a moderator's
        // rail must not offer it.
        labelKey: "shared:adminNav.items.stickerPacks",
        to: routes.adminStickerPacks,
        icon: FiSmile,
        isAdminOnly: true,
      },
      {
        // The VJ library and its live screen and remote. `AdminVjController`,
        // the `/vj` socket and the VJ uploads admit Admin or the `vj_operator`
        // grant. The route gate elevates the same grant, and the rail reads it
        // from there. A moderator sees it only by holding the grant, because
        // the gate's `requiredRole` for the path is "admin"; a grant-only
        // holder sees this item and nothing else.
        labelKey: "shared:adminNav.items.vj",
        to: routes.adminVj,
        icon: FiMonitor,
      },
      {
        labelKey: "admin:settings.breadcrumb",
        to: routes.adminSettings,
        icon: FiSettings,
      },
    ],
  },
];

/** The rail with each authored item's grants read from the route gate. */
export const ADMIN_NAV_SECTIONS: AdminNavSection[] =
  AUTHORED_ADMIN_NAV_SECTIONS.map((section) => ({
    ...section,
    items: section.items.map(withGateCapabilities),
  }));

/**
 * True when a moderator without the grant can open this capability-gated
 * item (ENG-491): the route gate's `requiredRole` for its path is "mod",
 * which holds exactly when the path sits in the gate's moderator-accessible
 * admin list. For capability-gated items a moderator's rail therefore reads
 * the route gate, so every such link it offers opens; account-tier items
 * follow `isAdminOnly` alone. A path belongs in that gate list only when the
 * controller's role guard names Moderator too. The backend guards behind the
 * items it admits today:
 *   queues: `AdminQueuesController`, `@Roles(Moderator, Admin)`.
 *   housing groups, housing-group listings, housing listings:
 *     `HousingModerationGuard` (Moderator, Admin or `housing_moderator`).
 *   studio discovery: `@Roles(Moderator, Admin)` + `music_manager_producer` on curation, scenes and spotlight; the path has a `role: "mod"` rule in `app/accessRules.ts`.
 *   cultural production: @Roles(Moderator, Admin) + cultural_producer or music_manager_producer; the path has a `role: "mod"` rule in `app/accessRules.ts`.
 *   cinema console: the Maintainer guard, `@Roles(Moderator, Admin)` + `@StaffRoles('editorial')`; the path has a `role: "mod"` rule in `app/accessRules.ts`.
 *
 * Held out for now. Each backend admits moderators, but the route gate
 * bounces a moderator without the grant, so the rail hides them too. Widening
 * the gate is the user's decision:
 *   community tag requests: `@Roles(Moderator, Admin)` + `communities`.
 *   reading-group proposals: `@Roles(Moderator, Admin)` + `communities`.
 *   topics: `@Roles(Moderator, Admin)` + `communities`.
 *   safe spaces: `@Roles(Moderator, Admin)` + `directory_moderator`.
 *   listings: `@Roles(Moderator, Admin)` + `directory_moderator`.
 *   resource guides: `@Roles(Moderator, Admin)` + `resource_curator`.
 *   glossary: `@Roles(Moderator, Admin)` + `resource_curator`.
 * Every other `capabilities` entry sits behind `@Roles(Admin)` plus its grant,
 * so a moderator reaches it only by holding that grant. VJ is one of them:
 * `@Roles(Admin)` + `vj_operator`.
 */
function isModeratorAdmitted(item: AdminNavItem): boolean {
  return requiredRole(pathOf(item.to)) === "mod";
}

/** True when one of the viewer's grants opens this item. */
function holdsItemGrant(
  item: AdminNavItem,
  staffRoles: readonly StaffRoleId[],
): boolean {
  return (item.capabilities ?? []).some((capability) =>
    staffRoles.includes(capability),
  );
}

/**
 * The rail as one viewer should see it.
 *
 * An admin sees everything. A moderator sees the account-tier rail minus the
 * `isAdminOnly` entries, and a capability-gated entry only when both its
 * backend and the route gate admit moderators (`isModeratorAdmitted`) or
 * they hold one of its grants. A
 * member who is in the console only because they hold an additive staff grant
 * sees the items that grant opens and nothing else, so the console shows
 * exactly the job they were handed.
 */
export function visibleAdminNavSections(options: {
  /** True for a viewer who sees the whole console: admin, moderator, or demo. */
  isFullConsole: boolean;
  /** True for an admin (or demo). A moderator sees the rail MINUS the
   *  `isAdminOnly` entries and the grant-only ones they hold no grant for,
   *  whose backends refuse them outright. */
  isAdmin: boolean;
  staffRoles: readonly StaffRoleId[];
  /** The unlaunched features this viewer can see. An item whose `feature` is
   *  missing here is dropped on every branch, admins included. */
  visibleFeatures?: readonly AdminNavFeature[];
}): AdminNavSection[] {
  const { staffRoles } = options;
  const visibleFeatures = options.visibleFeatures ?? [];
  const featureSections = sectionsWithVisibleFeatures(visibleFeatures);
  if (options.isFullConsole) {
    if (options.isAdmin) return featureSections;
    return featureSections
      .map((section) => ({
        ...section,
        items: section.items.filter(
          (item) =>
            !item.isAdminOnly &&
            (!item.capabilities ||
              isModeratorAdmitted(item) ||
              holdsItemGrant(item, staffRoles)),
        ),
      }))
      .filter((section) => section.items.length > 0);
  }
  return featureSections
    .map((section) => ({
      ...section,
      items: section.items.filter(
        (item) => !item.isAdminOnly && holdsItemGrant(item, staffRoles),
      ),
    }))
    .filter((section) => section.items.length > 0);
}

/** The rail minus every item whose unlaunched feature the viewer cannot see.
 *  Returns `ADMIN_NAV_SECTIONS` itself when nothing is dropped, so an admin's
 *  rail keeps its identity across renders. */
function sectionsWithVisibleFeatures(
  visibleFeatures: readonly AdminNavFeature[],
): AdminNavSection[] {
  const isItemVisible = (item: AdminNavItem) =>
    !item.feature || visibleFeatures.includes(item.feature);
  const hasHiddenItem = ADMIN_NAV_SECTIONS.some(
    (section) => !section.items.every(isItemVisible),
  );
  if (!hasHiddenItem) return ADMIN_NAV_SECTIONS;
  return ADMIN_NAV_SECTIONS.map((section) => ({
    ...section,
    items: section.items.filter(isItemVisible),
  })).filter((section) => section.items.length > 0);
}

/** Every admin destination as one flat list, for callers that only care that a
 * link exists rather than where it is filed. */
export const ADMIN_NAV: AdminNavItem[] = [
  ADMIN_NAV_OVERVIEW,
  ...ADMIN_NAV_SECTIONS.flatMap((section) => section.items),
];

export interface StewardedCommunity {
  initials: string;
  name: string;
  meta: string;
  /** Avatar tint as inline rgba pair (bg alpha / text). */
  tintBg: string;
  tintFg: string;
}

/** Communities the signed-in admin moderates — shown in the role switcher. */
export const STEWARDED: StewardedCommunity[] = [
  {
    initials: "TR",
    name: "Trans & Friends",
    meta: "Moderator · 1,204 members",
    tintBg: "rgba(var(--jade-rgb),.22)",
    tintFg: "var(--jade)",
  },
  {
    initials: "QC",
    name: "Queer Creatives",
    meta: "Moderator · 842 members",
    tintBg: "rgba(var(--violet-rgb),.22)",
    tintFg: "var(--violet)",
  },
];

/**
 * The DEMO admin persona. Every field here comes from the mock member registry,
 * so NO live code path may read it: rendering one puts a fictional member's name
 * or monogram in a real admin's console. Demo-only surfaces, and branches
 * already guarded by the demo flag, are the only legitimate readers.
 *
 * For anything a live session can also reach, use `useAccountIdentity`
 * (`shared/components/layout/useAccountIdentity.ts`): it resolves the real
 * signed-in member and returns this persona ONLY in demo mode.
 *
 * It used to carry `name` and an invented `role` ("Trust & Safety lead") that
 * the sidebar's account button rendered verbatim, so a real signed-in admin was
 * shown the mock persona's name and a job title with no backend counterpart.
 * Those fields are gone. `AdminRoleSwitcher` then leaked `initials` the same
 * way, through a "no profile loaded" fallback on its live branch; it now reads
 * `useAccountIdentity` and draws a neutral mark when there is no identity yet.
 *
 * `AdminDashboardPage` was the third leak and the loudest one: the console's
 * very first line greeted every real admin as the fixture persona (DES-160).
 * It reads `useAccountIdentity` now, and falls back to
 * `admin:dashboard.titleNameless` while the profile is still loading, so the
 * greeting is either the right name or no name at all.
 *
 * One reader that is NOT demo-guarded remains, and should move to
 * `useAccountIdentity` with name-less copy the same way: `AdminMemberModals`
 * (the "send as" option in `admin:members.message.sendAsSelf`). Do not add
 * more.
 */
export const ADMIN_PROFILE = {
  initials: currentUser.initials,
  firstName: currentUser.first,
};
