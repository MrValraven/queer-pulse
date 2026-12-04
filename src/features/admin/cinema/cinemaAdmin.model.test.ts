import { describe, expect, it } from "vitest";
import { ApiError } from "../../../shared/api/client";
import { UploadTransferError } from "../../../shared/upload/uploadTransfer";
import {
  CINEMA_CAPTION_AVAILABILITY,
  CINEMA_CAPTION_TRACK_STATUSES,
  CINEMA_CREDIT_ROLES,
  CINEMA_CURATOR_ROLES,
  CINEMA_FORMATS,
  CINEMA_MOODS,
  CINEMA_OPEN_CALL_TYPES,
  CINEMA_SUBMISSION_STATUSES,
  CINEMA_TAKEDOWN_REASONS,
  CINEMA_TITLE_KINDS,
  CINEMA_ADMIN_TITLE_FILTERS,
} from "../../cinema/api/cinema.types";
import {
  CINEMA_ADMIN_FILTER_LABEL_KEY,
  CINEMA_CAPTION_AVAILABILITY_LABEL_KEY,
  CINEMA_CAPTION_TRACK_STATUS_LABEL_KEY,
  CINEMA_CREDIT_ROLE_LABEL_KEY,
  CINEMA_CURATOR_ROLE_LABEL_KEY,
  CINEMA_FORMAT_LABEL_KEY,
  CINEMA_MOOD_LABEL_KEY,
  CINEMA_OPEN_CALL_TYPE_LABEL_KEY,
  CINEMA_SUBMISSION_STATUS_LABEL_KEY,
  CINEMA_TAKEDOWN_REASON_LABEL_KEY,
  CINEMA_TITLE_KIND_LABEL_KEY,
  CinemaCaptionFileError,
  addWeeksIso,
  canRestoreCinemaTitle,
  cinemaAdminTabsFor,
  cinemaAdminTitleStateOf,
  cinemaFailureLine,
  cinemaMondayOf,
  cinemaPublishBlockerOf,
  cinemaSlugFromTitle,
  defaultKindForRuntime,
  isCinemaTitlePolling,
  isMondayIso,
} from "./cinemaAdmin.model";

