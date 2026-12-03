import { readFileSync } from "node:fs";
import type { ReactNode } from "react";
import { createRoutesFromChildren, type RouteObject } from "react-router-dom";
import { afterAll, beforeAll, describe, expect, it, vi } from "vitest";
import { modPanelRoutes } from "../features/admin/routes.mod";
import { adminRoutes } from "../features/admin/routes";
import { authRoutes } from "../features/auth/routes";
import { cardRoutes } from "../features/cards/routes";
import { cinemaRoutes } from "../features/cinema/routes";
import { communitiesRoutes } from "../features/communities/routes";
import { communityRoutes } from "../features/community/routes";
import { connectRoutes } from "../features/connect/routes";
import { cultureRoutes } from "../features/culture/routes";
import { economyRoutes } from "../features/economy/routes";
import { feedRoutes } from "../features/feed/routes";
import { forumRoutes } from "../features/forum/routes";
import { gatheringRoutes } from "../features/gatherings/routes";
import { goTogetherRoutes } from "../features/goTogether/routes";
import { governanceRoutes } from "../features/governance/routes";
import { magazineRoutes } from "../features/magazine/routes";
import { marketingRoutes } from "../features/marketing/routes";
import { memberRoutes } from "../features/members/routes";
import { messagesRoutes } from "../features/messages/routes";
import { myEventsRoutes } from "../features/myevents/routes";
import { notificationsRoutes } from "../features/notifications/routes";
import { onboardingRoutes } from "../features/onboarding/routes";
import { quizshowRoutes } from "../features/quizshow/routes";
import { resourceRoutes } from "../features/resources/routes";
import { safetyRoutes } from "../features/safety/routes";
import { settingsRoutes } from "../features/settings/routes";
import { simulationRoutes } from "../features/simulations/routes";
import { studioRoutes } from "../features/studio/routes";
import { subprofileRoutes } from "../features/subprofiles/routes";
import { systemRoutes } from "../features/system/routes";
import { topicRoutes } from "../features/topics/routes";
import { ACCESS_RULES, matchesAccessPattern } from "./accessRules";
import { DELIBERATELY_PUBLIC_PATHS } from "./publicPaths.expected.data";
import { routes } from "./routeMap";
import { LEGACY_REDIRECTS } from "./routes.redirects.data";

// Every mounted path carries a deliberate access decision. The gate is a
// denylist, so a page that no rule matches is public by default. This spec
// makes that default a written choice: each mounted path is matched by an
// `ACCESS_RULES` rule or listed in `publicPaths.expected.data.ts` with the
// reason it is public.
//
// The paths come from the route tables the app mounts, called the way
// `routes.tsx`, `RestRoutes.tsx` and the section components call them, with
// every demo and access state each table branches on. `DEV` is stubbed false,
// so the dev-only sandbox tables answer as they do in a shipped build. Only
// the legacy-table redirects (`routes.redirects.data.ts`) are left out: they
// render only the hop, and the gate then decides the page they land on. The
// two alias redirects in `routes.tsx` are collected, since a rule decides
// them. The first case reads `routes.tsx`
// and `RestRoutes.tsx` so a new table, section or outer route cannot slip past
// this collection.

/** The tables `RestRoutes.tsx` mounts that take no arguments. */
const REST_ROUTE_TABLES: readonly (() => ReactNode)[] = [
  feedRoutes,
  memberRoutes,
  subprofileRoutes,
  cardRoutes,
  connectRoutes,
  myEventsRoutes,
  communityRoutes,
  messagesRoutes,
  notificationsRoutes,
  communitiesRoutes,
  quizshowRoutes,
  goTogetherRoutes,
  topicRoutes,
  marketingRoutes,
  governanceRoutes,
  resourceRoutes,
  safetyRoutes,
  authRoutes,
  onboardingRoutes,
  economyRoutes,
  forumRoutes,
  settingsRoutes,
  systemRoutes,
  simulationRoutes,
  modPanelRoutes,
];

