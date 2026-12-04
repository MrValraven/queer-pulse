import { readFileSync } from "node:fs";
import { FiClipboard, FiMonitor, FiUsers } from "react-icons/fi";
import { afterEach, describe, expect, it, vi } from "vitest";
import {
  PRERENDER_PATHS,
  QUIET_PUBLIC_PATHS,
  SHARE_CARD_PATHS,
  // @ts-expect-error scripts/publicPaths.mjs is a plain build script with no type declarations
} from "../../scripts/publicPaths.mjs";
import {
  ADMIN_NAV,
  ADMIN_NAV_SECTIONS,
  CULTURAL_PRODUCTION_NAV_TO,
  visibleAdminNavSections,
  type AdminNavItem,
} from "../shared/components/layout/adminNav.data";
import {
  STAFF_ROLE_IDS,
  type StaffRoleId,
} from "../features/admin/staffRoles.registry";
import { adminLeadPath } from "../features/admin/leads/leadPaths";
import { LEAD_LIST_PARAM } from "../features/admin/leads/leadsList.data";
import {
  elevatingCapabilities,
  isComingSoonPath,
  isDemoOnlyNavPath,
  isGatedPath,
  isGuestOnlyPath,
  isRouteOpenToViewer,
  isQuizshowHostingPath,
  isQuizshowStaffPath,
  requiredCapability,
  requiredRole,
} from "./authGate";
import {
  ROUTE_ACCESS_EXPECTATIONS,
  type RouteAccessExpectation,
} from "./routeAccess.expected.data";
import {
  adminQuizshowEventBadgesPath,
  adminQuizshowTemplatePath,
  routes,
} from "./routeMap";

// The one access test over every path. The bespoke `admin*Gate.test.ts` files
// that remain pin each admin nav item's capabilities and rail membership,
// which this table does not assert.

/** Every answer the route gate gives one path, with nothing left out. */
interface GateAnswers {
  isGated: boolean;
  isGuestOnly: boolean;
  role: "admin" | "mod" | null;
  capability: StaffRoleId | null;
  elevating: StaffRoleId[];
  isComingSoon: boolean;
  isQuizshowHosting: boolean;
  isQuizshowStaff: boolean;
  isDemoOnlyNav: boolean;
}

const GATE_ANSWER_FIELDS = [
  "isGated",
  "isGuestOnly",
  "role",
  "capability",
  "elevating",
  "isComingSoon",
  "isQuizshowHosting",
  "isQuizshowStaff",
  "isDemoOnlyNav",
] as const satisfies readonly (keyof GateAnswers)[];

// `isReadableWhileDeactivated` and `isPolicyReacceptanceExempt` are left out
// here: both read lists internal to the gate's hooks, which export no path
// function, and `authGate.test.tsx` covers those hooks.

/** A row's answers, with an absent field read as false, null or empty. */
function expectedGateAnswers(row: RouteAccessExpectation): GateAnswers {
  return {
    isGated: row.isGated ?? false,
    isGuestOnly: row.isGuestOnly ?? false,
    role: row.role ?? null,
    capability: row.capability ?? null,
    elevating: row.elevating ?? [],
    isComingSoon: row.isComingSoon ?? false,
    isQuizshowHosting: row.isQuizshowHosting ?? false,
    isQuizshowStaff: row.isQuizshowStaff ?? false,
    isDemoOnlyNav: row.isDemoOnlyNav ?? false,
  };
}

/** What the gate answers for a path today. Call it with `DEV` stubbed false,
 *  so `isComingSoonPath` answers as it does in a shipped build. */
function actualGateAnswers(path: string): GateAnswers {
  return {
    isGated: isGatedPath(path),
    isGuestOnly: isGuestOnlyPath(path),
    role: requiredRole(path),
    capability: requiredCapability(path),
    elevating: elevatingCapabilities(path),
    isComingSoon: isComingSoonPath(path),
    isQuizshowHosting: isQuizshowHostingPath(path),
    isQuizshowStaff: isQuizshowStaffPath(path),
    isDemoOnlyNav: isDemoOnlyNavPath(path),
  };
}

const quietPublicPaths = QUIET_PUBLIC_PATHS as readonly string[];
const prerenderPaths = PRERENDER_PATHS as readonly string[];
const shareCardPaths = SHARE_CARD_PATHS as readonly string[];

