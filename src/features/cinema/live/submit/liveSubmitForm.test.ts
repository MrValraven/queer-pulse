import { describe, expect, it } from "vitest";
import {
  EMPTY_LIVE_SUBMIT_DRAFT,
  firstBlockedNote,
  isHttpsScreener,
  liveSubmitBlockerKey,
  parseTimecodeRange,
  toCreateSubmissionBody,
  type LiveSubmitDraft,
} from "./liveSubmitForm";

const NOW = new Date("2026-11-30T12:00:00Z");

const filledDraft: LiveSubmitDraft = {
  ...EMPTY_LIVE_SUBMIT_DRAFT,
  personaId: "persona-filmmaker",
  title: "  My film ",
  directorName: "Rita Sá",
  year: "2025",
  runtimeMinutes: "18",
  format: "documentary",
  synopsis: "Two sisters, one house, one summer.",
  filmDelivery: "link",
  screenerUrl: "https://vimeo.test/screener",
  contentNotes: [{ topic: "", detail: "", timecode: "" }],
  captionAvailability: "have",
  captionLanguages: ["pt", "en"],
  rightsConfirmed: true,
};

/** A film file of the given type whose size reads as `size` bytes, without
 * allocating that many. */
function filmFileOf(size: number, type = "video/mp4"): File {
  const file = new File([], "film.mp4", { type });
  Object.defineProperty(file, "size", { value: size });
  return file;
}

const GIGABYTE = 1024 * 1024 * 1024;
const uploadDraft: LiveSubmitDraft = {
  ...filledDraft,
  filmDelivery: "upload",
  filmFile: filmFileOf(10),
  filmFileSignature: "video",
  screenerUrl: "",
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

  it("blocks the film step until a file is chosen for an upload", () => {
    expect(
      liveSubmitBlockerKey(0, { ...uploadDraft, filmFile: null }, NOW),
    ).toBe("cinema:live.submit.blocker.filmFile");
  });

  it("blocks a file over 20 GB and a file that is not a video", () => {
    expect(
      liveSubmitBlockerKey(
        0,
        { ...uploadDraft, filmFile: filmFileOf(20 * GIGABYTE + 1) },
        NOW,
      ),
    ).toBe("cinema:live.submit.blocker.filmFileSize");
    expect(
      liveSubmitBlockerKey(
        0,
        { ...uploadDraft, filmFile: filmFileOf(10, "image/png") },
        NOW,
      ),
    ).toBe("cinema:live.submit.blocker.filmFileType");
  });

  it("lets a file of exactly 20 GB through", () => {
    expect(
      liveSubmitBlockerKey(
        0,
        { ...uploadDraft, filmFile: filmFileOf(20 * GIGABYTE) },
        NOW,
      ),
    ).toBeNull();
  });

  it("needs no screener link for an upload", () => {
    expect(liveSubmitBlockerKey(0, uploadDraft, NOW)).toBeNull();
  });

  it("needs no file for a link", () => {
    expect(
      liveSubmitBlockerKey(0, { ...filledDraft, filmFile: null }, NOW),
    ).toBeNull();
  });

  it("still needs an https screener for a link", () => {
    expect(
      liveSubmitBlockerKey(
        0,
        { ...filledDraft, filmDelivery: "link", screenerUrl: "http://x.y" },
        NOW,
      ),
    ).toBe("cinema:live.submit.blocker.screener");
  });

  it("names each missing film field in order", () => {
    expect(
      liveSubmitBlockerKey(0, { ...filledDraft, personaId: null }, NOW),
    ).toBe("cinema:live.submit.blocker.persona");
    expect(
      liveSubmitBlockerKey(
        0,
        { ...filledDraft, personaId: null, title: " " },
        NOW,
      ),
    ).toBe("cinema:live.submit.blocker.persona");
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

describe("liveSubmitBlockerKey film file bytes", () => {
  it("blocks a file whose bytes are not a video", () => {
    expect(
      liveSubmitBlockerKey(
        0,
        { ...uploadDraft, filmFileSignature: "not_video" },
        NOW,
      ),
    ).toBe("cinema:live.submit.blocker.filmFileNotVideo");
  });

  it("names the wrong type ahead of the bytes, and the bytes ahead of the size", () => {
    expect(
      liveSubmitBlockerKey(
        0,
        {
          ...uploadDraft,
          filmFile: filmFileOf(10, "image/png"),
          filmFileSignature: "not_video",
        },
        NOW,
      ),
    ).toBe("cinema:live.submit.blocker.filmFileType");
    expect(
      liveSubmitBlockerKey(
        0,
        {
          ...uploadDraft,
          filmFile: filmFileOf(20 * GIGABYTE + 1),
          filmFileSignature: "not_video",
        },
        NOW,
      ),
    ).toBe("cinema:live.submit.blocker.filmFileNotVideo");
  });

  it("waits while the file's bytes are being read", () => {
    expect(
      liveSubmitBlockerKey(
        0,
        { ...uploadDraft, filmFileSignature: "checking" },
        NOW,
      ),
    ).toBe("cinema:live.submit.blocker.filmFileChecking");
    expect(
      liveSubmitBlockerKey(0, { ...uploadDraft, filmFileSignature: null }, NOW),
    ).toBe("cinema:live.submit.blocker.filmFileChecking");
  });

  it("lets a file through when its bytes could not be read", () => {
    expect(
      liveSubmitBlockerKey(
        0,
        { ...uploadDraft, filmFileSignature: "unreadable" },
        NOW,
      ),
    ).toBeNull();
  });

  it("needs no byte check for a link", () => {
    expect(
      liveSubmitBlockerKey(
        0,
        {
          ...filledDraft,
          filmFile: filmFileOf(10),
          filmFileSignature: "not_video",
        },
        NOW,
      ),
    ).toBeNull();
  });
});

describe("isHttpsScreener", () => {
  it("accepts an https link with a dotted host, trimmed", () => {
    expect(isHttpsScreener("  https://vimeo.com/123456 ")).toBe(true);
  });

  it("refuses an empty, plain http, hostless or overlong link", () => {
    expect(isHttpsScreener("")).toBe(false);
    expect(isHttpsScreener("   ")).toBe(false);
    expect(isHttpsScreener("http://vimeo.com/1")).toBe(false);
    expect(isHttpsScreener("https://localhost/1")).toBe(false);
    expect(isHttpsScreener(`https://vimeo.com/${"a".repeat(3000)}`)).toBe(
      false,
    );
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

  it("sends the delivery and no screener for an upload", () => {
    const body = toCreateSubmissionBody(
      { ...uploadDraft, screenerUrl: "https://left-over.test/film" },
      { termsVersion: "cinema-screening-2026-11", openCallId: null },
    );
    expect(body).toMatchObject({ filmDelivery: "upload", screenerUrl: null });
  });

  it("sends the trimmed screener link for a link", () => {
    const body = toCreateSubmissionBody(
      { ...filledDraft, screenerUrl: " https://vimeo.test/screener " },
      { termsVersion: "cinema-screening-2026-11", openCallId: null },
    );
    expect(body).toMatchObject({
      filmDelivery: "link",
      screenerUrl: "https://vimeo.test/screener",
    });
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
      personaId: "persona-filmmaker",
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
