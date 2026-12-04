import { describe, expect, it } from "vitest";
import { isRouteOpenToViewer, type RouteViewer } from "../../../app/authGate";
import { routes } from "../../../app/routeMap";
import {
  STAFF_ROLE_IDS,
  type StaffRoleId,
} from "../../../features/admin/staffRoles.registry";
import { visibleAdminNavSections } from "./adminNav.data";

type ViewerRole = "member" | "moderator" | "admin";

const VIEWER_ROLES: ViewerRole[] = ["member", "moderator", "admin"];

/** Every grant set the invariant walks: no grant, then each grant on its own. */
const GRANT_SETS: StaffRoleId[][] = [
  [],
  ...STAFF_ROLE_IDS.map((grant) => [grant]),
];

function offeredPaths(viewer: {
  role: ViewerRole;
  staffRoles: StaffRoleId[];
}): string[] {
  return visibleAdminNavSections(viewer).flatMap((section) =>
    section.items.map((item) => item.to),
  );
}

function isOffered(
  viewer: { role: ViewerRole; staffRoles: StaffRoleId[] },
  path: string,
): boolean {
  return offeredPaths(viewer).includes(path);
}

describe("the admin rail follows the route gate", () => {
  it("offers only links the route gate opens to the viewer", () => {
    for (const role of VIEWER_ROLES) {
      for (const staffRoles of GRANT_SETS) {
        const viewer: RouteViewer = { role, staffRoles };
        for (const section of visibleAdminNavSections({ role, staffRoles })) {
          for (const item of section.items) {
            expect(
              isRouteOpenToViewer(item.to, viewer),
              `${role} holding [${staffRoles.join(", ")}] is offered ${item.to}`,
            ).toBe(true);
          }
        }
      }
    }
  });

  it("keeps Members out of a moderator's rail and Join requests in", () => {
    const moderator = { role: "moderator" as const, staffRoles: [] };
    expect(isOffered(moderator, routes.adminMembers)).toBe(false);
    expect(isOffered(moderator, routes.adminJoinRequests)).toBe(true);
  });

  it("links the members badge at Join requests for a moderator, which is where the bell goes", () => {
    const sections = visibleAdminNavSections({
      role: "moderator",
      staffRoles: [],
    });
    const firstMembersBadgeItem = sections
      .flatMap((section) => section.items)
      .find((item) => item.badge === "members");
    expect(firstMembersBadgeItem?.to).toBe(routes.adminJoinRequests);
  });

  it("offers an admin the Members item", () => {
    const admin = { role: "admin" as const, staffRoles: [] };
    expect(isOffered(admin, routes.adminMembers)).toBe(true);
  });

  it("opens the D8 pages to a moderator with no grants and keeps the admin pages out", () => {
    const moderator = { role: "moderator" as const, staffRoles: [] };
    const openedByD8 = [
      routes.adminListings,
      routes.adminSafeSpaces,
      routes.adminTopics,
      routes.adminCommunityTagRequests,
      routes.adminReadingGroupProposals,
      routes.adminResourceGuides,
      routes.adminGlossary,
    ];
    for (const path of openedByD8) {
      expect(isOffered(moderator, path), path).toBe(true);
    }
    const stillAdminOnly = [
      routes.adminListingNew,
      routes.adminResourceListings,
      routes.adminCommunities,
    ];
    for (const path of stillAdminOnly) {
      expect(isOffered(moderator, path), path).toBe(false);
    }
  });

  it("gives a member holding only directory_moderator listings and safe spaces and nothing admin-only", () => {
    const holder = {
      role: "member" as const,
      staffRoles: ["directory_moderator" as const],
    };
    const sections = visibleAdminNavSections(holder);
    const items = sections.flatMap((section) => section.items);
    const paths = items.map((item) => item.to);
    expect(paths).toContain(routes.adminListings);
    expect(paths).toContain(routes.adminSafeSpaces);
    expect(paths).not.toContain(routes.adminMembers);
    expect(paths).not.toContain(routes.adminListingNew);
    expect(items.some((item) => item.isAdminOnly === true)).toBe(false);
  });

  it("gives a plain member no rail at all", () => {
    expect(visibleAdminNavSections({ role: "member", staffRoles: [] })).toEqual(
      [],
    );
  });
});
