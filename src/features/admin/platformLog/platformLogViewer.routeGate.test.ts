import { describe, expect, it } from "vitest";
import { isRouteOpenToViewer } from "../../../app/authGate";
import { routes } from "../../../app/routeMap";
import type { TeamRole } from "../adminRole";
import { STAFF_ROLE_IDS } from "../staffRoles.registry";
import {
  canViewerOpenRoute,
  type PlatformLogViewer,
} from "./platformLogViewer";

function viewerOf(
  role: TeamRole,
  staffRoles: readonly string[] = [],
): PlatformLogViewer {
  return { role, staffRoles, memberId: null };
}

/**
 * A single-source refactor: the platform log used to carry its own copy of the
 * gate, and now asks `isRouteOpenToViewer`. No case here fails on the old copy,
 * which already agreed with the gate; they pin the agreement from now on.
 */
describe("platform log subject links follow the route gate", () => {
  it("keeps Join requests and drops Members for a moderator", () => {
    const moderator = viewerOf("moderator");
    expect(canViewerOpenRoute(routes.adminJoinRequests, moderator)).toBe(true);
    expect(canViewerOpenRoute(routes.adminMembers, moderator)).toBe(false);
  });

  it("keeps Listings for a moderator (D8)", () => {
    expect(
      canViewerOpenRoute(routes.adminListings, viewerOf("moderator")),
    ).toBe(true);
  });

  it("keeps every link for an admin", () => {
    const admin = viewerOf("admin", [...STAFF_ROLE_IDS]);
    expect(canViewerOpenRoute(routes.adminMembers, admin)).toBe(true);
    expect(canViewerOpenRoute(routes.adminJoinRequests, admin)).toBe(true);
    expect(canViewerOpenRoute(routes.adminListings, admin)).toBe(true);
  });

  it("answers exactly what the route gate answers, query strings included", () => {
    const routesToCheck = [
      routes.adminMembers,
      routes.adminJoinRequests,
      routes.adminListings,
      `${routes.adminMembers}?q=alex`,
      routes.admin,
    ];
    const roles: TeamRole[] = ["member", "moderator", "admin"];
    for (const role of roles) {
      for (const route of routesToCheck) {
        expect(
          canViewerOpenRoute(route, viewerOf(role)),
          `${role} on ${route}`,
        ).toBe(isRouteOpenToViewer(route, { role, staffRoles: [] }));
      }
    }
  });
});
