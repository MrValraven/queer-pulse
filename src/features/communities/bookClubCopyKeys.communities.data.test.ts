import { describe, expect, it } from "vitest";
import { communities as en } from "../../shared/i18n/catalogs/en/communities";
import { communities as pt } from "../../shared/i18n/catalogs/pt/communities";
import type { Catalog } from "../../shared/i18n/types";
import { COMMUNITIES_BOOK_CLUB_COPY_KEYS } from "./bookClubCopyKeys.communities.data";

const NAMESPACE_PREFIX = "communities:";
const VARIANT_PREFIX = "bookClub.";
const INTERPOLATION_TOKEN = /\{(\w+)\}/g;
const PLURAL_SUFFIXES = ["_one", "_other"] as const;
const PLURAL_SUFFIX = /_(?:one|other)$/;
const PORTUGUESE_COMMUNITY_WORD = /comunidade/i;

/** Lines that say "comunidade" in a family the book club engine reads, and
 *  rightly keep it on a book club: a book club has no spaces, so the main
 *  community and space lines never show on one; the featured refusal names
 *  the communities hub itself; the escalation hint speaks of every community
 *  on the platform; the invitations shelf lists both kinds; the space request
 *  refusal never reaches a book club, which holds no spaces. */
const COMMUNITY_WORD_EXEMPT_PATHS: ReadonlySet<string> = new Set([
  "error.parentRequired",
  "error.spaceRequestOwnerLevel",
  "error.spaceTierTooOpen",
  "error.parentPaused",
  "error.bookClubCannotBeFeatured",
  "detail.modtools.joinRequests.banEvasion.escalateHint",
  "detail.modtools.invites.skip.notParentMember",
  "badges.error.spaces",
  "invites.intro",
  "invites.introWithOffers",
]);

/** Every value a catalog path resolves to: the plain entry, or its `_one`
 *  and `_other` forms when the path is a plural base. */
function catalogForms(
  catalog: Catalog,
  path: string,
): Array<string | undefined> {
  const plainValue = catalog[path];
  if (typeof plainValue === "string") return [plainValue];
  return PLURAL_SUFFIXES.map((suffix) => catalog[`${path}${suffix}`]);
}

/** The family of a catalog path: everything before its last segment
 *  (`detail.modtools.toast.removed` belongs to `detail.modtools.toast`). */
function familyOf(path: string): string {
  const lastSeparatorIndex = path.lastIndexOf(".");
  return lastSeparatorIndex === -1 ? "" : path.slice(0, lastSeparatorIndex);
}

/** The catalog path of a listed base key, without its namespace. */
function basePath(key: string): string {
  return key.slice(NAMESPACE_PREFIX.length);
}

/** The catalog path of the book club variant of a listed base key. */
function variantPath(key: string): string {
  return `${VARIANT_PREFIX}${basePath(key)}`;
}

/** The sorted set of `{token}` names the values of a catalog path carry. */
function interpolationTokens(values: Array<string | undefined>): string[] {
  const tokenNames = values.flatMap((value) =>
    Array.from(
      (value ?? "").matchAll(INTERPOLATION_TOKEN),
      (match) => match[1] ?? "",
    ),
  );
  return [...new Set(tokenNames)].sort();
}

