import { describe, expect, it } from "vitest";
import {
  CINEMA_AUDIT_ACTIONS,
  CINEMA_ERROR_CODES,
  CINEMA_LIMITS,
  CINEMA_MADE_BY_GROUPS,
  CINEMA_MADE_BY_VALUES,
  CINEMA_PATTERNS,
  CINEMA_UPLOAD_KIND,
} from "./cinema.types";

// 51 codes in contract section 5, plus the three cross-plan handoff codes.
const EXPECTED_ERROR_CODE_COUNT = 55;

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
