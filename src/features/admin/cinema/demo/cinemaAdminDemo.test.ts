import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { ApiError } from "../../../../shared/api/client";
import { cinemaErrorCodeOf } from "../../../cinema/cinemaErrors.data";
import { DEMO_CINEMA_ACCESS_REQUESTS } from "./cinemaAdminAccessRequests.data";
import {
  DEMO_CINEMA_ADMIN_COLLECTIONS,
  DEMO_CINEMA_ADMIN_OPEN_CALLS,
  DEMO_CINEMA_ADMIN_PROGRAMME,
} from "./cinemaAdminCuration.data";
import {
  demoCreateAdminCinemaMuxUpload,
  demoCreateAdminCinemaPreview,
  demoGetAdminCinemaCounts,
  demoGetAdminCinemaTitle,
  demoGetAdminCinemaTitles,
  demoAddAdminCinemaCaptionTrack,
  demoMarkAdminCinemaUploadReceived,
  demoPublishAdminCinemaTitle,
  demoRestoreAdminCinemaTitle,
  demoTakeDownAdminCinemaTitle,
  demoUpdateAdminCinemaTitle,
} from "./cinemaAdminDemoTitles";
import {
  demoDeleteAdminCinemaCollection,
  demoPublishAdminCinemaCollection,
  demoPublishAdminCinemaOpenCall,
  demoSaveAdminCinemaProgrammeWeek,
  demoCreateAdminCinemaCollection,
  demoUpdateAdminCinemaOpenCall,
} from "./cinemaAdminDemoCuration";
import {
  demoAcceptAdminCinemaSubmission,
  demoDeclineAdminCinemaSubmission,
  demoGetAdminCinemaAccessRequests,
  demoGetAdminMemberCinemaAccess,
  demoGrantAdminCinemaAccessRequest,
  demoSetAdminCinemaSubmissionStatus,
} from "./cinemaAdminDemoQueues";
import {
  getCinemaAdminDemoState,
  resetCinemaAdminDemoStateForTests,
} from "./cinemaAdminDemoStore";
import { DEMO_CINEMA_ADMIN_PERSONAS } from "./cinemaAdminPersonas.data";
import { DEMO_CINEMA_ADMIN_SUBMISSIONS } from "./cinemaAdminSubmissions.data";
import { DEMO_CINEMA_ADMIN_TITLES } from "./cinemaAdminTitles.data";

function refusalCodeOf(action: () => unknown): string | null {
  try {
    action();
  } catch (error) {
    expect(error).toBeInstanceOf(ApiError);
    return cinemaErrorCodeOf(error);
  }
  return null;
}

const titleNamed = (slug: string) => {
  const title = DEMO_CINEMA_ADMIN_TITLES.find((row) => row.slug === slug);
  if (!title) throw new Error(`No demo title ${slug}`);
  return title;
};

beforeEach(() => {
  vi.useFakeTimers();
  vi.setSystemTime(new Date("2026-11-30T12:00:00.000Z"));
  resetCinemaAdminDemoStateForTests();
});

afterEach(() => {
  vi.useRealTimers();
});

