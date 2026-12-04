import type { RoleTier } from "../../../app/accessRules";
import type { TeamRole } from "../adminRole";

/**
 * Staff capabilities: every in-page staff check on the platform, named for
 * what it opens, with the account tier it needs.
 *
 * The tier is the route registry's own vocabulary (`RoleTier` in
 * `src/app/accessRules.ts`): "admin" is an admin, "mod" is a moderator or an
 * admin. Each row copies the live rule its screen used before this module,
 * and each sits beside the backend guard it mirrors, so a control is offered
 * only where its API answers. The backend stays the source of truth.
 *
 * Staff grants (`useMyStaffRoles`) are a separate axis: a screen that a grant
 * also opens combines the grant with the capability at its own call site.
 */
export interface StaffCapabilitySpec {
  /** The account tier the capability needs. */
  tier: RoleTier;
  /**
   * Keeps the capability on whenever the role is the demo switcher's
   * simulated one, whatever role it simulates. Only for controls that lead
   * back out of the demo sandbox.
   */
  staysOnWhileSimulated?: true;
}

export const STAFF_CAPABILITIES = {
  // Admin tier.
  /** The admin listing editor link (queue row Edit, claim title link):
   *  the edit route and its PATCH are `@Roles(Admin)`. */
  canEditPlatformListing: { tier: "admin" },
  /** The listing drawer's delegation section: every delegation route is
   *  `@StaffRoles()` plus `@Roles(Admin)`. */
  canDelegateListing: { tier: "admin" },
  /** A typed replacement on an edit suggestion (SEC-143): the Admin-only
   *  listing write. */
  canOverrideEditSuggestion: { tier: "admin" },
  /** The Drafts and Partners views on `/admin/listings`: `@Roles(Admin)`. */
  seesAdminListingViews: { tier: "admin" },
  /** The roster's way to Members, where the member drawer grants early
   *  access. */
  canGrantEarlyAccess: { tier: "admin" },
  /** The platform log's Members category and member rows; the server keeps
   *  a moderator to staff actions. */
  seesMemberLogEntries: { tier: "admin" },
  /** Publish and unpublish a resource guide. */
  canPublishGuide: { tier: "admin" },
  /** Delete film in the Cinema console. */
  canDeleteFilm: { tier: "admin" },
  /** The VJ stop dialog says it stops every operator's show. */
  canStopEveryVjShow: { tier: "admin" },
  /** No reader since the admin rail follows the route gate (R3-18). It once
   *  gated the rail entries whose backend is `@Roles(Admin)` alone (PRD-32's
   *  legal register). */
  seesAdminOnlyRail: { tier: "admin" },
  /** `/admin/overview` (`@Roles(Admin)`) as the rail's badge source. */
  readsAdminOverview: { tier: "admin" },
  /** The admin home (`/admin`, an admin-only route rule) as the place staff
   *  land when they leave a staff screen they cannot use; a moderator lands
   *  on the queues console. */
  opensAdminHome: { tier: "admin" },
  /** The forum's QueerPulse Official byline: the compose switch (thread
   *  create ignores `isOfficial` from a non-admin) and the thread toggle
   *  (`PATCH /admin/forum/threads/:slug/official`, admin only). */
  canUseOfficialByline: { tier: "admin" },
  /** The account menu's demo data toggle, layout switch and role switch.
   *  Stays on in the demo so the viewer can always switch back out. */
  seesMaintainerControls: { tier: "admin", staysOnWhileSimulated: true },

  // Moderator tier.
  /** No reader outside tests since the admin rail follows the route gate
   *  (R3-18): `isRouteOpenToViewer` decides each rail entry and the Overview
   *  link now. It once gated the whole rail (OPS-03). */
  seesFullConsole: { tier: "mod" },
  /** The rail badges behind `@Roles(Moderator, Admin)` queues. */
  readsModeratorQueues: { tier: "mod" },
  /** The Safe Spaces Flags pane: the one place a flagger's identity and free
   *  text are served. */
  canReadSafeSpaceFlags: { tier: "mod" },
  /** A community report's deep link into the platform report queue, where
   *  warn and escalate live. */
  canOpenPlatformReportQueue: { tier: "mod" },
  /** The Studio console's staff tabs beside the curation tabs. */
  seesStudioStaffTabs: { tier: "mod" },
  /** Studio reports and disputes review (spec 7.2). */
  canReviewStudioReports: { tier: "mod" },
  /** The Cinema console's Waiting tab and member access calls. */
  seesCinemaModeratorTabs: { tier: "mod" },
} as const satisfies Record<string, StaffCapabilitySpec>;

export type StaffCapability = keyof typeof STAFF_CAPABILITIES;

/** Every capability answered: a complete map, so a new row is answered
 *  everywhere at once. */
export type StaffCapabilities = Record<StaffCapability, boolean>;

/** The tiers each role holds: an admin holds both. */
const TIERS_HELD: Record<TeamRole, readonly RoleTier[]> = {
  member: [],
  moderator: ["mod"],
  admin: ["mod", "admin"],
};

const CAPABILITY_IDS = Object.keys(STAFF_CAPABILITIES) as StaffCapability[];

/**
 * Answers every capability for a role. `role` is the role the viewer acts
 * as: the account's own in live mode (`null` while signed out counts as a
 * member), the switcher's simulated one in the demo, where
 * `isRoleSimulated` is true.
 */
export function staffCapabilitiesFor({
  role,
  isRoleSimulated,
}: {
  role: TeamRole | null;
  isRoleSimulated: boolean;
}): StaffCapabilities {
  const tiersHeld = TIERS_HELD[role ?? "member"];
  const answers = {} as StaffCapabilities;
  for (const capability of CAPABILITY_IDS) {
    const spec: StaffCapabilitySpec = STAFF_CAPABILITIES[capability];
    answers[capability] =
      tiersHeld.includes(spec.tier) ||
      (isRoleSimulated && spec.staysOnWhileSimulated === true);
  }
  return answers;
}