/** The sitemap flags a row carries and the build-script list behind each. */
const SITEMAP_LISTS = [
  { field: "isInSitemap", paths: quietPublicPaths },
  { field: "isPrerendered", paths: prerenderPaths },
  { field: "isShareCard", paths: shareCardPaths },
] as const satisfies readonly {
  field: keyof RouteAccessExpectation;
  paths: readonly string[];
}[];

describe("route access spec", () => {
  afterEach(() => vi.unstubAllEnvs());

  it("gives every spec row the gate answers it records", () => {
    vi.stubEnv("DEV", false);
    const mismatches: string[] = [];
    for (const row of ROUTE_ACCESS_EXPECTATIONS) {
      const expected = expectedGateAnswers(row);
      const actual = actualGateAnswers(row.path);
      for (const field of GATE_ANSWER_FIELDS) {
        const expectedText = JSON.stringify(expected[field]);
        const actualText = JSON.stringify(actual[field]);
        if (expectedText !== actualText) {
          mismatches.push(
            `${row.path} ${field}: expected ${expectedText}, got ${actualText}`,
          );
        }
      }
    }
    expect(mismatches).toEqual([]);
  });

  it("gives every spec row the sitemap flags the build scripts list", () => {
    const mismatches: string[] = [];
    for (const row of ROUTE_ACCESS_EXPECTATIONS) {
      for (const { field, paths } of SITEMAP_LISTS) {
        const isExpected = row[field] ?? false;
        const isListed = paths.includes(row.path);
        if (isExpected !== isListed) {
          mismatches.push(
            `${row.path} ${field}: expected ${String(isExpected)}, got ${String(isListed)}`,
          );
        }
      }
    }
    const rowPaths = new Set(ROUTE_ACCESS_EXPECTATIONS.map((row) => row.path));
    for (const { field, paths } of SITEMAP_LISTS) {
      for (const path of paths) {
        if (!rowPaths.has(path)) mismatches.push(`${path} ${field}: no row`);
      }
    }
    expect(mismatches).toEqual([]);
  });
});

/** One kind of console viewer, as `useAdminNavSections` would describe them. */
interface ConsoleViewer {
  name: string;
  isAdmin: boolean;
  isModerator: boolean;
  grants: readonly StaffRoleId[];
}

const CONSOLE_VIEWERS: readonly ConsoleViewer[] = [
  { name: "admin", isAdmin: true, isModerator: false, grants: [] },
  { name: "moderator", isAdmin: false, isModerator: true, grants: [] },
  ...STAFF_ROLE_IDS.map((grant) => ({
    name: `${grant} holder`,
    isAdmin: false,
    isModerator: false,
    grants: [grant],
  })),
  ...STAFF_ROLE_IDS.map((grant) => ({
    name: `moderator with ${grant}`,
    isAdmin: false,
    isModerator: true,
    grants: [grant],
  })),
];