describe("cinema admin demo store", () => {
  it("seeds every console state", () => {
    const states = new Set(
      demoGetAdminCinemaTitles({ filter: "all", q: "", page: 1 }).items.map(
        (row) => row.status,
      ),
    );
    expect([...states].sort()).toEqual([
      "awaiting_upload",
      "draft",
      "failed",
      "processing",
      "ready",
    ]);
  });

  it("seeds a film that shows the whole editor", () => {
    const film = demoGetAdminCinemaTitle(
      titleNamed("a-quiet-kind-of-thunder").id,
    );
    expect(film.captionTracks.map((track) => track.status)).toEqual([
      "ready",
      "ready",
      "pending",
    ]);
    expect(film.credits).toHaveLength(3);
    expect(film.credits[0]?.identityTags.length).toBeGreaterThan(0);
    expect(film.contentNotes).toHaveLength(2);
    expect(film.hasPhotosensitivityWarning).toBe(true);
  });

  it("filters the list the way the console tabs do", () => {
    const listFor = (
      filter: Parameters<typeof demoGetAdminCinemaTitles>[0]["filter"],
    ) => demoGetAdminCinemaTitles({ filter, q: "", page: 1 }).items.length;
    expect(listFor("removed")).toBe(2);
    expect(listFor("published")).toBe(3);
    expect(listFor("failed")).toBe(1);
    expect(
      demoGetAdminCinemaTitles({ filter: "all", q: "marigold", page: 1 }).total,
    ).toBe(1);
  });

  it("refuses to restore a film the filmmaker withdrew", () => {
    const withdrawn = DEMO_CINEMA_ADMIN_TITLES.find(
      (title) => title.removedReasonCode === "filmmaker_withdrawn",
    )!;
    expect(refusalCodeOf(() => demoRestoreAdminCinemaTitle(withdrawn.id))).toBe(
      "cinema_restore_filmmaker_withdrawn",
    );
  });

  it("restores a film taken down for a rights claim", () => {
    const claimed = DEMO_CINEMA_ADMIN_TITLES.find(
      (title) => title.removedReasonCode === "rights_claim",
    )!;
    const restored = demoRestoreAdminCinemaTitle(claimed.id);
    expect(restored.removedAt).toBeNull();
    expect(restored.removedBy).toBeNull();
  });

  it("refuses publishing with the contract's reasons", () => {
    // Status before format, as the server checks: the draft without a
    // format reads not ready until its video is ready.
    const saltRoadId = titleNamed("salt-road-letters").id;
    expect(refusalCodeOf(() => demoPublishAdminCinemaTitle(saltRoadId))).toBe(
      "cinema_publish_not_ready",
    );
    const saltRoad = getCinemaAdminDemoState().titles.find(
      (row) => row.id === saltRoadId,
    )!;
    saltRoad.status = "ready";
    expect(refusalCodeOf(() => demoPublishAdminCinemaTitle(saltRoadId))).toBe(
      "cinema_publish_missing_format",
    );
    expect(
      refusalCodeOf(() =>
        demoPublishAdminCinemaTitle(titleNamed("before-the-tide-turns").id),
      ),
    ).toBe("cinema_publish_not_ready");
    expect(
      refusalCodeOf(() =>
        demoPublishAdminCinemaTitle(titleNamed("winter-garden-tapes").id),
      ),
    ).toBe("cinema_title_removed");
    expect(
      refusalCodeOf(() =>
        demoTakeDownAdminCinemaTitle(titleNamed("winter-garden-tapes").id, {
          reasonCode: "staff_decision",
        }),
      ),
    ).toBe("cinema_title_already_removed");
  });

  it("refuses a slug another film holds", () => {
    expect(
      refusalCodeOf(() =>
        demoUpdateAdminCinemaTitle(titleNamed("salt-road-letters").id, {
          slug: "marigold-hours",
        }),
      ),
    ).toBe("cinema_slug_taken");
  });

  it("moves an uploaded film from processing to ready", () => {
    const filmId = titleNamed("before-the-tide-turns").id;
    demoCreateAdminCinemaMuxUpload(filmId);
    demoMarkAdminCinemaUploadReceived(filmId);
    expect(demoGetAdminCinemaTitle(filmId).status).toBe("processing");
    expect(refusalCodeOf(() => demoCreateAdminCinemaMuxUpload(filmId))).toBe(
      "cinema_upload_already_processing",
    );
    vi.advanceTimersByTime(2400);
    const settled = demoGetAdminCinemaTitle(filmId);
    expect(settled.status).toBe("ready");
    expect(settled.durationSeconds).toBeGreaterThan(0);
  });

  it("starts a caption track pending and settles it to ready", () => {
    const filmId = titleNamed("marigold-hours").id;
    const withTrack = demoAddAdminCinemaCaptionTrack(filmId, {
      language: "pt",
      label: "Português",
      isClosedCaptions: false,
      vttKey: "demo-key",
    });
    const trackId = withTrack.captionTracks.find(
      (track) => track.language === "pt",
    )!.id;
    expect(
      demoGetAdminCinemaTitle(filmId).captionTracks.find(
        (track) => track.id === trackId,
      )?.status,
    ).toBe("pending");
    vi.advanceTimersByTime(1500);
    expect(
      demoGetAdminCinemaTitle(filmId).captionTracks.find(
        (track) => track.id === trackId,
      )?.status,
    ).toBe("ready");
    expect(
      refusalCodeOf(() =>
        demoAddAdminCinemaCaptionTrack(filmId, {
          language: "pt",
          label: "Português",
          isClosedCaptions: false,
          vttKey: "demo-key",
        }),
      ),
    ).toBe("cinema_caption_track_exists");
  });

  it("answers a preview as a still session with the ready tracks", () => {
    const session = demoCreateAdminCinemaPreview(
      titleNamed("a-quiet-kind-of-thunder").id,
    );
    expect(session.isPreview).toBe(true);
    expect(session.hlsUrl).toBe("");
    expect(session.captionTracks).toHaveLength(2);
    expect(
      refusalCodeOf(() =>
        demoCreateAdminCinemaPreview(titleNamed("salt-road-letters").id),
      ),
    ).toBe("cinema_title_no_playable_asset");
  });
});