/** The tables `RestRoutes.tsx` mounts with the demo-mode flag. */
const REST_DEMO_MODE_ROUTE_TABLES: readonly ((
  demoMode: boolean,
) => ReactNode)[] = [gatheringRoutes];

/** The tables the outer table in `routes.tsx` mounts with the demo-mode flag. */
const OUTER_DEMO_MODE_ROUTE_TABLES: readonly ((
  demoMode: boolean,
) => ReactNode)[] = [cultureRoutes];

/** The exact page paths the outer table in `routes.tsx` mounts itself. */
const OUTER_STATIC_PATHS: readonly string[] = [routes.homepage];

/** The alias redirects the outer table mounts beside the legacy redirects.
 *  They are collected as mounted paths, and an access rule decides them. */
const OUTER_ALIAS_REDIRECT_PATHS: readonly string[] = [
  routes.businessDirectory,
  routes.spacesMap,
];

const BOOLEAN_CASES = [true, false] as const;

/** One demo and access state a gated section table branches on. */
interface SectionAccessState {
  demoMode: boolean;
  hasAccess: boolean;
  isAccessPending: boolean;
}

/** Every combination of demo mode, access and a pending access read. */
function sectionAccessStates(): SectionAccessState[] {
  return BOOLEAN_CASES.flatMap((demoMode) =>
    BOOLEAN_CASES.flatMap((hasAccess) =>
      BOOLEAN_CASES.map((isAccessPending) => ({
        demoMode,
        hasAccess,
        isAccessPending,
      })),
    ),
  );
}

function cinemaTables(): ReactNode[] {
  return sectionAccessStates().map((state) =>
    cinemaRoutes({
      demoMode: state.demoMode,
      hasCinemaAccess: state.hasAccess,
      isCinemaAccessPending: state.isAccessPending,
    }),
  );
}

/** A lazy section the outer table mounts under `prefix/*`. */
interface SectionMount {
  /** The section component `routes.tsx` renders for the mount. */
  componentName: string;
  /** The prefix its `SectionRoutes` keeps. */
  prefix: string;
  /** The section's table in every state it branches on. */
  tables: () => ReactNode[];
}

const SECTION_MOUNTS: readonly SectionMount[] = [
  {
    componentName: "StudioSectionRoutes",
    prefix: routes.studio,
    tables: () =>
      sectionAccessStates().map((state) =>
        studioRoutes({
          demoMode: state.demoMode,
          hasStudioAccess: state.hasAccess,
          isStudioAccessPending: state.isAccessPending,
        }),
      ),
  },
  {
    componentName: "AdminSectionRoutes",
    prefix: routes.admin,
    tables: () => [adminRoutes()],
  },
  {
    componentName: "CinemaSectionRoutes",
    prefix: routes.cinema,
    tables: cinemaTables,
  },
  {
    componentName: "FilmSectionRoutes",
    prefix: routes.film,
    tables: cinemaTables,
  },
  {
    componentName: "MagazineSectionRoutes",
    prefix: routes.magazine,
    tables: () => [magazineRoutes()],
  },
];

/** Every path a route tree names, with relative child paths joined on. */
function collectRoutePaths(
  routeObjects: readonly RouteObject[],
  parentPath: string,
  collectedPaths: string[],
): void {
  for (const routeObject of routeObjects) {
    let fullPath = parentPath;
    if (routeObject.path !== undefined) {
      fullPath = routeObject.path.startsWith("/")
        ? routeObject.path
        : `${parentPath.replace(/\/$/, "")}/${routeObject.path}`;
      collectedPaths.push(fullPath);
    }
    if (routeObject.children) {
      collectRoutePaths(routeObject.children, fullPath, collectedPaths);
    }
  }
}

