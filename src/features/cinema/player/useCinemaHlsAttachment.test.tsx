import { act, renderHook, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import type { CinemaPlayerFailure } from "./cinemaPlayer.types";
import { useCinemaHlsAttachment } from "./useCinemaHlsAttachment";

const fakeHlsModule = vi.hoisted(() => {
  type Listener = (event: string, data: unknown) => void;
  class FakeHls {
    static Events = {
      ERROR: "hlsError",
      MEDIA_ATTACHED: "hlsMediaAttached",
      SUBTITLE_TRACKS_UPDATED: "hlsSubtitleTracksUpdated",
    };
    static ErrorDetails = {
      MANIFEST_LOAD_ERROR: "manifestLoadError",
      MANIFEST_LOAD_TIMEOUT: "manifestLoadTimeOut",
      MANIFEST_PARSING_ERROR: "manifestParsingError",
    };
    static instances: FakeHls[] = [];
    readonly config: unknown;
    readonly listeners = new Map<string, Listener[]>();
    readonly loadSource = vi.fn();
    readonly attachMedia = vi.fn();
    readonly destroy = vi.fn();
    readonly startLoad = vi.fn();
    readonly recoverMediaError = vi.fn();
    constructor(config: unknown) {
      this.config = config;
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
  return { FakeHls, loadHls: vi.fn(() => Promise.resolve(FakeHls)) };
});

vi.mock("./cinemaHlsLoader", () => ({
  loadHls: fakeHlsModule.loadHls,
  resetHlsLoaderForTests: vi.fn(),
}));

const { FakeHls } = fakeHlsModule;
const HLS_URL = "https://stream.example.test/film-one.m3u8";

function renderAttachment(
  initial: { engine: "native" | "hlsjs"; reloadKey?: number },
  onFailure: (failure: CinemaPlayerFailure) => void = vi.fn(),
) {
  const video = document.createElement("video");
  const videoRef = { current: video };
  const rendered = renderHook(
    (props: { engine: "native" | "hlsjs"; reloadKey: number }) =>
      useCinemaHlsAttachment({
        videoRef,
        hlsUrl: HLS_URL,
        engine: props.engine,
        reloadKey: props.reloadKey,
        onFailure,
      }),
    {
      initialProps: {
        engine: initial.engine,
        reloadKey: initial.reloadKey ?? 0,
      },
    },
  );
  return { ...rendered, video };
}

describe("useCinemaHlsAttachment", () => {
  beforeEach(() => {
    FakeHls.instances = [];
    fakeHlsModule.loadHls.mockClear();
    vi.spyOn(HTMLMediaElement.prototype, "load").mockImplementation(() => {});
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("sets the source natively without loading hls.js", () => {
    const { result, video, unmount } = renderAttachment({ engine: "native" });
    expect(video.src).toBe(HLS_URL);
    expect(fakeHlsModule.loadHls).not.toHaveBeenCalled();
    expect(result.current.hls).toBeNull();
    expect(result.current.isAttached).toBe(false);
    act(() => {
      video.dispatchEvent(new Event("loadstart"));
    });
    expect(result.current.isAttached).toBe(true);
    unmount();
    expect(video.getAttribute("src")).toBeNull();
  });

  it("attaches hls.js and destroys it on unmount", async () => {
    const { result, video, unmount } = renderAttachment({ engine: "hlsjs" });
    await waitFor(() => expect(result.current.hls).not.toBeNull());
    const instance = FakeHls.instances[0];
    expect(instance?.config).toEqual({
      enableWorker: true,
      renderTextTracksNatively: true,
    });
    expect(instance?.loadSource).toHaveBeenCalledWith(HLS_URL);
    expect(instance?.attachMedia).toHaveBeenCalledWith(video);
    expect(result.current.isAttached).toBe(false);
    act(() => instance?.emit(FakeHls.Events.MEDIA_ATTACHED, {}));
    expect(result.current.isAttached).toBe(true);
    unmount();
    expect(instance?.destroy).toHaveBeenCalledTimes(1);
  });

  it("reports expired when the manifest answers 403", async () => {
    const onFailure = vi.fn();
    const { result } = renderAttachment({ engine: "hlsjs" }, onFailure);
    await waitFor(() => expect(result.current.hls).not.toBeNull());
    FakeHls.instances[0]?.emit(FakeHls.Events.ERROR, {
      fatal: true,
      type: "networkError",
      details: "manifestLoadError",
      response: { code: 403 },
    });
    expect(onFailure).toHaveBeenCalledWith("expired");
  });

  it("retries a fatal network error once before naming it", async () => {
    const onFailure = vi.fn();
    const { result } = renderAttachment({ engine: "hlsjs" }, onFailure);
    await waitFor(() => expect(result.current.hls).not.toBeNull());
    const instance = FakeHls.instances[0];
    const networkError = {
      fatal: true,
      type: "networkError",
      details: "fragLoadError",
    };
    instance?.emit(FakeHls.Events.ERROR, networkError);
    expect(instance?.startLoad).toHaveBeenCalledTimes(1);
    expect(instance?.loadSource).toHaveBeenCalledTimes(1);
    expect(onFailure).not.toHaveBeenCalled();
    instance?.emit(FakeHls.Events.ERROR, networkError);
    expect(onFailure).toHaveBeenCalledWith("network");
  });

  it("reloads the manifest once after a manifest failure, then names it", async () => {
    const onFailure = vi.fn();
    const { result } = renderAttachment({ engine: "hlsjs" }, onFailure);
    await waitFor(() => expect(result.current.hls).not.toBeNull());
    const instance = FakeHls.instances[0];
    const manifestError = {
      fatal: true,
      type: "networkError",
      details: "manifestLoadError",
      response: { code: 0 },
    };
    instance?.emit(FakeHls.Events.ERROR, manifestError);
    expect(instance?.loadSource).toHaveBeenCalledTimes(2);
    expect(instance?.loadSource).toHaveBeenLastCalledWith(HLS_URL);
    expect(instance?.startLoad).not.toHaveBeenCalled();
    expect(onFailure).not.toHaveBeenCalled();
    instance?.emit(FakeHls.Events.ERROR, {
      fatal: true,
      type: "networkError",
      details: "manifestLoadTimeOut",
    });
    expect(onFailure).toHaveBeenCalledTimes(1);
    expect(onFailure).toHaveBeenCalledWith("network");
  });

  it("reattaches on a new reloadKey", async () => {
    const { result, rerender } = renderAttachment({ engine: "hlsjs" });
    await waitFor(() => expect(result.current.hls).not.toBeNull());
    const first = FakeHls.instances[0];
    rerender({ engine: "hlsjs", reloadKey: 1 });
    expect(first?.destroy).toHaveBeenCalledTimes(1);
    await waitFor(() => expect(FakeHls.instances).toHaveLength(2));
    expect(FakeHls.instances[1]?.loadSource).toHaveBeenCalledWith(HLS_URL);
    await waitFor(() => expect(result.current.hls).toBe(FakeHls.instances[1]));
  });
});
