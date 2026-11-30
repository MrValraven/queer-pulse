import { describe, expect, it } from "vitest";
import type { TFunction } from "../../shared/i18n/types";
import {
  CINEMA_BROWSE_SORTS,
  CINEMA_CREDIT_ROLES,
  CINEMA_FORMATS,
  CINEMA_IDENTITY_TAGS,
  CINEMA_MADE_BY_VALUES,
  CINEMA_SUBMISSION_STATUSES,
} from "./api/cinema.types";
import {
  CREDIT_ROLE_LABEL_KEYS,
  FORMAT_LABEL_KEYS,
  IDENTITY_TAG_LABEL_KEYS,
  MADE_BY_LABEL_KEYS,
  SORT_LABEL_KEYS,
  SUBMISSION_STATUS_LABEL_KEYS,
  countryName,
  formatDurationLabel,
  formatTimecode,
  initialsOf,
  personaLinkFor,
  splitDisplayName,
  tintForId,
} from "./cinemaLabels";
import { cinemaFilmmakerPath } from "./cinemaPaths";

describe("cinemaLabels", () => {
  it("every vocabulary value has a label key", () => {
    for (const value of CINEMA_FORMATS) {
      expect(FORMAT_LABEL_KEYS[value]).toMatch(/^cinema:/);
    }
    for (const value of CINEMA_MADE_BY_VALUES) {
      expect(MADE_BY_LABEL_KEYS[value]).toMatch(/^cinema:/);
    }
    for (const value of CINEMA_IDENTITY_TAGS) {
      expect(IDENTITY_TAG_LABEL_KEYS[value]).toMatch(
        /^cinema:submit\.option\.identity\./,
      );
    }
    for (const value of CINEMA_CREDIT_ROLES) {
      expect(CREDIT_ROLE_LABEL_KEYS[value]).toMatch(/^cinema:live\.role\./);
    }
    for (const value of CINEMA_SUBMISSION_STATUSES) {
      expect(SUBMISSION_STATUS_LABEL_KEYS[value]).toBeTruthy();
    }
  });

  it("every sort option has a label key", () => {
    for (const value of CINEMA_BROWSE_SORTS) {
      expect(SORT_LABEL_KEYS[value], value).toBeTruthy();
    }
  });

  it("splits names on the last word", () => {
    expect(splitDisplayName("Maria Vasconcelos")).toEqual({
      pre: "Maria ",
      em: "Vasconcelos",
    });
    expect(splitDisplayName("Cher")).toEqual({ pre: "", em: "Cher" });
    expect(splitDisplayName("   ")).toEqual({ pre: "", em: "" });
  });

  it("takes initials from the first and last word", () => {
    expect(initialsOf("maria de vasconcelos")).toBe("MV");
    expect(initialsOf("Cher")).toBe("C");
    expect(initialsOf("  ")).toBe("");
  });

  it("formats durations and timecodes", () => {
    const t = ((key: string, values?: Record<string, unknown>) =>
      `${key}:${JSON.stringify(values)}`) as unknown as TFunction;
    expect(formatDurationLabel(null, t)).toBeNull();
    expect(formatDurationLabel(0, t)).toBeNull();
    expect(formatDurationLabel(5520, t)).toContain('"hours":1,"minutes":32');
    expect(formatDurationLabel(20, t)).toContain('"minutes":1');
    expect(formatTimecode(65)).toBe("1:05");
    expect(formatTimecode(3725)).toBe("1:02:05");
  });

  it("names countries and falls back to the code", () => {
    expect(countryName("PT", "en")).toBe("Portugal");
    expect(countryName("not-a-code", "en")).toBe("not-a-code");
  });

  it("tints are stable", () => {
    expect(tintForId("abc")).toBe(tintForId("abc"));
  });

  it("links a director persona to the filmmaker page", () => {
    expect(
      personaLinkFor({ handle: "ana", kind: "musician" }, ["director"]),
    ).toBe(cinemaFilmmakerPath("ana"));
    expect(
      personaLinkFor({ handle: "ana", kind: "musician" }, ["composer"]),
    ).toBe("/p/ana");
  });
});
