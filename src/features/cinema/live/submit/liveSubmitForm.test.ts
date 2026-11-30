import { describe, expect, it } from "vitest";
import {
  EMPTY_LIVE_SUBMIT_DRAFT,
  firstBlockedNote,
  liveSubmitBlockerKey,
  parseTimecodeRange,
  toCreateSubmissionBody,
  type LiveSubmitDraft,
} from "./liveSubmitForm";

const NOW = new Date("2026-11-30T12:00:00Z");

const filledDraft: LiveSubmitDraft = {
  ...EMPTY_LIVE_SUBMIT_DRAFT,
  title: "  My film ",
  directorName: "Rita Sá",
  year: "2025",
  runtimeMinutes: "18",
  format: "documentary",
  synopsis: "Two sisters, one house, one summer.",
  screenerUrl: "https://vimeo.test/screener",
  contentNotes: [{ topic: "", detail: "", timecode: "" }],
  captionAvailability: "have",
  captionLanguages: ["pt", "en"],
  rightsConfirmed: true,
};

describe("parseTimecodeRange", () => {
  it("parses timecodes", () => {
    expect(parseTimecodeRange("")).toBeNull();
    expect(parseTimecodeRange("   ")).toBeNull();
    expect(parseTimecodeRange("12:04")).toEqual({
      startSeconds: 724,
      endSeconds: null,
    });
    expect(parseTimecodeRange("1:02:05")).toEqual({
      startSeconds: 3725,
      endSeconds: null,
    });
    expect(parseTimecodeRange("12:04-13:10")).toEqual({
      startSeconds: 724,
      endSeconds: 790,
    });
    expect(parseTimecodeRange("12:04 - 13:10")).toEqual({
      startSeconds: 724,
      endSeconds: 790,
    });
    expect(parseTimecodeRange("13:10-12:04")).toBe("invalid");
    expect(parseTimecodeRange("12:75")).toBe("invalid");
    expect(parseTimecodeRange("1:75:00")).toBe("invalid");
    expect(parseTimecodeRange("twelve")).toBe("invalid");
    expect(parseTimecodeRange("12")).toBe("invalid");
    expect(parseTimecodeRange("12:04-13:10-14:00")).toBe("invalid");
  });
});

