import { describe, expect, it } from "vitest";
import {
  EMPTY_BROWSE_QUERY,
  type CinemaBrowseQuery,
} from "../../api/cinemaBrowseQuery";
import {
  activeBrowseChips,
  clearBrowseFilters,
  parseBrowseSearchParams,
  removeBrowseValue,
  serializeBrowseSearchParams,
  toggleBrowseValue,
} from "./browseUrlState";

describe("browse URL state", () => {
  it("drops unknown values from an old or hand-edited URL", () => {
    const query = parseBrowseSearchParams(
      new URLSearchParams(
        "format=series&format=essay&mood=sad&country=portugal&country=pt&sort=popular&madeBy=members",
      ),
    );
    expect(query).toMatchObject({
      formats: ["essay"],
      moods: [],
      countries: ["PT"],
      sort: "curated",
      madeBy: ["members"],
    });
  });

  it("trims and caps q, and omits a whitespace-only q", () => {
    const longText = "a".repeat(90);
    expect(
      parseBrowseSearchParams(new URLSearchParams(`q=${longText}`)).q,
    ).toHaveLength(80);
    expect(parseBrowseSearchParams(new URLSearchParams("q=%20%20")).q).toBe("");
    expect(
      serializeBrowseSearchParams({ ...EMPTY_BROWSE_QUERY, q: "   " }).has("q"),
    ).toBe(false);
  });

  it("round-trips", () => {
    const query = {
      ...EMPTY_BROWSE_QUERY,
      formats: ["essay"],
      countries: ["PT"],
      q: "mar",
      sort: "az",
    } as CinemaBrowseQuery;
    expect(parseBrowseSearchParams(serializeBrowseSearchParams(query))).toEqual(
      query,
    );
  });

  it("omits empties and the curated sort", () => {
    expect(serializeBrowseSearchParams(EMPTY_BROWSE_QUERY).toString()).toBe("");
  });

  it("toggle adds then removes", () => {
    const once = toggleBrowseValue(EMPTY_BROWSE_QUERY, "moods", "tender");
    expect(once.moods).toEqual(["tender"]);
    expect(toggleBrowseValue(once, "moods", "tender").moods).toEqual([]);
  });

  it("removes one value, or empties the search text", () => {
    const query = {
      ...EMPTY_BROWSE_QUERY,
      moods: ["tender", "slow"],
      q: "mar",
    } as CinemaBrowseQuery;
    expect(removeBrowseValue(query, "moods", "tender").moods).toEqual(["slow"]);
    expect(removeBrowseValue(query, "q", "mar").q).toBe("");
  });

  it("clear keeps sort and kind", () => {
    const query = {
      ...EMPTY_BROWSE_QUERY,
      kind: "short",
      sort: "newest",
      moods: ["tender"],
      q: "mar",
    } as CinemaBrowseQuery;
    expect(clearBrowseFilters(query)).toEqual({
      ...EMPTY_BROWSE_QUERY,
      kind: "short",
      sort: "newest",
    });
  });

  it("lists one chip per active value and one for the search text", () => {
    const query = {
      ...EMPTY_BROWSE_QUERY,
      formats: ["essay"],
      moods: ["tender"],
      q: "mar",
    } as CinemaBrowseQuery;
    expect(activeBrowseChips(query)).toEqual([
      { field: "formats", value: "essay" },
      { field: "moods", value: "tender" },
      { field: "q", value: "mar" },
    ]);
  });
});
