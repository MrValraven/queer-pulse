import { describe, expect, it } from "vitest";
import {
  EMPTY_BROWSE_QUERY,
  normalizeBrowseQuery,
  toTitlesSearchParams,
} from "./cinemaBrowseQuery";

describe("cinemaBrowseQuery", () => {
  it("repeats array keys and trims q", () => {
    const params = toTitlesSearchParams(
      { ...EMPTY_BROWSE_QUERY, formats: ["essay", "hybrid"], q: "  lisbon " },
      1,
      24,
    );
    expect(params.toString()).toBe(
      "format=essay&format=hybrid&q=lisbon&page=1&pageSize=24",
    );
  });

  it("sends sort only when it differs from curated", () => {
    expect(
      toTitlesSearchParams({ ...EMPTY_BROWSE_QUERY, sort: "az" }, 2, 24).get(
        "sort",
      ),
    ).toBe("az");
    expect(toTitlesSearchParams(EMPTY_BROWSE_QUERY, 1, 24).has("sort")).toBe(
      false,
    );
  });

  it("caps q at 80 and empties whitespace", () => {
    expect(
      normalizeBrowseQuery({ ...EMPTY_BROWSE_QUERY, q: "x".repeat(90) }).q,
    ).toHaveLength(80);
    expect(normalizeBrowseQuery({ ...EMPTY_BROWSE_QUERY, q: "   " }).q).toBe(
      "",
    );
  });

  it("uppercases countries, drops invalid codes, dedupes and orders", () => {
    const query = normalizeBrowseQuery({
      ...EMPTY_BROWSE_QUERY,
      countries: ["pt", "portugal", "BR", "PT"],
      formats: ["hybrid", "essay", "essay"],
    });
    expect(query.countries).toEqual(["BR", "PT"]);
    // CINEMA_FORMATS order
    expect(query.formats).toEqual(["essay", "hybrid"]);
  });

  it("keeps only two-letter lowercase caption bases", () => {
    expect(
      normalizeBrowseQuery({
        ...EMPTY_BROWSE_QUERY,
        captions: ["pt-BR", "EN", "e"],
      }).captions,
    ).toEqual(["en", "pt"]);
  });

  it("drops unknown moods and made-by values and falls back to curated", () => {
    const query = normalizeBrowseQuery({
      ...EMPTY_BROWSE_QUERY,
      moods: ["sad" as never, "tender"],
      madeBy: ["robots" as never, "members"],
      sort: "popular" as never,
    });
    expect(query.moods).toEqual(["tender"]);
    expect(query.madeBy).toEqual(["members"]);
    expect(query.sort).toBe("curated");
  });
});