describe("liveSubmitBlockerKey", () => {
  it("lets a filled draft through every step", () => {
    expect(liveSubmitBlockerKey(0, filledDraft, NOW)).toBeNull();
    expect(liveSubmitBlockerKey(1, filledDraft, NOW)).toBeNull();
    expect(liveSubmitBlockerKey(2, filledDraft, NOW)).toBeNull();
    expect(liveSubmitBlockerKey(3, filledDraft, NOW)).toBeNull();
  });

  it("blocks a screener that is not https", () => {
    expect(
      liveSubmitBlockerKey(
        0,
        { ...filledDraft, screenerUrl: "http://x.test/f" },
        new Date(),
      ),
    ).toBe("cinema:live.submit.blocker.screener");
    expect(
      liveSubmitBlockerKey(0, { ...filledDraft, screenerUrl: "vimeo" }, NOW),
    ).toBe("cinema:live.submit.blocker.screener");
  });

  it("names each missing film field in order", () => {
    expect(liveSubmitBlockerKey(0, { ...filledDraft, title: " " }, NOW)).toBe(
      "cinema:live.submit.blocker.title",
    );
    expect(
      liveSubmitBlockerKey(0, { ...filledDraft, directorName: "" }, NOW),
    ).toBe("cinema:live.submit.blocker.directorName");
    expect(liveSubmitBlockerKey(0, { ...filledDraft, format: "" }, NOW)).toBe(
      "cinema:live.submit.blocker.format",
    );
    expect(
      liveSubmitBlockerKey(0, { ...filledDraft, runtimeMinutes: "601" }, NOW),
    ).toBe("cinema:live.submit.blocker.runtime");
    expect(
      liveSubmitBlockerKey(0, { ...filledDraft, runtimeMinutes: "1.5" }, NOW),
    ).toBe("cinema:live.submit.blocker.runtime");
    expect(liveSubmitBlockerKey(0, { ...filledDraft, year: "1887" }, NOW)).toBe(
      "cinema:live.submit.blocker.year",
    );
    expect(liveSubmitBlockerKey(0, { ...filledDraft, year: "2028" }, NOW)).toBe(
      "cinema:live.submit.blocker.year",
    );
    expect(
      liveSubmitBlockerKey(0, { ...filledDraft, year: "2027" }, NOW),
    ).toBeNull();
    expect(liveSubmitBlockerKey(0, { ...filledDraft, synopsis: "" }, NOW)).toBe(
      "cinema:live.submit.blocker.synopsis",
    );
  });

  it("asks for a topic on a note with detail and a readable timecode", () => {
    expect(
      liveSubmitBlockerKey(
        0,
        {
          ...filledDraft,
          contentNotes: [{ topic: "", detail: "A fall", timecode: "" }],
        },
        NOW,
      ),
    ).toBe("cinema:live.submit.blocker.noteTopic");
    expect(
      liveSubmitBlockerKey(
        0,
        {
          ...filledDraft,
          contentNotes: [{ topic: "Grief", detail: "", timecode: "12:75" }],
        },
        NOW,
      ),
    ).toBe("cinema:live.submit.blocker.noteTimecode");
  });

  it("caps caption languages and needs the rights confirmation", () => {
    expect(
      liveSubmitBlockerKey(
        1,
        {
          ...filledDraft,
          captionLanguages: Array.from({ length: 11 }, (_v, i) => `l${i}`),
        },
        NOW,
      ),
    ).toBe("cinema:live.submit.blocker.captionLanguages");
    expect(
      liveSubmitBlockerKey(2, { ...filledDraft, rightsConfirmed: false }, NOW),
    ).toBe("cinema:live.submit.blocker.rights");
  });
});

describe("firstBlockedNote", () => {
  it("names the first note at fault and its field", () => {
    expect(
      firstBlockedNote([
        { topic: "Grief", detail: "", timecode: "12:04" },
        { topic: "Fire", detail: "", timecode: "nope" },
        { topic: "", detail: "A fall", timecode: "" },
      ]),
    ).toEqual({ index: 1, field: "noteTimecode" });
    expect(
      firstBlockedNote([{ topic: "", detail: "", timecode: "1:00" }]),
    ).toEqual({ index: 0, field: "noteTopic" });
    expect(
      firstBlockedNote([{ topic: "", detail: "", timecode: "" }]),
    ).toBeNull();
  });
});

describe("toCreateSubmissionBody", () => {
  it("builds the body the contract expects", () => {
    const body = toCreateSubmissionBody(
      {
        ...filledDraft,
        country: "OTHER",
        year: "",
        captionAvailability: "none",
        captionLanguages: ["pt"],
      },
      { termsVersion: "cinema-screening-2026-11", openCallId: null },
    );
    expect(body).toMatchObject({
      country: null,
      year: null,
      rightsConfirmed: true,
      termsVersion: "cinema-screening-2026-11",
    });
    expect(body.captionLanguages ?? []).toEqual([]);
  });

  it("trims, nulls empty optionals and converts note timecodes", () => {
    const body = toCreateSubmissionBody(
      {
        ...filledDraft,
        language: "other",
        statement: "   ",
        notesForTeam: " Password: rio ",
        contentNotes: [
          { topic: " Grief ", detail: "", timecode: "12:04-13:10" },
          { topic: "", detail: "", timecode: "" },
        ],
      },
      { termsVersion: "cinema-screening-2026-11", openCallId: "call-1" },
    );
    expect(body).toMatchObject({
      title: "My film",
      language: null,
      country: "PT",
      year: 2025,
      runtimeMinutes: 18,
      statement: null,
      originalTitle: null,
      notes: "Password: rio",
      openCallId: "call-1",
      captionLanguages: ["pt", "en"],
    });
    expect(body.contentNotes).toEqual([
      { topic: "Grief", detail: null, startSeconds: 724, endSeconds: 790 },
    ]);
  });
});
