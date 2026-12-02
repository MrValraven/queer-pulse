import { describe, expect, it } from "vitest";
import {
  NO_CINEMA_SUBMISSION_VIDEO,
  type CinemaSubmissionMine,
  type CinemaSubmissionStatus,
  type CinemaSubmissionVideoStatus,
} from "../api/cinema.types";
import { cinemaSubmissionPollMs } from "./cinemaSubmissionPolling";

function row(
  videoStatus: CinemaSubmissionVideoStatus,
  id = "s1",
  status: CinemaSubmissionStatus = "received",
): CinemaSubmissionMine {
  return {
    id,
    status,
    title: "Mar de Dentro",
    format: "documentary",
    posterUrl: null,
    openCall: null,
    persona: null,
    createdAt: "2026-12-01T10:00:00.000Z",
    decidedAt: null,
    decisionNote: null,
    video: { ...NO_CINEMA_SUBMISSION_VIDEO, status: videoStatus },
    hasScreenerLink: false,
  };
}

describe("cinemaSubmissionPollMs", () => {
  it("polls while the provider processes a file", () =>
    expect(cinemaSubmissionPollMs([row("processing")], new Set())).toBe(
      15_000,
    ));

  it("polls a finished upload until the server sees it", () =>
    expect(
      cinemaSubmissionPollMs([row("awaiting_upload", "s1")], new Set(["s1"])),
    ).toBe(15_000));

  it("stops polling an abandoned upload", () =>
    expect(
      cinemaSubmissionPollMs([row("awaiting_upload", "s1")], new Set()),
    ).toBe(false));

  it("stops polling once every file is ready or failed", () =>
    expect(
      cinemaSubmissionPollMs(
        [row("ready", "s1"), row("failed", "s2")],
        new Set(["s1"]),
      ),
    ).toBe(false));

  it("polls a processing file while the submission is in review", () =>
    expect(
      cinemaSubmissionPollMs([row("processing", "s1", "in_review")], new Set()),
    ).toBe(15_000));

  it("does not poll a withdrawn submission whose file was processing", () =>
    expect(
      cinemaSubmissionPollMs(
        [row("processing", "s1", "withdrawn")],
        new Set(["s1"]),
      ),
    ).toBe(false));

  it("does not poll a decided submission that waits for its upload", () =>
    expect(
      cinemaSubmissionPollMs(
        [row("awaiting_upload", "s1", "declined")],
        new Set(["s1"]),
      ),
    ).toBe(false));

  it("does not poll before the list is read", () =>
    expect(cinemaSubmissionPollMs(undefined, new Set(["s1"]))).toBe(false));
});
