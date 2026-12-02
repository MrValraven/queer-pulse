import { describe, expect, it } from "vitest";
import {
  TABS,
  cinemaGatedTabs,
  visibleSearchTabs,
  type ResultType,
} from "./search.data";
import { LIVE_RESULT_TYPES } from "./api/search.api";
import { DEMO_SEARCH_FILM_ROWS } from "./searchFilms.data";

const tabIds = (tabs: { id: string }[]) => tabs.map((tab) => tab.id);

describe("Films search tab", () => {
  it("hides the Films tab without a grant even when the type is launched", () => {
    const launched: ResultType[] = ["film", "member"];
    expect(tabIds(visibleSearchTabs(launched))).not.toContain("film");
    expect(
      tabIds(visibleSearchTabs(launched, { hasCinemaAccess: true })),
    ).toContain("film");
  });

  it("hides the Films tab with a grant while the type is not launched", () => {
    expect(
      tabIds(visibleSearchTabs(["member"], { hasCinemaAccess: true })),
    ).not.toContain("film");
  });

  it("keeps every other tab as before", () => {
    expect(visibleSearchTabs(["member"], { hasCinemaAccess: true })).toEqual(
      visibleSearchTabs(["member"]),
    );
  });

  it("places the Films tab after the persona tab", () => {
    const ids = tabIds(TABS);
    expect(ids.indexOf("film")).toBe(ids.indexOf("subprofile") + 1);
  });

  it("drops only the Films tab from the demo strip without a grant", () => {
    expect(tabIds(cinemaGatedTabs(TABS, false))).toEqual(
      tabIds(TABS).filter((id) => id !== "film"),
    );
    expect(cinemaGatedTabs(TABS, true)).toEqual(TABS);
  });

  it("validates a film row", () => {
    expect(LIVE_RESULT_TYPES).toContain("film");
  });

  it("serves four demo film rows that open their Cinema pages", () => {
    expect(DEMO_SEARCH_FILM_ROWS).toHaveLength(4);
    for (const row of DEMO_SEARCH_FILM_ROWS) {
      expect(row.t).toBe("film");
      expect(row.href).toMatch(/^\/cinema\/films\/[a-z0-9-]+$/);
    }
  });
});
