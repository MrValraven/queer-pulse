import { describe, expect, it } from "vitest";
import { REPORT_SUBJECT_LABEL_KEY } from "./myReports.data";
import { reasonsFor } from "./reportReasons";

describe("Cinema film report reasons", () => {
  it("offers the contract reasons for a film in order", () => {
    expect(reasonsFor("cinema_title").map((reason) => reason.code)).toEqual([
      "outing",
      "doxxing",
      "harassment",
      "hate_speech",
      "impersonation",
      "copyright",
      "discrimination",
      "untagged_explicit",
      "spam",
      "other",
    ]);
    expect(REPORT_SUBJECT_LABEL_KEY.cinema_title).toBe(
      "safety:myReports.subject.cinema_title",
    );
  });
});
