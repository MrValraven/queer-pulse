import { describe, expect, it } from "vitest";
import { cinemaNoteRangeOf, formatCinemaTimecode } from "./cinemaPlayerTime";

describe("formatCinemaTimecode", () => {
  it("formats minutes and hours", () => {
    expect(formatCinemaTimecode(75)).toBe("1:15");
    expect(formatCinemaTimecode(3725)).toBe("1:02:05");
    expect(formatCinemaTimecode(0)).toBe("0:00");
  });

  it("clamps negatives to zero", () => {
    expect(formatCinemaTimecode(-12)).toBe("0:00");
  });

  it("drops fractions of a second", () => {
    expect(formatCinemaTimecode(59.9)).toBe("0:59");
  });
});

describe("cinemaNoteRangeOf", () => {
  it("formats a note's start and end", () => {
    expect(cinemaNoteRangeOf({ startSeconds: 724, endSeconds: 790 })).toEqual({
      start: "12:04",
      end: "13:10",
    });
  });

  it("keeps an open-ended note open", () => {
    expect(cinemaNoteRangeOf({ startSeconds: 60, endSeconds: null })).toEqual({
      start: "1:00",
      end: null,
    });
  });

  it("gives null when the note has no start", () => {
    expect(
      cinemaNoteRangeOf({ startSeconds: null, endSeconds: 90 }),
    ).toBeNull();
  });
});
