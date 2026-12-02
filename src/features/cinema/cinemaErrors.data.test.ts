import { describe, expect, it } from "vitest";
import { ApiError } from "../../shared/api/client";
import { CINEMA_ERROR_CODES } from "./api/cinema.types";
import {
  CINEMA_ERROR_MESSAGE_KEY,
  cinemaErrorCodeOf,
  cinemaErrorMessageKeyOf,
  isCinemaErrorCode,
} from "./cinemaErrors.data";

describe("cinemaErrorMessageKeyOf", () => {
  it("maps every contract code to its own cinema:errors key", () => {
    for (const code of CINEMA_ERROR_CODES) {
      expect(CINEMA_ERROR_MESSAGE_KEY[code]).toMatch(
        /^cinema:errors\.[a-z][A-Za-z]+$/,
      );
    }
    expect(CINEMA_ERROR_MESSAGE_KEY.cinema_access_required).toBe(
      "cinema:errors.accessRequired",
    );
    expect(CINEMA_ERROR_MESSAGE_KEY.cinema_captions_not_webvtt).toBe(
      "cinema:errors.captionsNotWebvtt",
    );
  });

  it("gives every code a distinct key", () => {
    const keys = Object.values(CINEMA_ERROR_MESSAGE_KEY);
    expect(new Set(keys).size).toBe(CINEMA_ERROR_CODES.length);
    expect(Object.keys(CINEMA_ERROR_MESSAGE_KEY)).toHaveLength(
      CINEMA_ERROR_CODES.length,
    );
  });

  it("names the cause of the three cross-plan handoff codes", () => {
    expect(CINEMA_ERROR_MESSAGE_KEY.cinema_takedown_report_mismatch).toBe(
      "cinema:errors.takedownReportMismatch",
    );
    expect(CINEMA_ERROR_MESSAGE_KEY.cinema_takedown_report_not_open).toBe(
      "cinema:errors.takedownReportNotOpen",
    );
    expect(CINEMA_ERROR_MESSAGE_KEY.cinema_captions_file_missing).toBe(
      "cinema:errors.captionsFileMissing",
    );
  });

  it("maps the follow-up codes to their own lines", () => {
    expect(CINEMA_ERROR_MESSAGE_KEY.cinema_screener_url_required).toBe(
      "cinema:errors.screenerUrlRequired",
    );
    expect(CINEMA_ERROR_MESSAGE_KEY.cinema_submission_file_needs_draft).toBe(
      "cinema:errors.submissionFileNeedsDraft",
    );
    expect(CINEMA_ERROR_MESSAGE_KEY.cinema_video_processing_failed).toBe(
      "cinema:errors.videoProcessingFailed",
    );
    expect(CINEMA_ERROR_MESSAGE_KEY.cinema_submission_video_not_ready).toBe(
      "cinema:errors.submissionVideoNotReady",
    );
  });

  it("names the cinema code's own line", () => {
    const error = new ApiError(409, "taken", {
      statusCode: 409,
      code: "cinema_slug_taken",
      message: "x",
    });
    expect(cinemaErrorMessageKeyOf(error)).toEqual({
      key: "cinema:errors.slugTaken",
    });
    expect(cinemaErrorCodeOf(error)).toBe("cinema_slug_taken");
    expect(isCinemaErrorCode(error, "cinema_slug_taken")).toBe(true);
    expect(isCinemaErrorCode(error, "cinema_title_not_found")).toBe(false);
  });

  it("falls back to the shared cause for an uncoded 409", () => {
    expect(cinemaErrorMessageKeyOf(new ApiError(409, "x"))).toEqual({
      key: "shared:apiError.reasonConflict",
    });
  });

  it("names a lost connection when the request never reached us", () => {
    expect(cinemaErrorMessageKeyOf(new TypeError("Failed to fetch"))).toEqual({
      key: "shared:apiError.noConnection",
    });
  });

  it("ignores a code from another feature", () => {
    expect(
      cinemaErrorCodeOf(new ApiError(409, "x", { code: "studio_slug_taken" })),
    ).toBeNull();
  });
});