describe("cinema admin demo curation", () => {
  it("refuses a programme week that starts on a Tuesday", () => {
    expect(
      refusalCodeOf(() =>
        demoSaveAdminCinemaProgrammeWeek("2026-12-01", {
          picks: [{ titleId: titleNamed("marigold-hours").id }],
        }),
      ),
    ).toBe("cinema_programme_week_not_monday");
  });

  it("saves a Monday week and refuses a pick members cannot see", () => {
    const saved = demoSaveAdminCinemaProgrammeWeek("2026-12-14", {
      picks: [{ titleId: titleNamed("marigold-hours").id, note: "Start here" }],
    });
    expect(saved.picks).toHaveLength(1);
    expect(
      refusalCodeOf(() =>
        demoSaveAdminCinemaProgrammeWeek("2026-12-14", {
          picks: [{ titleId: titleNamed("winter-garden-tapes").id }],
        }),
      ),
    ).toBe("cinema_programme_title_not_visible");
  });

  it("marks the hub's week as current", () => {
    const seededCurrent = DEMO_CINEMA_ADMIN_PROGRAMME.filter(
      (week) => week.isCurrent,
    );
    expect(seededCurrent).toHaveLength(1);
    expect(seededCurrent[0]?.picks).toHaveLength(4);
  });

  it("refuses publishing an empty collection and deleting a published one", () => {
    const created = demoCreateAdminCinemaCollection({ title: "Empty shelf" });
    expect(
      refusalCodeOf(() => demoPublishAdminCinemaCollection(created.id)),
    ).toBe("cinema_collection_publish_empty");
    const published = DEMO_CINEMA_ADMIN_COLLECTIONS.find(
      (collection) => collection.status === "published",
    )!;
    expect(
      refusalCodeOf(() => demoDeleteAdminCinemaCollection(published.id)),
    ).toBe("cinema_collection_not_draft");
  });

  it("refuses publishing an open call whose deadline passed", () => {
    const draft = DEMO_CINEMA_ADMIN_OPEN_CALLS.find(
      (call) => call.status === "draft",
    )!;
    demoUpdateAdminCinemaOpenCall(draft.id, {
      deadlineAt: "2026-11-01T00:00:00.000Z",
    });
    expect(refusalCodeOf(() => demoPublishAdminCinemaOpenCall(draft.id))).toBe(
      "cinema_open_call_deadline_past",
    );
  });
});

describe("cinema admin demo queues", () => {
  it("seeds seven submissions across every status", () => {
    expect(DEMO_CINEMA_ADMIN_SUBMISSIONS).toHaveLength(7);
    expect(demoGetAdminCinemaCounts().submissionsReceived).toBe(3);
  });

  it("creates a draft film when a submission is accepted", () => {
    const received = DEMO_CINEMA_ADMIN_SUBMISSIONS.find(
      (submission) => submission.status === "received",
    )!;
    const accepted = demoAcceptAdminCinemaSubmission(received.id, {
      createDraftTitle: true,
      kind: "short",
    });
    expect(accepted.status).toBe("accepted");
    expect(accepted.createdTitle?.title).toBe(received.title);
    expect(
      refusalCodeOf(() =>
        demoDeclineAdminCinemaSubmission(received.id, { decisionNote: "No" }),
      ),
    ).toBe("cinema_submission_not_open");
    expect(
      refusalCodeOf(() =>
        demoSetAdminCinemaSubmissionStatus(received.id, {
          status: "in_review",
        }),
      ),
    ).toBe("cinema_submission_not_open");
  });

  it("pages the Waiting list 30 at a time", () => {
    expect(DEMO_CINEMA_ACCESS_REQUESTS).toHaveLength(34);
    const firstPage = demoGetAdminCinemaAccessRequests(null);
    expect(firstPage.items).toHaveLength(30);
    expect(firstPage.nextCursor).not.toBeNull();
    const secondPage = demoGetAdminCinemaAccessRequests(firstPage.nextCursor);
    expect(secondPage.items).toHaveLength(4);
    expect(secondPage.nextCursor).toBeNull();
  });

  it("removes a granted request from the Waiting list", () => {
    const before = demoGetAdminCinemaAccessRequests(null);
    const request = before.items[0]!;
    const grant = demoGrantAdminCinemaAccessRequest(request.id);
    expect(grant.userId).toBe(request.member.id);
    expect(demoGetAdminCinemaAccessRequests(null).totalCount).toBe(
      before.totalCount - 1,
    );
    expect(demoGetAdminMemberCinemaAccess(request.member.id)).not.toBeNull();
    expect(
      refusalCodeOf(() => demoGrantAdminCinemaAccessRequest(request.id)),
    ).toBe("cinema_access_request_not_found");
  });
});

describe("cinema admin demo seeds", () => {
  it("holds twelve personas across three kinds", () => {
    expect(DEMO_CINEMA_ADMIN_PERSONAS).toHaveLength(12);
    const countOf = (kind: string) =>
      DEMO_CINEMA_ADMIN_PERSONAS.filter((persona) => persona.kind === kind)
        .length;
    expect([
      countOf("filmmaker"),
      countOf("curator"),
      countOf("artist"),
    ]).toEqual([6, 4, 2]);
  });

  it("keeps demo content free of money words", () => {
    const text = JSON.stringify([
      DEMO_CINEMA_ADMIN_TITLES,
      DEMO_CINEMA_ADMIN_COLLECTIONS,
      DEMO_CINEMA_ADMIN_OPEN_CALLS,
      DEMO_CINEMA_ADMIN_SUBMISSIONS,
    ]);
    // "EUR" needs word edges: the keys hold "...ImageUrl", which hides one.
    expect(text).not.toMatch(/€|\bEUR\b|\b(price|payout|stipend|fee)\b/i);
  });
});
