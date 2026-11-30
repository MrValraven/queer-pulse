import { describe, expect, it } from "vitest";
import type { TFunction } from "../../../../shared/i18n/types";
import type {
  StudioPlaylistCardView,
  StudioReleaseCardView,
  StudioReleaseView,
  StudioTrackView,
} from "../../api/studio.adapters";
import type { StudioReleaseType } from "../../api/studio.types";
import {
  isPlaylistStoryShareable,
  isReleaseStoryShareable,
  isTrackStoryShareable,
  printedLyricLine,
  studioLyricStory,
  studioPlaylistStory,
  studioReleaseKindLine,
  studioReleaseStory,
  studioStoryBylineOf,
  studioTrackStory,
} from "./studioStoryContent";

/** Prints the key and its values, so a test reads which copy was asked for. */
const fakeT: TFunction = (key, options) =>
  options
    ? `${key}(${Object.entries(options)
        .map(([name, value]) => `${name}=${String(value)}`)
        .join(",")})`
    : key;

const displayUrl = "queerpulse.com/studio/track?id=demo-track";

/** Prints the day in ISO form, so a test reads which date was asked for. */
const fakeFormatDate = (value: Date) => value.toISOString().slice(0, 10);

const storyOptions = { t: fakeT, displayUrl, formatDate: fakeFormatDate };

function releaseWith(
  overrides: Partial<StudioReleaseCardView>,
): StudioReleaseCardView {
  return {
    id: "demo-release",
    title: "Night Bus",
    type: "album",
    typeLabelKey: "studio:releaseType.album",
    coverUrl: "https://cdn.example/cover.jpg",
    tint: "coral",
    releaseYear: "2026",
    trackCount: 12,
    publishedAt: "2026-03-01T00:00:00Z",
    isShow: false,
    artist: { id: "demo-artist", name: "Marés" },
    ...overrides,
  } as StudioReleaseCardView;
}

function trackWith(overrides: Partial<StudioTrackView>): StudioTrackView {
  return {
    id: "demo-track",
    title: "Chosen Family",
    isExplicit: false,
    contentWarnings: [],
    syncedLyrics: [
      { ms: 0, text: "We found each other on the night bus" },
      { ms: 4000, text: "" },
    ],
    release: releaseWith({}),
    ...overrides,
  } as StudioTrackView;
}

function playlistWith(
  overrides: Partial<StudioPlaylistCardView>,
): StudioPlaylistCardView {
  return {
    id: "demo-playlist",
    name: "Sunday dishes",
    credit: { kind: "member", name: "Rui" },
    coverUrls: ["https://cdn.example/a.jpg", "https://cdn.example/b.jpg"],
    tint: "jade",
    trackCount: 24,
    isPublic: true,
    ...overrides,
  } as StudioPlaylistCardView;
}

describe("studioReleaseKindLine", () => {
  const cases: Array<[StudioReleaseType, string]> = [
    [
      "album",
      "studio:share.story.kind.album(year=2026) · studio:share.story.trackCount(count=12)",
    ],
    [
      "ep",
      "studio:share.story.kind.ep(year=2026) · studio:share.story.trackCount(count=12)",
    ],
    [
      "mix",
      "studio:share.story.kind.mix(year=2026) · studio:share.story.trackCount(count=12)",
    ],
    [
      "podcast",
      "studio:share.story.kind.podcast(year=2026) · studio:share.story.episodeCount(count=12)",
    ],
    ["single", "studio:share.story.kind.single(year=2026)"],
    ["edit", "studio:share.story.kind.edit(year=2026)"],
    ["lip_sync", "studio:share.story.kind.lip_sync(year=2026)"],
  ];

  it.each(cases)("prints the %s kind line", (type, expected) => {
    // The adapters set isShow for podcast releases.
    const release = releaseWith({ type, isShow: type === "podcast" });
    expect(studioReleaseKindLine(release, fakeT)).toBe(expected);
  });

  it("prints the type label alone for a release with no year", () => {
    expect(
      studioReleaseKindLine(
        releaseWith({
          type: "single",
          typeLabelKey: "studio:releaseType.single",
          releaseYear: null,
        }),
        fakeT,
      ),
    ).toBe("studio:releaseType.single");
  });
});

