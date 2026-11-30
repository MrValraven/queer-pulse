import { act, renderHook, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import type { HlsInstance } from "./cinemaHlsLoader";
import { CINEMA_CAPTION_PREFERENCE_KEY } from "./cinemaCaptionPreference";
import { useCinemaCaptionTracks } from "./useCinemaCaptionTracks";

const fakeHlsModule = vi.hoisted(() => {
  type Listener = () => void;
  type FakeSubtitleTrack = { lang?: string; name: string };
  /** Mirrors hls.js 1.7: the subtitleTrack setter fires SUBTITLE_TRACK_SWITCH. */
  class FakeHls {
    static Events = {
      ERROR: "hlsError",
      SUBTITLE_TRACKS_UPDATED: "hlsSubtitleTracksUpdated",
      SUBTITLE_TRACK_SWITCH: "hlsSubtitleTrackSwitch",
    };
    subtitleTracks: FakeSubtitleTrack[] = [];
    subtitleDisplay = false;
    private trackIndex = -1;
    readonly listeners = new Map<string, Listener[]>();
    get subtitleTrack(): number {
      return this.trackIndex;
    }
    set subtitleTrack(index: number) {
      this.trackIndex = index;
      this.emit(FakeHls.Events.SUBTITLE_TRACK_SWITCH);
    }
    on(event: string, listener: Listener): void {
      this.listeners.set(event, [
        ...(this.listeners.get(event) ?? []),
        listener,
      ]);
    }
    off(event: string, listener: Listener): void {
      this.listeners.set(
        event,
        (this.listeners.get(event) ?? []).filter((entry) => entry !== listener),
      );
    }
    emit(event: string): void {
      for (const listener of this.listeners.get(event) ?? []) listener();
    }
    /** What hls.js does on a parsed manifest: announce the tracks, then pick its own default synchronously. */
    parseManifest(tracks: FakeSubtitleTrack[], defaultIndex: number): void {
      this.subtitleTracks = tracks;
      this.emit(FakeHls.Events.SUBTITLE_TRACKS_UPDATED);
      this.subtitleTrack = defaultIndex;
    }
  }
  return { FakeHls, loadHls: vi.fn(() => Promise.resolve(FakeHls)) };
});

vi.mock("./cinemaHlsLoader", () => ({
  loadHls: fakeHlsModule.loadHls,
  resetHlsLoaderForTests: vi.fn(),
}));

const { FakeHls } = fakeHlsModule;

const sessionTracks = [
  { id: "t-en", language: "en", label: "English", isClosedCaptions: false },
  { id: "t-fr", language: "fr", label: "Français", isClosedCaptions: false },
];

type SessionTrack = (typeof sessionTracks)[number];

function renderCaptions(
  subtitleTracks: { lang?: string; name: string }[],
  initialSessionTracks: readonly SessionTrack[] = sessionTracks,
) {
  const fakeHls = new FakeHls();
  fakeHls.subtitleTracks = subtitleTracks;
  const videoRef = { current: document.createElement("video") };
  const rendered = renderHook(
    (props: { sessionTracks: readonly SessionTrack[] }) =>
      useCinemaCaptionTracks({
        videoRef,
        hls: fakeHls as unknown as HlsInstance,
        sessionTracks: props.sessionTracks,
      }),
    { initialProps: { sessionTracks: initialSessionTracks } },
  );
  return { ...rendered, fakeHls };
}

async function subscribed(fakeHls: InstanceType<typeof FakeHls>) {
  await waitFor(() => expect(fakeHls.listeners.size).toBe(2));
}

describe("useCinemaCaptionTracks", () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  afterEach(() => {
    window.localStorage.clear();
  });

  it("offers only the tracks it can switch to", async () => {
    const { result } = renderCaptions([{ lang: "en", name: "English" }]);
    await waitFor(() => expect(result.current.options).toHaveLength(1));
    expect(result.current.options[0]).toEqual({
      trackId: "t-en",
      language: "en",
      label: "English",
      isClosedCaptions: false,
    });
  });

  it("picks up tracks the manifest adds later", async () => {
    const { result, fakeHls } = renderCaptions([]);
    await subscribed(fakeHls);
    act(() =>
      fakeHls.parseManifest(
        [
          { lang: "en", name: "English" },
          { lang: "fr", name: "Français" },
        ],
        -1,
      ),
    );
    expect(result.current.options.map((option) => option.trackId)).toEqual([
      "t-en",
      "t-fr",
    ]);
  });

  it("offers nothing and throws nothing when no track matches", async () => {
    const { result, fakeHls } = renderCaptions([
      { lang: "de", name: "Deutsch" },
    ]);
    await subscribed(fakeHls);
    expect(result.current.options).toEqual([]);
    expect(result.current.activeTrackId).toBeNull();
    expect(() => act(() => result.current.select(null))).not.toThrow();
  });

  it("switches hls.js subtitles and remembers the language", async () => {
    const { result, fakeHls } = renderCaptions([
      { lang: "en", name: "English" },
    ]);
    await waitFor(() => expect(result.current.options).toHaveLength(1));
    act(() => result.current.select("t-en"));
    expect(fakeHls.subtitleTrack).toBe(0);
    expect(fakeHls.subtitleDisplay).toBe(true);
    expect(result.current.activeTrackId).toBe("t-en");
    expect(window.localStorage.getItem(CINEMA_CAPTION_PREFERENCE_KEY)).toBe(
      "en",
    );
  });

  it("turns captions off", async () => {
    const { result, fakeHls } = renderCaptions([
      { lang: "en", name: "English" },
    ]);
    await waitFor(() => expect(result.current.options).toHaveLength(1));
    act(() => result.current.select("t-en"));
    act(() => result.current.select(null));
    expect(fakeHls.subtitleTrack).toBe(-1);
    expect(result.current.activeTrackId).toBeNull();
    expect(window.localStorage.getItem(CINEMA_CAPTION_PREFERENCE_KEY)).toBe(
      "off",
    );
  });

  it("applies the saved language on the first match", async () => {
    window.localStorage.setItem(CINEMA_CAPTION_PREFERENCE_KEY, "en");
    const { result, fakeHls } = renderCaptions([
      { lang: "en", name: "English" },
    ]);
    await waitFor(() => expect(result.current.activeTrackId).toBe("t-en"));
    expect(fakeHls.subtitleTrack).toBe(0);
    expect(fakeHls.subtitleDisplay).toBe(true);
  });

  it("keeps the saved language after hls.js picks its own default", async () => {
    window.localStorage.setItem(CINEMA_CAPTION_PREFERENCE_KEY, "fr");
    const { result, fakeHls } = renderCaptions([]);
    await subscribed(fakeHls);
    // A DEFAULT=YES English track: hls.js switches to index 0 right after the event.
    act(() => {
      fakeHls.subtitleDisplay = true;
      fakeHls.parseManifest(
        [
          { lang: "en", name: "English" },
          { lang: "fr", name: "Français" },
        ],
        0,
      );
    });
    await waitFor(() => expect(result.current.activeTrackId).toBe("t-fr"));
    expect(fakeHls.subtitleTrack).toBe(1);
    expect(fakeHls.subtitleDisplay).toBe(true);
  });

  it("keeps captions off after hls.js picks a DEFAULT track", async () => {
    window.localStorage.setItem(CINEMA_CAPTION_PREFERENCE_KEY, "off");
    const { result, fakeHls } = renderCaptions([]);
    await subscribed(fakeHls);
    act(() => {
      fakeHls.subtitleDisplay = true;
      fakeHls.parseManifest([{ lang: "en", name: "English" }], 0);
    });
    await waitFor(() => expect(fakeHls.subtitleTrack).toBe(-1));
    expect(result.current.activeTrackId).toBeNull();
  });

  it("follows a switch hls.js makes on its own", async () => {
    const { result, fakeHls } = renderCaptions([]);
    await subscribed(fakeHls);
    act(() => {
      fakeHls.subtitleDisplay = true;
      fakeHls.parseManifest([{ lang: "en", name: "English" }], 0);
    });
    await waitFor(() => expect(result.current.activeTrackId).toBe("t-en"));
    act(() => {
      fakeHls.subtitleTrack = -1;
    });
    expect(result.current.activeTrackId).toBeNull();
  });

  it("applies the saved language when the session's tracks arrive late", async () => {
    window.localStorage.setItem(CINEMA_CAPTION_PREFERENCE_KEY, "en");
    const { result, fakeHls, rerender } = renderCaptions(
      [{ lang: "en", name: "English" }],
      [],
    );
    await subscribed(fakeHls);
    expect(result.current.options).toEqual([]);
    expect(fakeHls.subtitleTrack).toBe(-1);
    rerender({ sessionTracks: [...sessionTracks] });
    await waitFor(() => expect(result.current.activeTrackId).toBe("t-en"));
    expect(fakeHls.subtitleTrack).toBe(0);
    expect(fakeHls.subtitleDisplay).toBe(true);
    expect(result.current.options).toHaveLength(1);
  });

  it("keeps one subscription when equal tracks arrive as a fresh array", async () => {
    const { result, fakeHls, rerender } = renderCaptions([
      { lang: "en", name: "English" },
    ]);
    await waitFor(() => expect(result.current.options).toHaveLength(1));
    const onSpy = vi.spyOn(fakeHls, "on");
    rerender({ sessionTracks: [...sessionTracks] });
    rerender({ sessionTracks: [...sessionTracks] });
    await Promise.resolve();
    expect(onSpy).not.toHaveBeenCalled();
    expect(result.current.options).toHaveLength(1);
  });
});
