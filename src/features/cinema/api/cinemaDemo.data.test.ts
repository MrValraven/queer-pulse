import { describe, expect, it } from "vitest";
import { findMoneyText } from "../testing/moneyText";
import { CINEMA_FORMATS, CINEMA_MOODS } from "./cinema.types";
import { EMPTY_BROWSE_QUERY } from "./cinemaBrowseQuery";
import {
  DEMO_CINEMA_HOME,
  DEMO_CINEMA_MADE_HERE,
  DEMO_CINEMA_OPEN_CALLS,
  DEMO_CINEMA_TITLE_CARDS,
  demoTitleDetail,
  demoTitlesPage,
} from "./cinemaDemo.data";

describe("cinemaDemo.data", () => {
  it("every demo slug matches the contract pattern", () => {
    for (const card of DEMO_CINEMA_TITLE_CARDS)
      expect(card.slug).toMatch(/^[a-z0-9]+(?:-[a-z0-9]+)*$/);
  });

  it("demo formats and moods come from the vocabularies", () => {
    for (const card of DEMO_CINEMA_TITLE_CARDS) {
      if (card.format) expect(CINEMA_FORMATS).toContain(card.format);
      for (const mood of card.moods) expect(CINEMA_MOODS).toContain(mood);
    }
  });

  it("demoTitlesPage filters by format and pages", () => {
    const page = demoTitlesPage(
      { ...EMPTY_BROWSE_QUERY, formats: ["documentary"] },
      1,
      24,
    );
    expect(page.items.every((card) => card.format === "documentary")).toBe(
      true,
    );
    expect(page.total).toBe(page.items.length);
  });

  it("resolves a detail by slug and answers null for an unknown one", () => {
    expect(demoTitleDetail("cascais")?.title).toBe("A summer in Cascais");
    expect(demoTitleDetail("nope")).toBeNull();
  });

  it("demo fixtures carry no money text", () => {
    expect(
      findMoneyText(
        JSON.stringify([
          DEMO_CINEMA_HOME,
          DEMO_CINEMA_MADE_HERE,
          DEMO_CINEMA_OPEN_CALLS,
        ]),
      ),
    ).toBeNull();
  });
});
