import { describe, expect, it } from "vitest";
import type { CinemaTitleCard } from "../cinema/api/cinema.types";
import {
  cinemaNewFilmsLayout,
  cinemaNewFilmsPosters,
} from "./cinemaNewFilmsCard";

const CARD_FIXTURE: CinemaTitleCard = {
  id: "title-1",
  slug: "the-light-between-rooms",
  kind: "film",
  title: "The light between rooms",
  format: "documentary",
  year: 2025,
  countries: ["PT"],
  durationSeconds: 5520,
  coverImageUrl: null,
  directors: [],
  captionLanguages: ["en"],
  moods: [],
  publishedAt: "2026-12-02T10:00:00.000Z",
  myProgress: null,
};

const film = (slug: string): CinemaTitleCard => ({
  ...CARD_FIXTURE,
  id: slug,
  slug,
});

describe("cinemaNewFilmsLayout", () => {
  it("renders the single layout when only one card arrived", () => {
    expect(
      cinemaNewFilmsLayout({
        day: "2026-12-02",
        filmCount: 2,
        films: [film("a")],
      }),
    ).toBe("single");
    expect(
      cinemaNewFilmsLayout({
        day: "2026-12-02",
        filmCount: 1,
        films: [film("a")],
      }),
    ).toBe("single");
  });

  it("groups two or more films", () => {
    expect(
      cinemaNewFilmsLayout({
        day: "2026-12-02",
        filmCount: 3,
        films: [film("a"), film("b")],
      }),
    ).toBe("group");
  });

  it("renders nothing for an item whose cards all dropped", () => {
    expect(
      cinemaNewFilmsLayout({ day: "2026-12-02", filmCount: 2, films: [] }),
    ).toBeNull();
    expect(cinemaNewFilmsLayout(undefined)).toBeNull();
  });

  it("shows at most six posters", () => {
    const films = ["a", "b", "c", "d", "e", "f", "g"].map(film);
    expect(
      cinemaNewFilmsPosters({ day: "2026-12-02", filmCount: 7, films }),
    ).toHaveLength(6);
  });
});
