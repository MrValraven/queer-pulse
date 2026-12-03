import { describe, expect, it } from "vitest";
import { matchPath } from "react-router-dom";
import {
  ACCESS_RULES,
  ACCESS_TABLES,
  matchesAccessPattern,
  projectAccessTables,
  type AccessTables,
} from "./accessRules";
import { ROUTE_ACCESS_EXPECTATIONS } from "./routeAccess.expected.data";

/** Every plain pattern list in the tables, by name. */
function namedPatternLists(
  tables: AccessTables,
): [name: string, patterns: readonly string[]][] {
  return [
    ["gated", tables.gated],
    ["publicExceptions", tables.publicExceptions],
    ["guestOnly", tables.guestOnly],
    ["admin", tables.admin],
    ["moderator", tables.moderator],
    ...tables.requiredGrants.map((entry): [string, readonly string[]] => [
      `requiredGrants ${entry.capability}`,
      entry.patterns,
    ]),
    ...tables.elevatingGrants.map((entry): [string, readonly string[]] => [
      `elevatingGrants ${entry.capabilities.join(",")}`,
      entry.patterns,
    ]),
    ["comingSoon", tables.comingSoon],
    ["demoOnlyNav", tables.demoOnlyNav],
    ["demoOnlyNavExceptions", tables.demoOnlyNavExceptions],
    ["quizshowHosting", tables.quizshowHosting],
    ["quizshowStaff", tables.quizshowStaff],
    ["sitemapPaths", tables.sitemapPaths],
    ["prerenderPaths", tables.prerenderPaths],
    ["shareCardPaths", tables.shareCardPaths],
  ];
}

const ALL_PATTERNS = [
  ...new Set(
    namedPatternLists(ACCESS_TABLES).flatMap(([, patterns]) => patterns),
  ),
];

const EXPECTATION_PATHS = ROUTE_ACCESS_EXPECTATIONS.map((row) => row.path);

function matchesAnyPattern(
  pathname: string,
  patterns: readonly string[],
): boolean {
  return patterns.some((pattern) => matchesAccessPattern(pattern, pathname));
}

function isGatedPerTables(pathname: string): boolean {
  if (matchesAnyPattern(pathname, ACCESS_TABLES.publicExceptions)) return false;
  return matchesAnyPattern(pathname, ACCESS_TABLES.gated);
}

describe("matchesAccessPattern", () => {
  it("answers like react-router's matchPath for every pattern and path", () => {
    const probedPaths = new Set<string>();
    for (const path of [...EXPECTATION_PATHS, ...ALL_PATTERNS]) {
      probedPaths.add(path);
      probedPaths.add(path.toUpperCase());
      probedPaths.add(`${path}/`);
    }
    const mismatches: string[] = [];
    for (const pattern of ALL_PATTERNS) {
      for (const path of probedPaths) {
        const isRouterMatch = matchPath(pattern, path) !== null;
        if (matchesAccessPattern(pattern, path) !== isRouterMatch) {
          mismatches.push(
            `${pattern} on ${path}: router says ${isRouterMatch}`,
          );
        }
      }
    }
    expect(mismatches).toEqual([]);
  });

  it("reads a trailing splat as the base path and everything below it", () => {
    expect(matchesAccessPattern("/admin/*", "/admin")).toBe(true);
    expect(matchesAccessPattern("/admin/*", "/admin/queues/deeper")).toBe(true);
    expect(matchesAccessPattern("/admin/*", "/administration")).toBe(false);
    expect(matchesAccessPattern("/play", "/play/games")).toBe(false);
    expect(matchesAccessPattern("/play/games", "/PLAY/Games/")).toBe(true);
    expect(matchesAccessPattern("*", "/anything/at/all")).toBe(true);
  });
});

describe("ACCESS_TABLES invariants", () => {
  it("writes every pattern from the root, with `*` only as a trailing `/*`", () => {
    const offenders = ALL_PATTERNS.filter(
      (pattern) =>
        !pattern.startsWith("/") ||
        pattern.slice(0, -2).includes("*") ||
        (pattern.includes("*") && !pattern.endsWith("/*")),
    );
    expect(offenders).toEqual([]);
  });

  it("holds no duplicate inside any list", () => {
    const duplicates = namedPatternLists(ACCESS_TABLES).flatMap(
      ([name, patterns]) =>
        patterns
          .filter((pattern, index) => patterns.indexOf(pattern) !== index)
          .map((pattern) => `${name}: ${pattern}`),
    );
    expect(duplicates).toEqual([]);
  });

  it("lets no expectation path match two elevating-grant entries", () => {
    const overlaps = EXPECTATION_PATHS.filter(
      (path) =>
        ACCESS_TABLES.elevatingGrants.filter((entry) =>
          matchesAnyPattern(path, entry.patterns),
        ).length > 1,
    );
    expect(overlaps).toEqual([]);
  });

  it("lists only exact, ungated paths in the sitemap", () => {
    const offenders = ACCESS_TABLES.sitemapPaths.filter(
      (path) =>
        path.includes("*") || path.includes(":") || isGatedPerTables(path),
    );
    expect(offenders).toEqual([]);
  });

  it("keeps prerender and share-card paths disjoint and inside the sitemap", () => {
    const sitemapPaths = new Set(ACCESS_TABLES.sitemapPaths);
    const bakedTwice = ACCESS_TABLES.prerenderPaths.filter((path) =>
      ACCESS_TABLES.shareCardPaths.includes(path),
    );
    const outsideSitemap = [
      ...ACCESS_TABLES.prerenderPaths,
      ...ACCESS_TABLES.shareCardPaths,
    ].filter((path) => !sitemapPaths.has(path));
    expect(bakedTwice).toEqual([]);
    expect(outsideSitemap).toEqual([]);
  });

  it("puts every role or grant rule inside a members-only pattern", () => {
    const uncovered = ACCESS_RULES.filter(
      (rule) =>
        rule.role !== undefined ||
        rule.grantRequired !== undefined ||
        rule.grantsThatOpen !== undefined,
    )
      .flatMap((rule) => rule.patterns)
      .filter((pattern) => {
        const samplePath =
          pattern.replace(/\/\*$/, "").replace(/:[\w-]+/g, "sample-id") || "/";
        return !matchesAnyPattern(samplePath, ACCESS_TABLES.gated);
      });
    expect(uncovered).toEqual([]);
  });
});

describe("projectAccessTables", () => {
  it("returns empty lists for no rules", () => {
    const emptyTables = projectAccessTables([]);
    const nonEmptyLists = Object.entries(emptyTables)
      .filter(([, list]) => (list as readonly unknown[]).length > 0)
      .map(([name]) => name);
    expect(nonEmptyLists).toEqual([]);
    expect(Object.keys(emptyTables).sort()).toEqual(
      Object.keys(ACCESS_TABLES).sort(),
    );
  });
});
