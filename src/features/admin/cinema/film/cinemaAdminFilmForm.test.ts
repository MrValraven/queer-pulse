import { describe, expect, it } from "vitest";
import type { AdminCinemaTitle } from "../../../cinema/api/cinema.types";
import {
  filmFormErrorsOf,
  filmFormPatchOf,
  filmFormValuesOf,
  type CinemaFilmFormValues,
} from "./cinemaAdminFilmForm";

const TITLE: AdminCinemaTitle = {
  id: "title-1",
  slug: "harbour-light",
  kind: "film",
  title: "Harbour Light",
  format: "narrative",
  status: "ready",
  coverImageUrl: null,
  durationSeconds: 3600,
  publishedAt: null,
  removedAt: null,
  viewCount: 0,
  updatedAt: "2026-11-20T10:00:00.000Z",
  description: "x",
  directorStatement: null,
  year: null,
  countries: ["PT"],
  spokenLanguages: ["pt"],
  moods: ["tender"],
  hasPhotosensitivityWarning: false,
  errorMessage: null,
  hasPendingReplacement: false,
  removedReasonCode: null,
  removedNote: null,
  removedBy: null,
  credits: [],
  contentNotes: [],
  captionTracks: [],
  sourceSubmissionId: null,
  createdAt: "2026-11-01T10:00:00.000Z",
};

function valuesWith(
  changes: Partial<CinemaFilmFormValues>,
): [CinemaFilmFormValues, CinemaFilmFormValues] {
  const initial = filmFormValuesOf(TITLE);
  return [initial, { ...initial, ...changes }];
}

describe("filmFormPatchOf", () => {
  it("sends only the fields that changed", () => {
    const [initial, values] = valuesWith({ year: "2024" });
    expect(filmFormPatchOf(initial, values)).toEqual({ year: 2024 });
  });

  it("clears a nullable field with null", () => {
    const [initial, values] = valuesWith({ description: "" });
    expect(filmFormPatchOf(initial, values)).toEqual({ description: null });
  });

  it("leaves an untouched slug off the patch", () => {
    const [initial, values] = valuesWith({ title: "Harbour Lights" });
    const patch = filmFormPatchOf(initial, values);
    expect(patch).toEqual({ title: "Harbour Lights" });
    expect("slug" in patch).toBe(false);
  });

  it("names an emptied address and never sends it", () => {
    const [initial, emptiedSlug] = valuesWith({ slug: "  " });
    expect(filmFormErrorsOf(emptiedSlug, 2026).slug).toBe(
      "admin:cinema.metadata.slugRequired",
    );
    expect(filmFormPatchOf(initial, emptiedSlug)).toEqual({});
  });

  it("sends a cleared format as null and an edited slug as typed", () => {
    const [initial, values] = valuesWith({ format: "", slug: "harbour" });
    expect(filmFormPatchOf(initial, values)).toEqual({
      format: null,
      slug: "harbour",
    });
  });
});

describe("filmFormErrorsOf", () => {
  it("refuses a year past next year", () => {
    const [, values] = valuesWith({ year: "2028" });
    expect(filmFormErrorsOf(values, 2026).year).toBe(
      "admin:cinema.metadata.yearInvalid",
    );
    const [, nextYear] = valuesWith({ year: "2027" });
    expect(filmFormErrorsOf(nextYear, 2026).year).toBeUndefined();
    const [, tooEarly] = valuesWith({ year: "1887" });
    expect(filmFormErrorsOf(tooEarly, 2026).year).toBe(
      "admin:cinema.metadata.yearInvalid",
    );
  });

  it("refuses a fourth mood and a lowercase country", () => {
    const [, values] = valuesWith({
      moods: ["tender", "slow", "funny", "joyful"],
      countries: ["PT", "br"],
    });
    const errors = filmFormErrorsOf(values, 2026);
    expect(errors.moods).toBe("admin:cinema.codes.full");
    expect(errors.countries).toBe("admin:cinema.codes.invalidRegion");
  });

  it("asks for a title and checks the address shape", () => {
    const [, values] = valuesWith({ title: "   ", slug: "Bad Slug" });
    const errors = filmFormErrorsOf(values, 2026);
    expect(errors.title).toBe("admin:cinema.metadata.titleRequired");
    expect(errors.slug).toBe("admin:cinema.metadata.slugInvalid");
  });

  it("passes the film as it was loaded", () => {
    const [, values] = valuesWith({});
    expect(filmFormErrorsOf(values, 2026)).toEqual({});
  });
});