function pathsOfTable(table: ReactNode): string[] {
  const collectedPaths: string[] = [];
  collectRoutePaths(createRoutesFromChildren(table), "", collectedPaths);
  return collectedPaths;
}

/** True when a section mount serves `path` (`rebaseRoutes` drops the rest). */
function isWithinPrefix(path: string, prefix: string): boolean {
  return path === prefix || path.startsWith(`${prefix}/`);
}

/** Every path the app mounts, sorted, without the catch-all `*`. */
function collectMountedPaths(): string[] {
  const mountedPaths = new Set<string>([
    ...OUTER_STATIC_PATHS,
    ...OUTER_ALIAS_REDIRECT_PATHS,
  ]);
  const addTable = (table: ReactNode) => {
    for (const path of pathsOfTable(table)) mountedPaths.add(path);
  };
  for (const routeTable of REST_ROUTE_TABLES) addTable(routeTable());
  for (const demoMode of BOOLEAN_CASES) {
    for (const routeTable of [
      ...REST_DEMO_MODE_ROUTE_TABLES,
      ...OUTER_DEMO_MODE_ROUTE_TABLES,
    ]) {
      addTable(routeTable(demoMode));
    }
  }
  for (const section of SECTION_MOUNTS) {
    for (const table of section.tables()) {
      for (const path of pathsOfTable(table)) {
        if (isWithinPrefix(path, section.prefix)) mountedPaths.add(path);
      }
    }
  }
  mountedPaths.delete("*");
  return [...mountedPaths].sort();
}

/** A concrete path the gate can test: `:param` and a trailing `*` filled in. */
function samplePathFor(mountedPath: string): string {
  return mountedPath
    .replace(/:[\w-]+\??/g, "sample-id")
    .replace(/\/\*$/, "/sample");
}

function isMatchedByAccessRule(mountedPath: string): boolean {
  const samplePath = samplePathFor(mountedPath);
  return ACCESS_RULES.some((rule) =>
    rule.patterns.some((pattern) => matchesAccessPattern(pattern, samplePath)),
  );
}

/** The `{xRoutes(` calls a route composition file makes, by function name. */
function routeTableCallsIn(sourcePath: string): string[] {
  const source = readFileSync(sourcePath, "utf8");
  return [...source.matchAll(/\{(\w+Routes)\(/g)]
    .map((callMatch) => callMatch[1])
    .filter((tableName): tableName is string => tableName !== undefined);
}

const ROUTE_PATHS_BY_KEY: Readonly<Record<string, string>> = routes;

/**
 * The paths one `path=` attribute in `routes.tsx` mounts: a `routes.x` key, a
 * `${routes.x}/*` section splat, a string literal, or `from` for the legacy
 * redirect entries. Any other form comes back as its source text, so the
 * comparison fails and names it.
 */
function resolveOuterPathExpression(expression: string): string[] {
  const routeKeyMatch = /^routes\.(\w+)$/.exec(expression);
  const splatMatch = /^`\$\{routes\.(\w+)\}\/\*`$/.exec(expression);
  const literalPath = /^"([^"]*)"$/.exec(expression)?.[1];
  const routeKey = routeKeyMatch?.[1] ?? splatMatch?.[1];
  const routePath =
    routeKey === undefined ? undefined : ROUTE_PATHS_BY_KEY[routeKey];
  if (routeKeyMatch && routePath !== undefined) return [routePath];
  if (splatMatch && routePath !== undefined) return [`${routePath}/*`];
  if (literalPath !== undefined) return [literalPath];
  if (expression === "from") {
    return LEGACY_REDIRECTS.map(([fromPath]) => fromPath);
  }
  return [expression];
}

