import { describe, expect, it } from "vitest";
import { isRouteOpenToViewer } from "./authGate";
import { routes } from "./routeMap";
import { CULTURAL_PRODUCTION_NAV_TO } from "../shared/components/layout/adminNavPaths";
import type { MemberRole } from "../features/auth/api/auth.api";
import type { StaffRoleId } from "../features/admin/staffRoles.registry";

const ROLES: readonly MemberRole[] = ["member", "moderator", "admin"];

const GRANT_SETS: readonly (readonly StaffRoleId[])[] = [
  [],
  ["music_manager_producer"],
  ["cultural_producer"],
  ["vj_operator"],
  ["magazine_editor"],
  ["magazine_writer"],
  ["partnerships"],
  ["directory_moderator"],
  ["resource_curator"],
  ["communities"],
];

/**
 * Who each route opens for, pinned by hand: the account tiers that open it on
 * their own, and the grants that open it for any tier.
 */
interface PinnedAccess {
  href: string;
  openingRoles: readonly MemberRole[];
  openingGrants: readonly StaffRoleId[];
}

const PINNED_ACCESS: readonly PinnedAccess[] = [
  {
    href: routes.adminLeads,
    openingRoles: ["admin"],
    openingGrants: ["music_manager_producer"],
  },
  {
    href: routes.adminMusicEvents,
    openingRoles: ["admin"],
    openingGrants: ["music_manager_producer"],
  },
  {
    href: routes.adminCulturalProduction,
    openingRoles: ["moderator", "admin"],
    openingGrants: ["cultural_producer", "music_manager_producer"],
  },
  {
    href: CULTURAL_PRODUCTION_NAV_TO,
    openingRoles: ["moderator", "admin"],
    openingGrants: ["cultural_producer", "music_manager_producer"],
  },
  {
    href: routes.adminPartnerApplications,
    openingRoles: ["admin"],
    openingGrants: ["partnerships"],
  },
  {
    href: routes.adminVj,
    openingRoles: ["admin"],
    openingGrants: ["vj_operator"],
  },
  {
    href: routes.magazineEditor,
    openingRoles: ["admin"],
    openingGrants: ["magazine_editor"],
  },
  {
    href: routes.magazineWriter,
    openingRoles: ["admin"],
    openingGrants: ["magazine_writer"],
  },
  {
    href: routes.admin,
    openingRoles: ["admin"],
    openingGrants: [],
  },
  // User decision D8 (2026-12-04): moderators open the directory, resource
  // guide and community queues their backend guards already admit.
  {
    href: routes.adminListings,
    openingRoles: ["moderator", "admin"],
    openingGrants: ["directory_moderator"],
  },
  {
    href: routes.adminSafeSpaces,
    openingRoles: ["moderator", "admin"],
    openingGrants: ["directory_moderator"],
  },
  {
    href: routes.adminResourceGuides,
    openingRoles: ["moderator", "admin"],
    openingGrants: ["resource_curator"],
  },
  {
    href: routes.adminGlossary,
    openingRoles: ["moderator", "admin"],
    openingGrants: ["resource_curator"],
  },
  {
    href: routes.adminCommunityTagRequests,
    openingRoles: ["moderator", "admin"],
    openingGrants: ["communities"],
  },
  {
    href: routes.adminTopics,
    openingRoles: ["moderator", "admin"],
    openingGrants: ["communities"],
  },
  {
    href: routes.adminReadingGroupProposals,
    openingRoles: ["moderator", "admin"],
    openingGrants: ["communities"],
  },
  // Their neighbours keep the admin tier: D8 names only the pages above.
  {
    href: routes.adminListingNew,
    openingRoles: ["admin"],
    openingGrants: [],
  },
  {
    href: routes.adminResourceListings,
    openingRoles: ["admin"],
    openingGrants: ["resource_curator"],
  },
  {
    href: routes.adminResourceSuggestions,
    openingRoles: ["admin"],
    openingGrants: ["resource_curator"],
  },
  {
    href: routes.adminCommunities,
    openingRoles: ["admin"],
    openingGrants: ["communities"],
  },
  {
    href: routes.adminCommunitySpaceRequests,
    openingRoles: ["admin"],
    openingGrants: ["communities"],
  },
];

const CASES = PINNED_ACCESS.flatMap((pinned) =>
  ROLES.flatMap((role) =>
    GRANT_SETS.map((grants) => ({
      href: pinned.href,
      role,
      grants,
      isExpectedOpen:
        pinned.openingRoles.includes(role) ||
        grants.some((grant) => pinned.openingGrants.includes(grant)),
    })),
  ),
);

describe("isRouteOpenToViewer", () => {
  it.each(CASES)(
    "$href for $role holding $grants is open: $isExpectedOpen",
    ({ href, role, grants, isExpectedOpen }) => {
      expect(isRouteOpenToViewer(href, { role, staffRoles: grants })).toBe(
        isExpectedOpen,
      );
    },
  );

  it("opens /admin/listings to a moderator without the grant (D8)", () => {
    expect(
      isRouteOpenToViewer(routes.adminListings, {
        role: "moderator",
        staffRoles: [],
      }),
    ).toBe(true);
  });

  it("treats a non-path href as open", () => {
    expect(
      isRouteOpenToViewer("https://example.com", {
        role: "member",
        staffRoles: [],
      }),
    ).toBe(true);
  });

  it("opens a public path to a member with no grants", () => {
    expect(
      isRouteOpenToViewer(routes.magazine, { role: "member", staffRoles: [] }),
    ).toBe(true);
  });

  it("treats a missing role and missing grants as a plain member", () => {
    expect(
      isRouteOpenToViewer(routes.adminVj, { role: null, staffRoles: null }),
    ).toBe(false);
    expect(
      isRouteOpenToViewer(routes.magazine, {
        role: undefined,
        staffRoles: undefined,
      }),
    ).toBe(true);
  });
});
