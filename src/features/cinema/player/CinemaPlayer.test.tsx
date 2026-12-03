import {
  act,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react";
import type { ReactNode } from "react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { MotionProvider } from "../../../app/providers/MotionProvider";
import type {
  CinemaContentNote,
  CinemaPlaybackSession,
} from "../api/cinema.types";
import { CinemaPlayer, type CinemaPlayerProps } from "./CinemaPlayer";

const fakeHlsModule = vi.hoisted(() => {
  type Listener = (event: string, data: unknown) => void;
  class FakeHls {
    static Events = {
      ERROR: "hlsError",
      MEDIA_ATTACHED: "hlsMediaAttached",
      SUBTITLE_TRACKS_UPDATED: "hlsSubtitleTracksUpdated",
      SUBTITLE_TRACK_SWITCH: "hlsSubtitleTrackSwitch",
    };
    static ErrorDetails = {
      MANIFEST_LOAD_ERROR: "manifestLoadError",
      MANIFEST_LOAD_TIMEOUT: "manifestLoadTimeOut",
      MANIFEST_PARSING_ERROR: "manifestParsingError",
    };
    static instances: FakeHls[] = [];
    readonly listeners = new Map<string, Listener[]>();
    readonly loadSource = vi.fn();
    readonly attachMedia = vi.fn();
    readonly destroy = vi.fn();
    readonly startLoad = vi.fn();
    readonly recoverMediaError = vi.fn();
    subtitleTracks: { lang?: string; name: string }[] = [];
    subtitleTrack = -1;
    subtitleDisplay = false;
    constructor() {
      FakeHls.instances.push(this);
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
    emit(event: string, data: unknown): void {
      for (const listener of this.listeners.get(event) ?? [])
        listener(event, data);
    }
  }
  return {
    FakeHls,
    loadHls: vi.fn(() => Promise.resolve(FakeHls)),
    hasNativeHlsSupport: vi.fn(() => false),
  };
});

vi.mock("./cinemaHlsLoader", () => ({
  loadHls: fakeHlsModule.loadHls,
  resetHlsLoaderForTests: vi.fn(),
}));

vi.mock("../hlsSupport", () => ({
  hasNativeHlsSupport: fakeHlsModule.hasNativeHlsSupport,
}));

vi.mock("../../../shared/i18n/useTranslation", () => ({
  useTranslation: () => ({ t: (key: string) => key }),
}));

const { FakeHls } = fakeHlsModule;
const HLS_URL = "https://stream.example.test/harbour-lights.m3u8";
const FRESH_HLS_URL = "https://stream.example.test/harbour-lights-fresh.m3u8";

const SESSION: CinemaPlaybackSession = {
  hlsUrl: HLS_URL,
  posterUrl: "https://image.example.test/harbour-lights.jpg",
  storyboardUrl: "https://image.example.test/harbour-lights-storyboard.vtt",
  expiresAt: "2099-01-01T00:00:00.000Z",
  resumePositionSeconds: 0,
  durationSeconds: 5400,
  captionTracks: [],
  isPreview: false,
};

const NOTES: CinemaContentNote[] = [
  {
    id: "note-fight",
    topic: "Violence",
    detail: "A fight outside a bar",
    startSeconds: 75,
    endSeconds: 140,
    position: 0,
  },
];

function Providers({ children }: { children: ReactNode }) {
  return <MotionProvider>{children}</MotionProvider>;
}

function renderPlayer(overrides: Partial<CinemaPlayerProps> = {}) {
  const props: CinemaPlayerProps = {
    session: SESSION,
    title: "Harbour Lights",
    contentNotes: NOTES,
    hasPhotosensitivityWarning: false,
    onSessionExpired: vi.fn(),
    onFailure: vi.fn(),
    onGatePassed: vi.fn(),
    ...overrides,
  };
  const rendered = render(<CinemaPlayer {...props} />, { wrapper: Providers });
  return { ...rendered, props };
}

function videoElement(): HTMLVideoElement {
  const video = document.querySelector("video");
  if (!video) throw new Error("the player rendered no <video>");
  return video;
}

/** Pins the video's position, then has hls.js answer 403 the way a run-out signed URL does. */
function expireSession(
  instance: InstanceType<typeof FakeHls>,
  positionSeconds: number,
) {
  Object.defineProperty(videoElement(), "currentTime", {
    configurable: true,
    writable: true,
    value: positionSeconds,
  });
  act(() =>
    instance.emit(FakeHls.Events.ERROR, {
      fatal: true,
      type: "networkError",
      details: "fragLoadError",
      response: { code: 403 },
    }),
  );
}

/** jsdom gives every media element a plain array for `textTracks`, while
 *  browsers give a TextTrackList, an EventTarget the caption hook listens to.
 *  An empty list stands in for a video that carries no text tracks. */
function emptyTextTrackList(): TextTrackList {
  return Object.assign(new EventTarget(), {
    length: 0,
    [Symbol.iterator]: () => ([] as TextTrack[])[Symbol.iterator](),
  }) as unknown as TextTrackList;
}

async function attachedInstance() {
  await waitFor(() => expect(FakeHls.instances).toHaveLength(1));
  const instance = FakeHls.instances[0];
  if (!instance) throw new Error("hls.js was never constructed");
  return instance;
}

describe("CinemaPlayer", () => {
  let playSpy: ReturnType<typeof vi.spyOn>;

  beforeEach(() => {
    FakeHls.instances = [];
    fakeHlsModule.loadHls.mockClear();
    fakeHlsModule.hasNativeHlsSupport.mockReturnValue(false);
    vi.stubGlobal("MediaSource", class {});
    document.documentElement.dataset.reduceMotion = "true";
    playSpy = vi
      .spyOn(HTMLMediaElement.prototype, "play")
      .mockResolvedValue(undefined);
    vi.spyOn(HTMLMediaElement.prototype, "load").mockImplementation(() => {});
    vi.spyOn(HTMLMediaElement.prototype, "textTracks", "get").mockReturnValue(
      emptyTextTrackList(),
    );
  });

  afterEach(() => {
    vi.useRealTimers();
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
    delete document.documentElement.dataset.reduceMotion;
  });

  it("shows the content notes before anything loads", () => {
    renderPlayer();
    expect(
      screen.getByRole("group", { name: "cinema:player.gate.heading" }),
    ).toBeInTheDocument();
    expect(screen.getByText("Violence")).toBeInTheDocument();
    expect(fakeHlsModule.loadHls).not.toHaveBeenCalled();
    expect(FakeHls.instances).toHaveLength(0);
    expect(videoElement().getAttribute("src")).toBeNull();
  });

  it("loads the stream and plays when Start is pressed", async () => {
    const { props } = renderPlayer();
    fireEvent.click(
      screen.getByRole("button", { name: "cinema:player.gate.startCta" }),
    );
    const instance = await attachedInstance();
    expect(instance.loadSource).toHaveBeenCalledWith(HLS_URL);
    expect(props.onGatePassed).toHaveBeenCalledTimes(1);
    expect(playSpy).not.toHaveBeenCalled();
    act(() => instance.emit(FakeHls.Events.MEDIA_ATTACHED, {}));
    await waitFor(() => expect(playSpy).toHaveBeenCalled());
  });

  it("skips the gate when the film has no notes", async () => {
    renderPlayer({ contentNotes: [] });
    expect(
      screen.queryByRole("group", { name: "cinema:player.gate.heading" }),
    ).toBeNull();
    const instance = await attachedInstance();
    expect(instance.loadSource).toHaveBeenCalledWith(HLS_URL);
  });

  it("asks for a fresh session at the current position when the session expired", async () => {
    const { props, rerender } = renderPlayer({ contentNotes: [] });
    const instance = await attachedInstance();
    expireSession(instance, 1834);
    expect(props.onSessionExpired).toHaveBeenCalledWith(1834);
    expect(screen.getByText("cinema:player.resuming")).toBeInTheDocument();
    expect(props.onFailure).not.toHaveBeenCalled();

    const onResumeApplied = vi.fn();
    rerender(
      <CinemaPlayer
        {...props}
        session={{ ...SESSION, hlsUrl: FRESH_HLS_URL }}
        contentNotes={NOTES}
        startPositionSeconds={1834}
        isGatePassed
        onResumeApplied={onResumeApplied}
      />,
    );
    expect(
      screen.queryByRole("group", { name: "cinema:player.gate.heading" }),
    ).toBeNull();
    await waitFor(() => expect(FakeHls.instances).toHaveLength(2));
    expect(FakeHls.instances[1]?.loadSource).toHaveBeenCalledWith(
      FRESH_HLS_URL,
    );
    await waitFor(() =>
      expect(screen.queryByText("cinema:player.resuming")).toBeNull(),
    );
    act(() => {
      videoElement().dispatchEvent(new Event("loadedmetadata"));
    });
    expect(onResumeApplied).toHaveBeenCalledWith(1834);
  });

  it("names the stalled refresh and asks again when no fresh session arrives in 20 seconds", async () => {
    const { props } = renderPlayer({ contentNotes: [] });
    const instance = await attachedInstance();
    vi.useFakeTimers();
    expireSession(instance, 1834);
    act(() => {
      vi.advanceTimersByTime(19_999);
    });
    expect(props.onFailure).not.toHaveBeenCalled();
    act(() => {
      vi.advanceTimersByTime(1);
    });
    expect(props.onFailure).toHaveBeenCalledWith("expired");
    expect(
      screen.getByText("cinema:player.failure.expired"),
    ).toBeInTheDocument();
    fireEvent.click(
      screen.getByRole("button", { name: "cinema:player.failure.retryCta" }),
    );
    expect(props.onSessionExpired).toHaveBeenCalledTimes(2);
    expect(props.onSessionExpired).toHaveBeenLastCalledWith(1834);
    expect(screen.getByText("cinema:player.resuming")).toBeInTheDocument();
  });

  it("names an unsupported browser without loading hls.js", () => {
    vi.unstubAllGlobals();
    const { props } = renderPlayer();
    expect(
      screen.getByText("cinema:player.failure.unsupported"),
    ).toBeInTheDocument();
    expect(props.onFailure).toHaveBeenCalledWith("unsupported");
    expect(fakeHlsModule.loadHls).not.toHaveBeenCalled();
    expect(
      screen.queryByRole("button", { name: "cinema:player.failure.retryCta" }),
    ).toBeNull();
  });

  it("hides the captions button when no track can be switched", async () => {
    renderPlayer({ contentNotes: [] });
    await attachedInstance();
    expect(
      screen.queryByRole("button", { name: "cinema:player.captions.button" }),
    ).toBeNull();
  });

  it("paints the poster in still mode", () => {
    const { container } = renderPlayer({ isStill: true });
    const poster = container.querySelector("img");
    expect(poster?.getAttribute("src")).toBe(SESSION.posterUrl);
    expect(container.querySelector("video")).toBeNull();
    expect(fakeHlsModule.loadHls).not.toHaveBeenCalled();
  });
});