/** Every path the outer table in `routes.tsx` mounts, read from its source. */
function outerPathsInRoutesSource(): string[] {
  const source = readFileSync("src/app/routes.tsx", "utf8");
  return [...source.matchAll(/path=(\{`[^`]*`\}|\{[^}]*\}|"[^"]*")/g)]
    .map((pathMatch) => pathMatch[1])
    .filter((expression): expression is string => expression !== undefined)
    .map((expression) =>
      expression.startsWith("{") ? expression.slice(1, -1) : expression,
    )
    .flatMap(resolveOuterPathExpression);
}

/** The section components `routes.tsx` renders, by name. */
function sectionMountsInRoutesSource(): string[] {
  const source = readFileSync("src/app/routes.tsx", "utf8");
  return [...source.matchAll(/<(\w+SectionRoutes)\b/g)]
    .map((mountMatch) => mountMatch[1])
    .filter((componentName): componentName is string => {
      return componentName !== undefined;
    });
}

const publicPaths = DELIBERATELY_PUBLIC_PATHS.map((entry) => entry.path);
let mountedPaths: string[] = [];

describe("access decision for every mounted path", () => {
  beforeAll(() => {
    vi.stubEnv("DEV", false);
    mountedPaths = collectMountedPaths();
  });
  afterAll(() => vi.unstubAllEnvs());

  it("collects the route tables the app composition mounts", () => {
    expect(routeTableCallsIn("src/app/RestRoutes.tsx").sort()).toEqual(
      [...REST_ROUTE_TABLES, ...REST_DEMO_MODE_ROUTE_TABLES]
        .map((routeTable) => routeTable.name)
        .sort(),
    );
    expect(routeTableCallsIn("src/app/routes.tsx").sort()).toEqual(
      OUTER_DEMO_MODE_ROUTE_TABLES.map((routeTable) => routeTable.name).sort(),
    );
    expect(sectionMountsInRoutesSource().sort()).toEqual(
      SECTION_MOUNTS.map((section) => section.componentName).sort(),
    );
    expect(outerPathsInRoutesSource().sort()).toEqual(
      [
        ...OUTER_STATIC_PATHS,
        ...SECTION_MOUNTS.map((section) => `${section.prefix}/*`),
        "*",
        ...LEGACY_REDIRECTS.map(([fromPath]) => fromPath),
        ...OUTER_ALIAS_REDIRECT_PATHS,
      ].sort(),
    );
    expect(mountedPaths).toContain(routes.feed);
  });

  it("matches every mounted path to an access rule or a public entry", () => {
    const publicPathSet = new Set(publicPaths);
    const undecidedPaths = mountedPaths.filter(
      (path) => !isMatchedByAccessRule(path) && !publicPathSet.has(path),
    );
    expect(
      undecidedPaths,
      `These mounted paths have no access decision: ${undecidedPaths.join(", ")}. ` +
        "Gate each one with a rule in src/app/accessRules.ts, or add it to " +
        "src/app/publicPaths.expected.data.ts with the reason it is public.",
    ).toEqual([]);
  });

  it("lists only mounted paths that no access rule matches", () => {
    const mountedPathSet = new Set(mountedPaths);
    const unmountedEntries = publicPaths.filter(
      (path) => !mountedPathSet.has(path),
    );
    const ruledEntries = publicPaths.filter(isMatchedByAccessRule);
    expect(
      unmountedEntries,
      `These public entries name no mounted path: ${unmountedEntries.join(", ")}. ` +
        "Remove them from src/app/publicPaths.expected.data.ts.",
    ).toEqual([]);
    expect(
      ruledEntries,
      `An access rule now decides these public entries: ${ruledEntries.join(", ")}. ` +
        "Remove them from src/app/publicPaths.expected.data.ts.",
    ).toEqual([]);
  });

  it("keeps the public list sorted, free of repeats and explained", () => {
    expect(publicPaths).toEqual([...new Set(publicPaths)].sort());
    const unexplainedPaths = DELIBERATELY_PUBLIC_PATHS.filter(
      (entry) => entry.reason.trim() === "",
    ).map((entry) => entry.path);
    expect(unexplainedPaths).toEqual([]);
  });
});