describe("cinemaAdmin.model", () => {
  it("computes the Monday in Europe/Lisbon", () => {
    expect(cinemaMondayOf(new Date("2026-11-29T23:30:00Z"))).toBe("2026-11-23");
    expect(cinemaMondayOf(new Date("2026-11-30T00:30:00Z"))).toBe("2026-11-30");
    // 00:30 on Monday in Lisbon summer time.
    expect(cinemaMondayOf(new Date("2026-07-05T23:30:00Z"))).toBe("2026-07-06");
  });

  it("knows a Monday from a Tuesday", () => {
    expect(isMondayIso("2026-11-30")).toBe(true);
    expect(isMondayIso("2026-12-01")).toBe(false);
    expect(isMondayIso("2026-02-30")).toBe(false);
  });

  it("moves a plain date by whole weeks", () => {
    expect(addWeeksIso("2026-11-30", 1)).toBe("2026-12-07");
    expect(addWeeksIso("2026-01-05", -1)).toBe("2025-12-29");
  });

  it("reads removed over published", () => {
    expect(
      cinemaAdminTitleStateOf({
        status: "ready",
        publishedAt: "2026-11-01T00:00:00Z",
        removedAt: "2026-11-20T00:00:00Z",
      }),
    ).toBe("removed");
    expect(
      cinemaAdminTitleStateOf({
        status: "ready",
        publishedAt: "2026-11-01T00:00:00Z",
        removedAt: null,
      }),
    ).toBe("published");
    expect(
      cinemaAdminTitleStateOf({
        status: "processing",
        publishedAt: null,
        removedAt: null,
      }),
    ).toBe("processing");
  });

  it("names the first publish blocker", () => {
    expect(
      cinemaPublishBlockerOf({
        status: "ready",
        format: null,
        removedAt: null,
      }),
    ).toBe("cinema_publish_missing_format");
    expect(
      cinemaPublishBlockerOf({
        status: "processing",
        format: "essay",
        removedAt: null,
      }),
    ).toBe("cinema_publish_not_ready");
    expect(
      cinemaPublishBlockerOf({
        status: "ready",
        format: "essay",
        removedAt: "2026-11-20T00:00:00Z",
      }),
    ).toBe("cinema_title_removed");
    expect(
      cinemaPublishBlockerOf({
        status: "ready",
        format: "essay",
        removedAt: null,
      }),
    ).toBeNull();
  });

  it("refuses Restore for a filmmaker's withdrawal", () => {
    const removedAt = "2026-11-20T00:00:00Z";
    expect(
      canRestoreCinemaTitle({
        removedAt,
        removedReasonCode: "filmmaker_withdrawn",
      }),
    ).toBe(false);
    expect(
      canRestoreCinemaTitle({ removedAt, removedReasonCode: "rights_claim" }),
    ).toBe(true);
    expect(
      canRestoreCinemaTitle({ removedAt: null, removedReasonCode: null }),
    ).toBe(false);
  });

  it("polls while ingest, a replacement or a caption check is pending", () => {
    const idle = {
      status: "ready" as const,
      hasPendingReplacement: false,
      captionTracks: [],
    };
    expect(isCinemaTitlePolling(idle)).toBe(false);
    expect(isCinemaTitlePolling({ ...idle, status: "processing" })).toBe(true);
    expect(isCinemaTitlePolling({ ...idle, hasPendingReplacement: true })).toBe(
      true,
    );
    expect(
      isCinemaTitlePolling({
        ...idle,
        captionTracks: [
          {
            id: "t1",
            language: "en",
            label: "English",
            isClosedCaptions: false,
            status: "pending",
            errorMessage: null,
            updatedAt: "2026-11-30T00:00:00Z",
          },
        ],
      }),
    ).toBe(true);
  });

  it("builds the contract slug", () => {
    expect(cinemaSlugFromTitle("Água Viva: Parte 2")).toBe("agua-viva-parte-2");
    expect(cinemaSlugFromTitle("!!!")).toBe("film");
    expect(cinemaSlugFromTitle("a".repeat(100))).toHaveLength(80);
  });

  it("defaults a 40 minute film to a short", () => {
    expect(defaultKindForRuntime(40)).toBe("short");
    expect(defaultKindForRuntime(41)).toBe("film");
  });

  it("hides Waiting from an editorial-only viewer", () => {
    expect(cinemaAdminTabsFor(false)).not.toContain("waiting");
    expect(cinemaAdminTabsFor(false)).toHaveLength(5);
    expect(cinemaAdminTabsFor(true)).toContain("waiting");
    expect(cinemaAdminTabsFor(true)).toHaveLength(6);
  });

  it("has a label for every vocabulary value", () => {
    const vocabulary = /^admin:cinema\.vocab\./;
    const pairs: [readonly string[], Record<string, string>][] = [
      [CINEMA_TITLE_KINDS, CINEMA_TITLE_KIND_LABEL_KEY],
      [CINEMA_FORMATS, CINEMA_FORMAT_LABEL_KEY],
      [CINEMA_CREDIT_ROLES, CINEMA_CREDIT_ROLE_LABEL_KEY],
      [CINEMA_MOODS, CINEMA_MOOD_LABEL_KEY],
      [CINEMA_TAKEDOWN_REASONS, CINEMA_TAKEDOWN_REASON_LABEL_KEY],
      [CINEMA_SUBMISSION_STATUSES, CINEMA_SUBMISSION_STATUS_LABEL_KEY],
      [CINEMA_OPEN_CALL_TYPES, CINEMA_OPEN_CALL_TYPE_LABEL_KEY],
      [CINEMA_CAPTION_TRACK_STATUSES, CINEMA_CAPTION_TRACK_STATUS_LABEL_KEY],
      [CINEMA_CURATOR_ROLES, CINEMA_CURATOR_ROLE_LABEL_KEY],
      [CINEMA_CAPTION_AVAILABILITY, CINEMA_CAPTION_AVAILABILITY_LABEL_KEY],
      [CINEMA_ADMIN_TITLE_FILTERS, CINEMA_ADMIN_FILTER_LABEL_KEY],
    ];
    for (const [values, labelKeys] of pairs) {
      for (const value of values) {
        expect(labelKeys[value]).toMatch(vocabulary);
      }
    }
    expect(CINEMA_TAKEDOWN_REASON_LABEL_KEY.report_upheld).toBe(
      "admin:cinema.vocab.takedownReason.reportUpheld",
    );
  });

  describe("cinemaFailureLine", () => {
    const t = (key: string) => key;

    it("returns null without an error", () => {
      expect(cinemaFailureLine(t, "admin:cinema.x", null)).toBeNull();
    });

    it("joins the action and the Cinema cause", () => {
      const error = new ApiError(409, "Conflict", {
        code: "cinema_slug_taken",
      });
      expect(cinemaFailureLine(t, "admin:cinema.x", error)).toBe(
        "admin:cinema.x. cinema:errors.slugTaken",
      );
    });

    it("names a local caption file problem", () => {
      expect(
        cinemaFailureLine(
          t,
          "admin:cinema.x",
          new CinemaCaptionFileError("notWebvtt"),
        ),
      ).toBe("admin:cinema.x. admin:cinema.captions.problem.notWebvtt");
    });

    it("maps a refused storage PUT by its status", () => {
      const refused = Object.assign(new Error("PUT failed"), { status: 403 });
      expect(cinemaFailureLine(t, "admin:cinema.x", refused)).toBe(
        "admin:cinema.x. shared:apiError.forbidden",
      );
    });

    it("names a caption PUT that stalled as a stalled caption upload", () => {
      const stalled = new UploadTransferError("timeout");
      expect(cinemaFailureLine(t, "admin:cinema.x", stalled)).toBe(
        "admin:cinema.x. admin:cinema.captions.problem.uploadTimedOut",
      );
    });
  });
});