describe("studioTrackStory", () => {
  it("names the release a track comes from", () => {
    const story = studioTrackStory(trackWith({}), storyOptions);
    expect(story).toEqual({
      kind: "track",
      title: "Chosen Family",
      byline: "Marés",
      kindLine: "studio:share.story.trackFrom(release=Night Bus)",
      coverUrls: ["https://cdn.example/cover.jpg"],
      tint: "coral",
      displayUrl,
    });
  });

  it("prints the single's kind line for a track of a single", () => {
    const story = studioTrackStory(
      trackWith({ release: releaseWith({ type: "single" }) }),
      storyOptions,
    );
    expect(story.kind === "track" && story.kindLine).toBe(
      "studio:share.story.kind.single(year=2026)",
    );
  });

  it("calls a podcast track an episode and keeps a missing cover empty", () => {
    const story = studioTrackStory(
      trackWith({
        release: releaseWith({ type: "podcast", isShow: true, coverUrl: null }),
      }),
      storyOptions,
    );
    expect(story.kind === "track" && story.kindLine).toBe(
      "studio:share.story.episodeFrom(release=Night Bus)",
    );
    expect(story.kind === "track" && story.coverUrls).toEqual([]);
  });
});

describe("episode stories", () => {
  const showRelease = releaseWith({
    title: "Late Bloomers",
    type: "podcast",
    isShow: true,
    artist: { id: "demo-show", name: "Late Bloomers" },
  } as Partial<StudioReleaseCardView>);

  it("prints the day an episode went live", () => {
    const story = studioTrackStory(
      trackWith({
        title: "Coming out at 40",
        publishedAt: "2026-03-12T07:00:00Z",
        release: showRelease,
      }),
      storyOptions,
    );
    expect(story).toMatchObject({
      byline: "Late Bloomers",
      kindLine: "studio:share.story.episodeOn(date=2026-03-12)",
    });
  });

  it("names the show for an episode whose host has another name", () => {
    const story = studioTrackStory(
      trackWith({
        title: "Coming out at 40",
        publishedAt: "2026-03-12T07:00:00Z",
        release: {
          ...showRelease,
          artist: { ...showRelease.artist, name: "Rui" },
        },
      }),
      storyOptions,
    );
    expect(story).toMatchObject({
      byline: "Rui",
      kindLine: "studio:share.story.episodeFrom(release=Late Bloomers)",
    });
  });

  it("names the show for an episode with no readable publish date", () => {
    for (const publishedAt of [null, "not a date"]) {
      const story = studioTrackStory(
        trackWith({ publishedAt, release: showRelease }),
        storyOptions,
      );
      expect(story.kind === "track" && story.kindLine).toBe(
        "studio:share.story.episodeFrom(release=Late Bloomers)",
      );
    }
  });

  it("prints a show's name once when its host carries the same name", () => {
    const story = studioReleaseStory(showRelease, storyOptions);
    expect(story).toMatchObject({ title: "Late Bloomers", byline: "" });
  });
});

describe("studioStoryBylineOf", () => {
  it("drops a byline that repeats the title, ignoring case and spaces", () => {
    expect(studioStoryBylineOf(" late bloomers ", "Late Bloomers")).toBe("");
    expect(studioStoryBylineOf("LATE BLOOMERS", "late bloomers")).toBe("");
  });

  it("keeps a byline that differs from the title", () => {
    expect(studioStoryBylineOf("Marés", "Night Bus")).toBe("Marés");
    expect(studioStoryBylineOf("Marés", "")).toBe("Marés");
  });
});

describe("printedLyricLine", () => {
  it("trims a trailing comma, semicolon or colon", () => {
    expect(printedLyricLine("Mãe deixou a chave por baixo da pedra,")).toBe(
      "Mãe deixou a chave por baixo da pedra",
    );
    expect(printedLyricLine("and then;")).toBe("and then");
    expect(printedLyricLine("she said: ")).toBe("she said");
    expect(printedLyricLine("so, ; :")).toBe("so");
  });

  it("keeps a stop, an exclamation, a question and an ellipsis", () => {
    for (const line of ["Eu não voltei.", "Stay!", "Why?", "and then…"]) {
      expect(printedLyricLine(line)).toBe(line);
    }
  });

  it("keeps a line made only of trailing punctuation as written", () => {
    expect(printedLyricLine(",")).toBe(",");
  });
});

