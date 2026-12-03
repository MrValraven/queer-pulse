import { describe, expect, it } from "vitest";
import { NO_CINEMA_SUBMISSION_VIDEO } from "./api/cinema.types";
import {
  cinemaVideoFailureMessageKey,
  isCinemaSubmissionFilmEditable,
  isCinemaSubmissionWithoutFilm,
} from "./cinemaSubmissionFilm";

describe("cinemaSubmissionFilm", () => {
  it("reads a ready file or a screener link as a film", () => {
    expect(
      isCinemaSubmissionWithoutFilm({
        video: NO_CINEMA_SUBMISSION_VIDEO,
        hasScreenerLink: false,
      }),
    ).toBe(true);
    expect(
      isCinemaSubmissionWithoutFilm({
        video: { ...NO_CINEMA_SUBMISSION_VIDEO, status: "processing" },
        hasScreenerLink: false,
      }),
    ).toBe(true);
    expect(
      isCinemaSubmissionWithoutFilm({
        video: { ...NO_CINEMA_SUBMISSION_VIDEO, status: "ready" },
        hasScreenerLink: false,
      }),
    ).toBe(false);
    expect(
      isCinemaSubmissionWithoutFilm({
        video: NO_CINEMA_SUBMISSION_VIDEO,
        hasScreenerLink: true,
      }),
    ).toBe(false);
  });

  it("lets the film change only while the submission is open", () => {
    expect(isCinemaSubmissionFilmEditable("received")).toBe(true);
    expect(isCinemaSubmissionFilmEditable("in_review")).toBe(true);
    expect(isCinemaSubmissionFilmEditable("accepted")).toBe(false);
  });

  it("names the catalog line for a failure reason", () => {
    expect(cinemaVideoFailureMessageKey("cinema_video_too_long")).toBe(
      "cinema:errors.videoTooLong",
    );
    expect(cinemaVideoFailureMessageKey("cinema_video_no_picture")).toBe(
      "cinema:errors.videoNoPicture",
    );
  });
});
