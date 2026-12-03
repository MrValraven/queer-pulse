import { describe, expect, it } from "vitest";
import {
  CINEMA_AUDIT_ACTIONS,
  CINEMA_FILM_DELIVERIES,
  CINEMA_LANDING_JOIN_SOURCE,
  CINEMA_SUBMISSION_VIDEO_STATUSES,
  CINEMA_VIDEO_FAILURE_REASONS,
  CINEMA_ERROR_CODES,
  CINEMA_LIMITS,
  CINEMA_MADE_BY_GROUPS,
  CINEMA_MADE_BY_VALUES,
  CINEMA_PATTERNS,
  CINEMA_UPLOAD_KIND,
} from "./cinema.types";

// Contract section 5 and its cross-plan handoff codes, plus the 12 follow-up codes
// and the SEC-145 self-review code, plus the device-only not-a-video code.
const EXPECTED_ERROR_CODE_COUNT = 72;

describe("cinema.types vocabularies", () => {
  it("mirrors the contract's made-by values", () => {
    expect(CINEMA_MADE_BY_VALUES).toEqual([
      "trans",
      "lesbian",
      "gay",
      "bi",
      "non-binary",
      "queer",
      "intersex",
      "asexual",
      "members",
    ]);
  });

  it("groups trans filmmakers from both trans tags", () => {
    expect(CINEMA_MADE_BY_GROUPS.trans).toEqual(["trans-woman", "trans-man"]);
  });

  it("accepts a regional caption language and refuses a lowercase region", () => {
    expect(CINEMA_PATTERNS.captionLanguage.test("pt-BR")).toBe(true);
    expect(CINEMA_PATTERNS.captionLanguage.test("pt-br")).toBe(false);
  });

  it("lists every contract error code once", () => {
    expect(CINEMA_ERROR_CODES).toHaveLength(EXPECTED_ERROR_CODE_COUNT);
    expect(new Set(CINEMA_ERROR_CODES).size).toBe(EXPECTED_ERROR_CODE_COUNT);
  });

  it("mirrors the follow-up vocabularies", () => {
    expect(CINEMA_SUBMISSION_VIDEO_STATUSES).toEqual([
      "none",
      "awaiting_upload",
      "processing",
      "ready",
      "failed",
    ]);
    expect(CINEMA_FILM_DELIVERIES).toEqual(["upload", "link"]);
    expect(CINEMA_LANDING_JOIN_SOURCE).toBe("cinema_landing");
    expect(CINEMA_LIMITS.submissionVideoMaxBytes).toBe(20 * 1024 ** 3);
    expect(CINEMA_LIMITS.feedNewFilmsMax).toBe(6);
  });

  it("lists every video failure reason as an error code", () => {
    for (const reason of CINEMA_VIDEO_FAILURE_REASONS) {
      expect(CINEMA_ERROR_CODES).toContain(reason);
    }
  });

  it("includes the cross-plan handoff error codes", () => {
    expect(CINEMA_ERROR_CODES).toContain("cinema_takedown_report_mismatch");
    expect(CINEMA_ERROR_CODES).toContain("cinema_takedown_report_not_open");
    expect(CINEMA_ERROR_CODES).toContain("cinema_captions_file_missing");
    expect(CINEMA_ERROR_CODES).toContain("cinema_storage_unavailable");
  });

  it("lists every audit action once", () => {
    expect(CINEMA_AUDIT_ACTIONS).toHaveLength(39);
    expect(new Set(CINEMA_AUDIT_ACTIONS).size).toBe(39);
  });

  it("keeps the upload kinds and byte limits the backend presigns with", () => {
    expect(CINEMA_UPLOAD_KIND).toEqual({
      poster: "cinema-poster",
      captions: "cinema-captions",
    });
    expect(CINEMA_LIMITS.posterMaxBytes).toBe(10 * 1024 * 1024);
    expect(CINEMA_LIMITS.captionsMaxBytes).toBe(2 * 1024 * 1024);
  });
});