/** The route an item's `to` opens, with any `?query` or `#hash` dropped. */
function pathOf(to: string): string {
  return to.split(/[?#]/)[0] || "/";
}

/** The account tier one console viewer holds. */
function roleOf(viewer: ConsoleViewer): "member" | "moderator" | "admin" {
  if (viewer.isAdmin) return "admin";
  return viewer.isModerator ? "moderator" : "member";
}

/** The viewer the route gate reads for one console viewer. */
function railViewerOf(viewer: ConsoleViewer) {
  return { role: roleOf(viewer), staffRoles: viewer.grants };
}

/** The rail items one viewer is shown, with Pulse Live visible to everyone. */
function railItems(viewer: ConsoleViewer): AdminNavItem[] {
  return visibleAdminNavSections({
    role: roleOf(viewer),
    staffRoles: viewer.grants,
    visibleFeatures: ["quizshow"],
  }).flatMap((section) => section.items);
}

/** True when the route gate lets this viewer open `path`. */
function isOpenedByGate(viewer: ConsoleViewer, path: string): boolean {
  if (viewer.isAdmin) return true;
  const role = requiredRole(path);
  const isRoleSatisfied =
    role === null ||
    (role === "mod" && viewer.isModerator) ||
    elevatingCapabilities(path).some((grant) => viewer.grants.includes(grant));
  const capability = requiredCapability(path);
  return (
    isRoleSatisfied &&
    (capability === null || viewer.grants.includes(capability))
  );
}

describe("admin rail and route gate", () => {
  it("offers each viewer only links the gate opens for them", () => {
    const bounced: string[] = [];
    for (const viewer of CONSOLE_VIEWERS) {
      for (const item of railItems(viewer)) {
        // The rail follows the gate for every viewer, moderators included:
        // `visibleAdminNavSections` offers an item only when
        // `isRouteOpenToViewer` opens its path, so each offered item must
        // also pass this test's own reading of the gate rules.
        if (!isOpenedByGate(viewer, pathOf(item.to))) {
          bounced.push(`${viewer.name}: ${item.to}`);
        }
      }
    }
    expect(bounced).toEqual([]);
  });

  it("offers a moderator only links that both the rail check and the gate open, D8 pages included", () => {
    const moderator = CONSOLE_VIEWERS.find(
      (viewer) => viewer.name === "moderator",
    );
    if (!moderator) throw new Error("The moderator console viewer is missing");
    const offeredPaths = railItems(moderator).map((item) => pathOf(item.to));
    expect(offeredPaths.length).toBeGreaterThan(0);
    for (const offeredPath of offeredPaths) {
      expect(isRouteOpenToViewer(offeredPath, railViewerOf(moderator))).toBe(
        true,
      );
      expect(isOpenedByGate(moderator, offeredPath)).toBe(true);
    }
    for (const decisionD8Path of [
      routes.adminListings,
      routes.adminSafeSpaces,
      routes.adminCommunityTagRequests,
      routes.adminTopics,
      routes.adminReadingGroupProposals,
      routes.adminResourceGuides,
    ]) {
      expect(offeredPaths).toContain(decisionD8Path);
    }
  });

  it("keeps account-tier pages out of a moderator's rail", () => {
    const moderator = CONSOLE_VIEWERS.find(
      (viewer) => viewer.name === "moderator",
    );
    if (!moderator) throw new Error("The moderator console viewer is missing");
    const offeredPaths = railItems(moderator).map((item) => pathOf(item.to));
    for (const adminTierPath of [routes.adminMembers, routes.adminSettings]) {
      expect(isOpenedByGate(moderator, adminTierPath)).toBe(false);
      expect(offeredPaths).not.toContain(adminTierPath);
    }
  });

  it("offers each grant holder every item that grant opens", () => {
    const missing: string[] = [];
    for (const viewer of CONSOLE_VIEWERS) {
      const shownItems = railItems(viewer);
      for (const grant of viewer.grants) {
        for (const item of ADMIN_NAV) {
          if (!item.capabilities?.includes(grant)) continue;
          if (!shownItems.includes(item)) {
            missing.push(`${viewer.name}: ${item.to}`);
          }
        }
      }
    }
    expect(missing).toEqual([]);
  });
});

/** The rail item whose destination opens `path`, query and hash aside. */
function railItemAt(path: string): AdminNavItem | undefined {
  return ADMIN_NAV.find((item) => pathOf(item.to) === path);
}

/** The editorial section's destinations, in rail order. */
function editorialItems(): AdminNavItem[] {
  return (
    ADMIN_NAV_SECTIONS.find((section) => section.id === "editorial")?.items ??
    []
  );
}

describe("admin rail links and path helpers", () => {
  it("keeps the route constants the spec rows are keyed on", () => {
    expect(routes.adminLeads).toBe("/admin/leads");
    expect(routes.adminCulturalProduction).toBe("/admin/cultural-production");
    expect(routes.adminCulturalGuide).toBe(
      "/admin/cultural-production/guides/:guideId",
    );
    expect(routes.adminPersonaWall).toBe("/admin/personas/wall");
    expect([
      routes.adminVj,
      routes.adminVjScreen,
      routes.adminVjRemote,
    ]).toEqual(["/admin/vj", "/admin/vj/screen", "/admin/vj/remote"]);
  });

  it("builds a lead path with the id encoded", () => {
    expect(adminLeadPath("demo-lead-cave-23")).toBe(
      "/admin/leads/demo-lead-cave-23",
    );
    expect(adminLeadPath("a/b")).toBe("/admin/leads/a%2Fb");
  });

  it("opens Leads on the mine and unassigned view", () => {
    const leadsTo = `${routes.adminLeads}?assignedTo=me_or_unassigned`;
    expect(railItemAt(routes.adminLeads)).toMatchObject({
      labelKey: "shared:adminNav.items.leads",
      to: leadsTo,
      badge: "leads",
      icon: FiUsers,
    });
    expect(
      new URLSearchParams(leadsTo.split("?")[1]).get(
        LEAD_LIST_PARAM.assignedTo,
      ),
    ).toBe("me_or_unassigned");
  });

  it("opens Cultural Production on my tasks", () => {
    expect(CULTURAL_PRODUCTION_NAV_TO).toBe(
      "/admin/cultural-production?tab=tasks&assignedTo=me",
    );
    expect(railItemAt(routes.adminCulturalProduction)).toMatchObject({
      labelKey: "shared:adminNav.items.culturalProduction",
      to: CULTURAL_PRODUCTION_NAV_TO,
      badge: "culturalProduction",
      tone: "warn",
      icon: FiClipboard,
    });
  });

  it("builds the Pulse Live template and badge setup paths with the id encoded", () => {
    expect(adminQuizshowTemplatePath("a/b")).toBe(
      "/admin/quizshow/templates/a%2Fb",
    );
    expect(adminQuizshowEventBadgesPath("a/b")).toBe(
      "/admin/quizshow/events/a%2Fb/badges",
    );
  });

  // The rail files Cinema between Studio discovery and the quiz items, so the
  // quiz items follow the Cinema console, together and in this order.
  it("files Quiz templates, badges and events after Studio discovery and Cinema behind the quizshow feature", () => {
    const items = editorialItems();
    const studioIndex = items.findIndex(
      (item) => item.to === routes.adminStudio,
    );
    const cinemaIndex = items.findIndex(
      (item) => item.to === routes.adminCinema,
    );
    expect(studioIndex).toBeGreaterThanOrEqual(0);
    expect(cinemaIndex).toBe(studioIndex + 1);
    const quizItems = items.slice(cinemaIndex + 1, cinemaIndex + 4);
    expect(quizItems.map((item) => item.to)).toEqual([
      routes.adminQuizshowTemplates,
      routes.adminQuizshowBadges,
      routes.adminQuizshowEvents,
    ]);
    expect(quizItems.map((item) => item.labelKey)).toEqual([
      "shared:adminNav.items.quizTemplates",
      "shared:adminNav.items.quizBadges",
      "shared:adminNav.items.quizEvents",
    ]);
    for (const item of quizItems) {
      expect(item.feature).toBe("quizshow");
      expect(item.capabilities).toBeUndefined();
      expect(item.isAdminOnly).toBeUndefined();
    }
  });

  it("hides the Pulse Live items from staff without Pulse Live access", () => {
    for (const isAdmin of [true, false]) {
      const destinations = visibleAdminNavSections({
        role: isAdmin ? "admin" : "moderator",
        staffRoles: [],
        visibleFeatures: [],
      }).flatMap((section) => section.items.map((item) => item.to));
      expect(destinations).not.toContain(routes.adminQuizshowTemplates);
      expect(destinations).toContain(routes.adminStudio);
    }
  });

  it("labels Studio discovery, VJ and the Directory wall console", () => {
    expect(railItemAt(routes.adminStudio)?.labelKey).toBe(
      "shared:adminNav.items.studio",
    );
    expect(railItemAt(routes.adminVj)).toMatchObject({
      labelKey: "shared:adminNav.items.vj",
      icon: FiMonitor,
    });
    expect(railItemAt(routes.adminPersonaWall)).toMatchObject({
      labelKey: "admin:personaWall.navLabel",
      isAdminOnly: true,
    });
  });

  it("gives a vj_operator-only holder a rail of VJ alone", () => {
    expect(
      visibleAdminNavSections({
        role: "member",
        staffRoles: ["vj_operator"],
      }).flatMap((section) => section.items.map((item) => item.to)),
    ).toEqual([routes.adminVj]);
  });

  it("keeps every admin page, VJ included, out of search engines", () => {
    const robots = readFileSync("public/robots.txt", "utf8");
    expect(robots.match(/^Disallow: \/admin$/gm)).toHaveLength(2);
  });
});
