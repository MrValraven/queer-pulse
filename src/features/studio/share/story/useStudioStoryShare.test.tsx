import type { ReactNode } from "react";
import { act, renderHook } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { clearStoryBlobCache } from "../../../../shared/storyShare/storyBlobCache";
import { awaitCatalog } from "../../../../test/awaitCatalog";
import { TestProviders } from "../../../../test/TestProviders";
import type {
  StudioPlaylistCardView,
  StudioReleaseCardView,
  StudioReleaseView,
  StudioTrackView,
} from "../../api/studio.adapters";
import { studioTrackPath } from "../../studioPaths";
import { studioLinkUrl } from "../studioLinkTarget";
import {
  studioStoryDisplayUrl,
  useStudioStoryShare,
  type StudioStorySubject,
} from "./useStudioStoryShare";

const showToast = vi.fn();
vi.mock("../../../../shared/components/feedback/useToast", () => ({
  useToast: () => ({ showToast }),
}));

const playback = vi.hoisted(() => ({ hideExplicit: false }));
vi.mock("../../api/useStudioPlaybackPreferences", async (importOriginal) => ({
  ...(await importOriginal<
    typeof import("../../api/useStudioPlaybackPreferences")
  >()),
  useStudioHideExplicit: () => playback.hideExplicit,
}));

const { renderStudioStoryBlob } = vi.hoisted(() => ({
  renderStudioStoryBlob: vi.fn<(content: unknown) => Promise<Blob>>(),
}));
vi.mock("./renderStudioStory", () => ({ renderStudioStoryBlob }));

const wrapper = ({ children }: { children: ReactNode }) => (
  <TestProviders>{children}</TestProviders>
);