describe("studioReleaseStory and studioPlaylistStory", () => {
  it("builds the release story from the release card", () => {
    const story = studioReleaseStory(releaseWith({}), storyOptions);
    expect(story.kind).toBe("release");
    expect(story.kind !== "lyric" && story.byline).toBe("Marés");
  });

  it("builds the playlist story with the curator and every cover", () => {
    const story = studioPlaylistStory(playlistWith({}), storyOptions);
    expect(story).toMatchObject({
      kind: "playlist",
      title: "Sunday dishes",
      byline: "Rui",
      kindLine: "studio:share.story.playlist(count=24)",
      coverUrls: ["https://cdn.example/a.jpg", "https://cdn.example/b.jpg"],
      tint: "jade",
    });
  });
});

describe("studioLyricStory", () => {
  const options = { t: fakeT, displayUrl, hideExplicit: true };

  it("builds a story for a shown line", () => {
    expect(studioLyricStory(trackWith({}), 0, options)).toEqual({
      kind: "lyric",
      line: "We found each other on the night bus",
      trackTitle: "Chosen Family",
      byline: "Marés · Night Bus",
      coverUrl: "https://cdn.example/cover.jpg",
      tint: "coral",
      displayUrl,
    });
  });

  it("prints the line without the comma that leads into the next one", () => {
    const track = trackWith({
      syncedLyrics: [{ ms: 0, text: "We found each other on the night bus," }],
    });
    expect(studioLyricStory(track, 0, options)).toMatchObject({
      line: "We found each other on the night bus",
    });
  });

  it("returns null for a warned track", () => {
    expect(
      studioLyricStory(trackWith({ contentWarnings: ["police"] }), 0, options),
    ).toBeNull();
  });

  it("returns null for a withheld track", () => {
    expect(
      studioLyricStory(trackWith({ isWithheld: true }), 0, options),
    ).toBeNull();
  });

  it("lets an explicit line through only while the member shows explicit tracks", () => {
    const explicitTrack = trackWith({ isExplicit: true });
    expect(
      studioLyricStory(explicitTrack, 0, { ...options, hideExplicit: false }),
    ).toMatchObject({
      kind: "lyric",
      line: "We found each other on the night bus",
    });
    expect(
      studioLyricStory(explicitTrack, 0, { ...options, hideExplicit: true }),
    ).toBeNull();
  });

  it("returns null for an explicit track the member hides", () => {
    expect(
      studioLyricStory(trackWith({ isExplicit: true }), 0, options),
    ).toBeNull();
  });

  it("returns null for an empty, out of range or absent line", () => {
    expect(studioLyricStory(trackWith({}), 1, options)).toBeNull();
    expect(studioLyricStory(trackWith({}), 40, options)).toBeNull();
    expect(studioLyricStory(trackWith({}), undefined, options)).toBeNull();
  });
});

describe("isTrackStoryShareable", () => {
  const cases: Array<[string, Partial<StudioTrackView>, boolean]> = [
    ["a live track on a published release", {}, true],
    [
      "a track whose release has no publish date",
      { release: releaseWith({ publishedAt: null }) },
      false,
    ],
    ["a track of a withdrawn release", { isReleaseWithdrawn: true }, false],
    ["a withheld track", { isWithheld: true }, false],
    ["a draft episode", { isDraft: true }, false],
  ];

  it.each(cases)("%s", (_label, overrides, expected) => {
    expect(isTrackStoryShareable(trackWith(overrides))).toBe(expected);
  });
});

describe("isReleaseStoryShareable", () => {
  const cases: Array<[StudioReleaseView["status"], boolean, boolean]> = [
    ["published", false, true],
    ["published", true, false],
    ["draft", false, false],
    ["scheduled", false, false],
    ["taken_down", false, false],
  ];

  it.each(cases)(
    "status %s with preview %s gives %s",
    (status, isPreview, expected) => {
      expect(isReleaseStoryShareable({ status, isPreview })).toBe(expected);
    },
  );
});

describe("isPlaylistStoryShareable", () => {
  it("allows public playlists only", () => {
    expect(isPlaylistStoryShareable({ isPublic: true })).toBe(true);
    expect(isPlaylistStoryShareable({ isPublic: false })).toBe(false);
  });
});
