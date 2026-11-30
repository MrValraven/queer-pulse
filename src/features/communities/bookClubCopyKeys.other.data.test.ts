import { describe, expect, it } from "vitest";
import type { Catalog } from "../../shared/i18n/types";
import { admin as englishAdmin } from "../../shared/i18n/catalogs/en/admin";
import { cards as englishCards } from "../../shared/i18n/catalogs/en/cards";
import { notifications as englishNotifications } from "../../shared/i18n/catalogs/en/notifications";
import { safety as englishSafety } from "../../shared/i18n/catalogs/en/safety";
import { settings as englishSettings } from "../../shared/i18n/catalogs/en/settings";
import { admin as portugueseAdmin } from "../../shared/i18n/catalogs/pt/admin";
import { cards as portugueseCards } from "../../shared/i18n/catalogs/pt/cards";
import { notifications as portugueseNotifications } from "../../shared/i18n/catalogs/pt/notifications";
import { safety as portugueseSafety } from "../../shared/i18n/catalogs/pt/safety";
import { settings as portugueseSettings } from "../../shared/i18n/catalogs/pt/settings";
import { OTHER_BOOK_CLUB_COPY_KEYS } from "./bookClubCopyKeys.other.data";

const ENGLISH_CATALOGS: Record<string, Catalog> = {
  notifications: englishNotifications,
  cards: englishCards,
  admin: englishAdmin,
  safety: englishSafety,
  settings: englishSettings,
};

const PORTUGUESE_CATALOGS: Record<string, Catalog> = {
  notifications: portugueseNotifications,
  cards: portugueseCards,
  admin: portugueseAdmin,
  safety: portugueseSafety,
  settings: portugueseSettings,
};

const PLURAL_SUFFIXES = [
  "",
  "_zero",
  "_one",
  "_two",
  "_few",
  "_many",
  "_other",
];
const INTERPOLATION_TOKEN = /\{(\w+)\}/g;

/** The namespace and catalog path of a listed base key. */
function splitKey(key: string): { namespace: string; path: string } {
  const separatorIndex = key.indexOf(":");
  return {
    namespace: key.slice(0, separatorIndex),
    path: key.slice(separatorIndex + 1),
  };
}

/** The catalog of a listed key's namespace in one language. */
function catalogFor(
  catalogs: Record<string, Catalog>,
  key: string,
): Catalog | undefined {
  return catalogs[splitKey(key).namespace];
}

/** Every form of a path the catalog holds: the bare path, or its plural
 *  forms when the caller passes a count. */
function existingForms(catalog: Catalog | undefined, path: string): string[] {
  if (!catalog) return [];
  return PLURAL_SUFFIXES.map((suffix) => `${path}${suffix}`).filter(
    (formPath) => typeof catalog[formPath] === "string",
  );
}

/** The catalog path of the book club variant of a catalog path. */
function variantPath(path: string): string {
  return `bookClub.${path}`;
}

/** Each base form of a listed key paired with its variant form. */
function formPairs(
  catalog: Catalog | undefined,
  key: string,
): { basePath: string; variantFormPath: string }[] {
  return existingForms(catalog, splitKey(key).path).map((basePath) => ({
    basePath,
    variantFormPath: variantPath(basePath),
  }));
}

/** The sorted set of `{token}` names a catalog value carries. */
function interpolationTokens(value: string | undefined): string[] {
  const tokenNames = Array.from(
    (value ?? "").matchAll(INTERPOLATION_TOKEN),
    (match) => match[1] ?? "",
  );
  return [...new Set(tokenNames)].sort();
}

/** A catalog value with its `{token}` slots removed, so `{communityName}`
 *  is never read as the word community. */
function withoutTokens(value: string | undefined): string {
  return (value ?? "").replace(INTERPOLATION_TOKEN, "");
}

describe("the other book club copy keys", () => {
  it("has an EN and a PT variant for every listed key", () => {
    expect(OTHER_BOOK_CLUB_COPY_KEYS.length).toBeGreaterThan(0);
    for (const key of OTHER_BOOK_CLUB_COPY_KEYS) {
      for (const catalogs of [ENGLISH_CATALOGS, PORTUGUESE_CATALOGS]) {
        const catalog = catalogFor(catalogs, key);
        const pairs = formPairs(catalog, key);
        expect(pairs.length, key).toBeGreaterThan(0);
        for (const { variantFormPath } of pairs) {
          const variantValue = catalog?.[variantFormPath];
          expect(typeof variantValue, variantFormPath).toBe("string");
          expect((variantValue ?? "").trim().length).toBeGreaterThan(0);
        }
      }
    }
  });

  it("never says community in an EN variant", () => {
    for (const key of OTHER_BOOK_CLUB_COPY_KEYS) {
      const catalog = catalogFor(ENGLISH_CATALOGS, key);
      for (const { variantFormPath } of formPairs(catalog, key)) {
        expect(
          withoutTokens(catalog?.[variantFormPath]),
          variantFormPath,
        ).not.toMatch(/communit/i);
      }
    }
  });

  it("never says comunidade in a PT variant", () => {
    for (const key of OTHER_BOOK_CLUB_COPY_KEYS) {
      const catalog = catalogFor(PORTUGUESE_CATALOGS, key);
      for (const { variantFormPath } of formPairs(catalog, key)) {
        expect(
          withoutTokens(catalog?.[variantFormPath]),
          variantFormPath,
        ).not.toMatch(/comunidade/i);
      }
    }
  });

  it("agrees in the masculine in the anchor lines", () => {
    expect(
      englishNotifications["bookClub.type.join_request_received.text"],
    ).toBe("Someone asked to join your book club.");
    expect(
      portugueseNotifications["bookClub.type.join_request_received.text"],
    ).toBe("Alguém pediu para entrar no teu clube de leitura.");
    expect(
      englishAdmin["bookClub.modPanel.settings.archive.confirm.title"],
    ).toBe("Archive this book club?");
    expect(
      portugueseAdmin["bookClub.modPanel.settings.archive.confirm.title"],
    ).toBe("Arquivar este clube de leitura?");
    expect(
      portugueseNotifications["bookClub.type.community_archived.text"],
    ).toBe("O clube de leitura {communityName} foi arquivado.");
  });

  it("keeps the interpolation tokens of the base", () => {
    for (const key of OTHER_BOOK_CLUB_COPY_KEYS) {
      for (const catalogs of [ENGLISH_CATALOGS, PORTUGUESE_CATALOGS]) {
        const catalog = catalogFor(catalogs, key);
        for (const { basePath, variantFormPath } of formPairs(catalog, key)) {
          expect(
            interpolationTokens(catalog?.[variantFormPath]),
            variantFormPath,
          ).toEqual(interpolationTokens(catalog?.[basePath]));
        }
      }
    }
  });

  it("lists only keys that exist", () => {
    expect(new Set(OTHER_BOOK_CLUB_COPY_KEYS).size).toBe(
      OTHER_BOOK_CLUB_COPY_KEYS.length,
    );
    for (const key of OTHER_BOOK_CLUB_COPY_KEYS) {
      expect(catalogFor(ENGLISH_CATALOGS, key), key).toBeDefined();
      expect(catalogFor(PORTUGUESE_CATALOGS, key), key).toBeDefined();
      const { path } = splitKey(key);
      expect(
        existingForms(catalogFor(ENGLISH_CATALOGS, key), path).length,
        `EN ${key}`,
      ).toBeGreaterThan(0);
      expect(
        existingForms(catalogFor(PORTUGUESE_CATALOGS, key), path).length,
        `PT ${key}`,
      ).toBeGreaterThan(0);
    }
  });
});