function releaseCardWith(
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

function releaseWith(overrides: Partial<StudioReleaseView>): StudioReleaseView {
  return {
    ...releaseCardWith({}),
    status: "published",
    isPreview: false,
    ...overrides,
  } as StudioReleaseView;
}

function trackWith(overrides: Partial<StudioTrackView>): StudioTrackView {
  return {
    id: "demo-track",
    title: "Chosen Family",
    isExplicit: false,
    isDraft: false,
    isWithheld: false,
    isReleaseWithdrawn: false,
    contentWarnings: [],
    syncedLyrics: [
      { ms: 12_000, text: "We found each other on the night bus" },
    ],
    release: releaseCardWith({}),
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
    coverUrls: ["https://cdn.example/a.jpg"],
    tint: "jade",
    trackCount: 24,
    isPublic: true,
    ...overrides,
  } as StudioPlaylistCardView;
}

async function renderStoryHook(subject: StudioStorySubject | null) {
  const rendered = renderHook(() => useStudioStoryShare(subject), { wrapper });
  await awaitCatalog("studio");
  return rendered;
}

describe("studioStoryDisplayUrl", () => {
  it("drops the protocol, the start second and the lyric line", () => {
    expect(
      studioStoryDisplayUrl(
        "https://queerpulse.org/studio/track?id=6b1e2f9a&t=125&line=7",
      ),
    ).toBe("queerpulse.org/studio/track?id=6b1e2f9a");
    expect(
      studioStoryDisplayUrl("http://localhost:5413/studio/track?t=12&id=demo"),
    ).toBe("localhost:5413/studio/track?id=demo");
  });

  it("keeps a link with nothing to drop as it is", () => {
    expect(
      studioStoryDisplayUrl("https://queerpulse.org/studio/album?id=demo-1"),
    ).toBe("queerpulse.org/studio/album?id=demo-1");
    expect(studioStoryDisplayUrl("https://queerpulse.org/studio")).toBe(
      "queerpulse.org/studio",
    );
  });

  it("drops the ? when no other parameter is left", () => {
    expect(
      studioStoryDisplayUrl("https://queerpulse.org/studio/track?t=3&line=0"),
    ).toBe("queerpulse.org/studio/track");
  });
});

describe("useStudioStoryShare", () => {
  beforeEach(() => {
    clearStoryBlobCache();
    showToast.mockClear();
    playback.hideExplicit = false;
    renderStudioStoryBlob.mockReset();
    renderStudioStoryBlob.mockResolvedValue(
      new Blob(["png"], { type: "image/png" }),
    );
  });

  it("offers no item without a subject", async () => {
    const { result } = await renderStoryHook(null);
    expect(result.current.menuItem).toBeNull();
  });

  it("offers no item for a draft track", async () => {
    const { result } = await renderStoryHook({
      kind: "track",
      track: trackWith({ isDraft: true }),
    });
    expect(result.current.menuItem).toBeNull();
  });

  it("offers no item for a track on an unpublished release", async () => {
    const { result } = await renderStoryHook({
      kind: "track",
      track: trackWith({ release: releaseCardWith({ publishedAt: null }) }),
    });
    expect(result.current.menuItem).toBeNull();
  });

  it("offers the labelled item for a published track, linked to its page", async () => {
    const { result } = await renderStoryHook({
      kind: "track",
      track: trackWith({}),
    });
    expect(result.current.menuItem?.key).toBe("instagramStory");
    expect(result.current.menuItem?.label).toBe("Instagram story");
    expect(result.current.preview.linkToCopy).toBe(
      studioLinkUrl({
        kind: "track",
        id: "demo-track",
        startAtSeconds: null,
        name: "Chosen Family",
      }),
    );
    expect(result.current.preview.linkToCopy).toContain(
      studioTrackPath("demo-track", "Chosen Family"),
    );
    expect(result.current.preview.fileNameStem).toBe("chosen-family");
  });

  it("offers no item for a release read as a preview", async () => {
    const { result } = await renderStoryHook({
      kind: "release",
      release: releaseWith({ isPreview: true }),
    });
    expect(result.current.menuItem).toBeNull();
  });

  it("offers no item for a withheld track", async () => {
    const { result } = await renderStoryHook({
      kind: "track",
      track: trackWith({ isWithheld: true }),
    });
    expect(result.current.menuItem).toBeNull();
  });

  it("offers no item for a taken-down release", async () => {
    const { result } = await renderStoryHook({
      kind: "release",
      release: releaseWith({ status: "taken_down" }),
    });
    expect(result.current.menuItem).toBeNull();
  });

  it("offers no item for a track on a taken-down release", async () => {
    const { result } = await renderStoryHook({
      kind: "track",
      track: trackWith({ isReleaseWithdrawn: true }),
    });
    expect(result.current.menuItem).toBeNull();
  });

  it("offers no item for a lyric line on a draft track", async () => {
    const { result } = await renderStoryHook({
      kind: "lyric",
      track: trackWith({ isDraft: true }),
      lineIndex: 0,
    });
    expect(result.current.menuItem).toBeNull();
  });

  it("offers no item for a lyric line on an unpublished release", async () => {
    const { result } = await renderStoryHook({
      kind: "lyric",
      track: trackWith({ release: releaseCardWith({ publishedAt: null }) }),
      lineIndex: 0,
    });
    expect(result.current.menuItem).toBeNull();
  });

  it("offers no item for a scheduled release", async () => {
    const { result } = await renderStoryHook({
      kind: "release",
      release: releaseWith({ status: "scheduled" }),
    });
    expect(result.current.menuItem).toBeNull();
  });

  it("offers the labelled item for a published release", async () => {
    const { result } = await renderStoryHook({
      kind: "release",
      release: releaseWith({}),
    });
    expect(result.current.menuItem?.label).toBe("Instagram story");
  });

  it("offers no item for a playlist that is not public", async () => {
    const { result } = await renderStoryHook({
      kind: "playlist",
      playlist: playlistWith({ isPublic: false }),
    });
    expect(result.current.menuItem).toBeNull();
  });

  it("offers the labelled item for a public playlist", async () => {
    const { result } = await renderStoryHook({
      kind: "playlist",
      playlist: playlistWith({}),
    });
    expect(result.current.menuItem?.label).toBe("Instagram story");
  });

  it("offers no item for a lyric line the member's setting hides", async () => {
    playback.hideExplicit = true;
    const { result } = await renderStoryHook({
      kind: "lyric",
      track: trackWith({ isExplicit: true }),
      lineIndex: 0,
    });
    expect(result.current.menuItem).toBeNull();
  });

  it("offers no item for a lyric line that is missing", async () => {
    const { result } = await renderStoryHook({
      kind: "lyric",
      track: trackWith({}),
      lineIndex: 3,
    });
    expect(result.current.menuItem).toBeNull();
  });

  it("links a lyric story to its line, starting where the line starts", async () => {
    const { result } = await renderStoryHook({
      kind: "lyric",
      track: trackWith({}),
      lineIndex: 0,
    });
    expect(result.current.menuItem?.label).toBe("Instagram story");
    expect(result.current.preview.linkToCopy).toBe(
      studioLinkUrl({
        kind: "lyric",
        id: "demo-track",
        startAtSeconds: 12,
        lineIndex: 0,
        name: "Chosen Family",
      }),
    );
  });

  it("draws afresh once the playlist's printed name changes", async () => {
    const { result, rerender } = renderHook(
      ({ name }: { name: string }) =>
        useStudioStoryShare({
          kind: "playlist",
          playlist: playlistWith({ name }),
        }),
      { wrapper, initialProps: { name: "Sunday dishes" } },
    );
    await awaitCatalog("studio");
    await act(async () => {
      result.current.prepare();
      await new Promise<void>((resolve) => setTimeout(resolve, 0));
    });
    rerender({ name: "Monday dishes" });
    await act(async () => {
      result.current.prepare();
      await new Promise<void>((resolve) => setTimeout(resolve, 0));
    });

    expect(renderStudioStoryBlob).toHaveBeenCalledTimes(2);
    expect(renderStudioStoryBlob).toHaveBeenLastCalledWith(
      expect.objectContaining({ kind: "playlist", title: "Monday dishes" }),
    );
  });

  it("draws once for two surfaces showing the same track", async () => {
    const subject: StudioStorySubject = { kind: "track", track: trackWith({}) };
    const hero = await renderStoryHook(subject);
    const folded = await renderStoryHook(subject);

    await act(async () => {
      hero.result.current.prepare();
      folded.result.current.prepare();
      await new Promise<void>((resolve) => setTimeout(resolve, 0));
    });

    expect(renderStudioStoryBlob).toHaveBeenCalledTimes(1);
    expect(renderStudioStoryBlob).toHaveBeenCalledWith(
      expect.objectContaining({ kind: "track", title: "Chosen Family" }),
    );
  });
});

describe("useStudioStoryShare's printed link", () => {
  beforeEach(() => {
    clearStoryBlobCache();
    playback.hideExplicit = false;
    renderStudioStoryBlob.mockReset();
    renderStudioStoryBlob.mockResolvedValue(
      new Blob(["png"], { type: "image/png" }),
    );
  });

  it("prints a lyric link without its start and line, and copies it whole", async () => {
    const { result } = await renderStoryHook({
      kind: "lyric",
      track: trackWith({}),
      lineIndex: 0,
    });
    await act(async () => {
      result.current.prepare();
      await new Promise<void>((resolve) => setTimeout(resolve, 0));
    });
    const linkToCopy = result.current.preview.linkToCopy;
    expect(linkToCopy).toContain("line=0");
    expect(renderStudioStoryBlob).toHaveBeenCalledWith(
      expect.objectContaining({
        kind: "lyric",
        displayUrl: studioStoryDisplayUrl(linkToCopy),
      }),
    );
    const printed = renderStudioStoryBlob.mock.calls[0]?.[0] as {
      displayUrl: string;
    };
    expect(printed.displayUrl).not.toMatch(/[?&](t|line)=/);
    expect(printed.displayUrl).toContain(
      studioTrackPath("demo-track", "Chosen Family"),
    );
    expect(printed.displayUrl).not.toContain("id=");
  });

  it("copies a readable track link built from the title and the id's first eight characters", async () => {
    const { result } = await renderStoryHook({
      kind: "track",
      track: trackWith({
        id: "0f8a3c2e-5b1d-4e7a-9c3f-2a6d8b0e4f17",
        title: "Silver Hour",
      }),
    });
    expect(
      result.current.preview.linkToCopy.endsWith(
        "/studio/track/silver-hour-0f8a3c2e",
      ),
    ).toBe(true);
  });

  it("prints a readable track path without a protocol", async () => {
    const { result } = await renderStoryHook({
      kind: "track",
      track: trackWith({
        id: "0f8a3c2e-5b1d-4e7a-9c3f-2a6d8b0e4f17",
        title: "Silver Hour",
      }),
    });
    await act(async () => {
      result.current.prepare();
      await new Promise<void>((resolve) => setTimeout(resolve, 0));
    });
    const printed = renderStudioStoryBlob.mock.calls[0]?.[0] as {
      displayUrl: string;
    };
    expect(printed.displayUrl).not.toMatch(/^https?:\/\//);
    expect(
      printed.displayUrl.endsWith("/studio/track/silver-hour-0f8a3c2e"),
    ).toBe(true);
  });

  it("keeps a readable release path as it is", () => {
    expect(
      studioStoryDisplayUrl(
        "https://queerpulse.org/studio/album/night-bus-052f33ca",
      ),
    ).toBe("queerpulse.org/studio/album/night-bus-052f33ca");
  });
});