describe("the communities book club copy keys", () => {
  it("has an EN and a PT variant for every listed key", () => {
    expect(COMMUNITIES_BOOK_CLUB_COPY_KEYS.length).toBeGreaterThan(0);
    for (const key of COMMUNITIES_BOOK_CLUB_COPY_KEYS) {
      expect(key.startsWith(NAMESPACE_PREFIX)).toBe(true);
      for (const catalog of [en, pt]) {
        for (const variantValue of catalogForms(catalog, variantPath(key))) {
          expect(typeof variantValue, variantPath(key)).toBe("string");
          expect((variantValue ?? "").trim().length).toBeGreaterThan(0);
        }
      }
    }
  });

  it("never says community in an EN variant", () => {
    for (const key of COMMUNITIES_BOOK_CLUB_COPY_KEYS) {
      for (const variantValue of catalogForms(en, variantPath(key))) {
        expect(variantValue, variantPath(key)).not.toMatch(/communit/i);
      }
    }
  });

  it("never says comunidade in a PT variant", () => {
    for (const key of COMMUNITIES_BOOK_CLUB_COPY_KEYS) {
      for (const variantValue of catalogForms(pt, variantPath(key))) {
        expect(variantValue, variantPath(key)).not.toMatch(
          PORTUGUESE_COMMUNITY_WORD,
        );
      }
    }
  });

  it("lists every engine line that still says comunidade in PT", () => {
    const listedPaths = new Set(COMMUNITIES_BOOK_CLUB_COPY_KEYS.map(basePath));
    const listedFamilies = new Set([...listedPaths].map(familyOf));
    const unlistedPaths = new Set<string>();
    for (const [path, value] of Object.entries(pt)) {
      if (path.startsWith(VARIANT_PREFIX)) continue;
      if (!PORTUGUESE_COMMUNITY_WORD.test(value)) continue;
      const baseCatalogPath = path.replace(PLURAL_SUFFIX, "");
      if (listedPaths.has(baseCatalogPath)) continue;
      if (COMMUNITY_WORD_EXEMPT_PATHS.has(baseCatalogPath)) continue;
      if (listedFamilies.has(familyOf(baseCatalogPath))) {
        unlistedPaths.add(baseCatalogPath);
      }
    }
    expect([...unlistedPaths]).toEqual([]);
  });

  it("agrees in the masculine in the anchor lines", () => {
    expect(pt["bookClub.error.archived"]).toContain(
      "Este clube de leitura está arquivado",
    );
    expect(pt["bookClub.detail.breadcrumb"]).toBe("Todos os clubes de leitura");
    expect(pt["bookClub.detail.sidebar.relatedCommunities"]).toBe(
      "Clubes de leitura relacionados",
    );
    expect(pt["bookClub.seo.detail.imageAlt"]).toBe(
      "Imagem de capa do clube de leitura {name}",
    );
    expect(pt["bookClub.detail.leave.confirm.confirmCta"]).toBe(
      "Sair do clube de leitura",
    );
    expect(en["bookClub.gate.request.line"]).toMatch(
      /this book club reviews who joins/i,
    );
  });

  it("keeps the interpolation tokens of the base", () => {
    for (const key of COMMUNITIES_BOOK_CLUB_COPY_KEYS) {
      expect(
        interpolationTokens(catalogForms(en, variantPath(key))),
        `EN ${variantPath(key)}`,
      ).toEqual(interpolationTokens(catalogForms(en, basePath(key))));
      expect(
        interpolationTokens(catalogForms(pt, variantPath(key))),
        `PT ${variantPath(key)}`,
      ).toEqual(interpolationTokens(catalogForms(pt, basePath(key))));
    }
  });

  it("lists the staff-tier refusal lines a book club can reach and drops the line nothing sends", () => {
    for (const reachableKey of [
      "communities:error.reportsStaffOnly",
      "communities:error.pinStaffOnly",
      "communities:error.restoreStaffOnly",
      "communities:error.authorOrStaffOnly",
    ]) {
      expect(COMMUNITIES_BOOK_CLUB_COPY_KEYS).toContain(reachableKey);
    }
    expect(COMMUNITIES_BOOK_CLUB_COPY_KEYS).not.toContain(
      "communities:error.alreadyOwner",
    );
  });

  it("lists the takedown and frozen-approval lines a book club can reach", () => {
    // D2 and D3: a book club can be taken down or paused like any community,
    // so its staff read both lines in book club words.
    for (const reachableKey of [
      "communities:error.takenDown",
      "communities:error.frozenNoApprovals",
    ]) {
      expect(COMMUNITIES_BOOK_CLUB_COPY_KEYS).toContain(reachableKey);
    }
    expect(COMMUNITY_WORD_EXEMPT_PATHS.has("error.underReviewNoSpaces")).toBe(
      false,
    );
  });

  it("lists only keys that exist", () => {
    expect(new Set(COMMUNITIES_BOOK_CLUB_COPY_KEYS).size).toBe(
      COMMUNITIES_BOOK_CLUB_COPY_KEYS.length,
    );
    for (const key of COMMUNITIES_BOOK_CLUB_COPY_KEYS) {
      for (const catalog of [en, pt]) {
        for (const baseValue of catalogForms(catalog, basePath(key))) {
          expect(typeof baseValue, basePath(key)).toBe("string");
        }
      }
    }
  });
});
