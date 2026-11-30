import { renderHook } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { ApiError } from "../../../shared/api/client";
import { gatheringPath } from "../../gatherings/gatheringPaths";
import { useMessageLinkCard } from "./useMessageLinkCard";

const useLinkPreview = vi.fn((url: string | null) => {
  void url;
  return { data: undefined, isLoading: false };
});
vi.mock("./useLinkPreview", () => ({
  useLinkPreview: (url: string | null) => useLinkPreview(url),
  hasPreviewContent: () => false,
}));
vi.mock("../../marketing/api/useDirectory", () => ({
  useDirectoryPlace: () => ({ place: undefined, isLoading: false }),
}));

const demoModeState = { demoMode: true };
vi.mock("../../../app/providers/DemoModeProvider", () => ({
  useDemoMode: () => demoModeState,
}));

interface EventQueryState {
  isLoading: boolean;
  isError: boolean;
  error?: unknown;
  data: { gathering: { slug: string } } | undefined;
}
const idleEventQuery: EventQueryState = {
  isLoading: false,
  isError: false,
  data: undefined,
};
let eventQueryState: EventQueryState = idleEventQuery;
interface UseEventOptions {
  enabled?: boolean;
}
const useEvent = vi.fn(
  (param: string | undefined, options?: UseEventOptions) => {
    void param;
    void options;
    return eventQueryState;
  },
);
vi.mock("../../gatherings/api/useEvent", () => ({
  useEvent: (param: string | undefined, options?: UseEventOptions) =>
    useEvent(param, options),
}));

function failedEventQuery(
  status: number,
  data: EventQueryState["data"],
): EventQueryState {
  return {
    isLoading: false,
    isError: true,
    error: new ApiError(status, `Request failed with ${status}`),
    data,
  };
}

const TRACK_URL =
  "https://queerpulse.com/studio/track?id=3f2b8c1e-4d5a-4b6c-8e9f-0a1b2c3d4e5f";

beforeEach(() => {
  useLinkPreview.mockClear();
  useEvent.mockClear();
  eventQueryState = idleEventQuery;
  demoModeState.demoMode = true;
});

const KNOWN_SLUG = "supper-club-12";
const EVENT_URL = `https://queerpulse.com${gatheringPath(KNOWN_SLUG)}`;

describe("useMessageLinkCard", () => {
  it("resolves a Studio link to a card target with no unfurl", () => {
    const { result } = renderHook(() => useMessageLinkCard(TRACK_URL));
    expect(result.current.studioTarget).toEqual({
      kind: "track",
      id: "3f2b8c1e-4d5a-4b6c-8e9f-0a1b2c3d4e5f",
      startAtSeconds: null,
    });
    expect(result.current.hasContent).toBe(true);
    expect(result.current.isLoading).toBe(false);
    expect(useLinkPreview).not.toHaveBeenCalledWith(TRACK_URL);
  });

  it("never unfurls an artist link or a preview link", () => {
    for (const url of [
      "https://queerpulse.com/studio/artist?id=p1",
      `https://queerpulse.com/studio/preview/${"a".repeat(64)}`,
    ]) {
      const { result } = renderHook(() => useMessageLinkCard(url));
      expect(result.current.studioTarget).toBeNull();
      expect(result.current.hasContent).toBe(false);
      expect(useLinkPreview).not.toHaveBeenCalledWith(url);
    }
  });

  it("still unfurls another site", () => {
    renderHook(() => useMessageLinkCard("https://example.com/post"));
    expect(useLinkPreview).toHaveBeenCalledWith("https://example.com/post");
  });
  describe("event links", () => {
    it("resolves an event through the reader's own useEvent and never unfurls", () => {
      eventQueryState = {
        isLoading: false,
        isError: false,
        data: { gathering: { slug: KNOWN_SLUG } },
      };
      const { result } = renderHook(() => useMessageLinkCard(EVENT_URL));
      expect(result.current.eventParam).toBe(
        gatheringPath(KNOWN_SLUG).slice("/gatherings/".length),
      );
      expect(result.current.event).toEqual({ slug: KNOWN_SLUG });
      expect(result.current.isEventUnavailable).toBe(false);
      expect(result.current.isLoading).toBe(false);
      expect(result.current.hasContent).toBe(true);
      expect(result.current.placeSlug).toBeNull();
      expect(result.current.ogPreview).toBeUndefined();
      expect(useLinkPreview).not.toHaveBeenCalledWith(EVENT_URL);
    });

    it("is loading, with no content yet, while the event loads", () => {
      eventQueryState = { isLoading: true, isError: false, data: undefined };
      const { result } = renderHook(() => useMessageLinkCard(EVENT_URL));
      expect(result.current.isLoading).toBe(true);
      expect(result.current.hasContent).toBe(false);
      expect(result.current.isEventUnavailable).toBe(false);
      expect(result.current.event).toBeUndefined();
    });

    it("is unavailable, with content, when the event API answers 403 in live mode", () => {
      demoModeState.demoMode = false;
      eventQueryState = failedEventQuery(403, undefined);
      const { result } = renderHook(() => useMessageLinkCard(EVENT_URL));
      expect(result.current.isEventUnavailable).toBe(true);
      expect(result.current.event).toBeUndefined();
      expect(result.current.hasContent).toBe(true);
      expect(result.current.isLoading).toBe(false);
      expect(useLinkPreview).not.toHaveBeenCalledWith(EVENT_URL);
    });

    it("hides stale details when a live refetch answers 404", () => {
      demoModeState.demoMode = false;
      eventQueryState = failedEventQuery(404, {
        gathering: { slug: KNOWN_SLUG },
      });
      const { result } = renderHook(() => useMessageLinkCard(EVENT_URL));
      expect(result.current.isEventUnavailable).toBe(true);
      expect(result.current.event).toBeUndefined();
    });

    it("keeps the cached event when a live refetch answers 500", () => {
      demoModeState.demoMode = false;
      eventQueryState = failedEventQuery(500, {
        gathering: { slug: KNOWN_SLUG },
      });
      const { result } = renderHook(() => useMessageLinkCard(EVENT_URL));
      expect(result.current.isEventUnavailable).toBe(false);
      expect(result.current.event).toEqual({ slug: KNOWN_SLUG });
      expect(result.current.hasContent).toBe(true);
      expect(result.current.isLoading).toBe(false);
    });

    it("shows no card when a live fetch answers 500 with nothing cached", () => {
      demoModeState.demoMode = false;
      eventQueryState = failedEventQuery(500, undefined);
      const { result } = renderHook(() => useMessageLinkCard(EVENT_URL));
      expect(result.current.isEventUnavailable).toBe(false);
      expect(result.current.event).toBeUndefined();
      expect(result.current.hasContent).toBe(false);
      expect(result.current.isLoading).toBe(false);
      expect(useLinkPreview).not.toHaveBeenCalledWith(EVENT_URL);
    });

    it("treats an unknown demo slug as unavailable despite the default-event fallback", () => {
      eventQueryState = {
        isLoading: false,
        isError: false,
        data: { gathering: { slug: KNOWN_SLUG } },
      };
      const { result } = renderHook(() =>
        useMessageLinkCard(
          "https://queerpulse.com/gatherings/no-such-event-zzzzz",
        ),
      );
      expect(result.current.eventParam).toBe("no-such-event-zzzzz");
      expect(result.current.isEventUnavailable).toBe(true);
      expect(result.current.event).toBeUndefined();
      expect(result.current.hasContent).toBe(true);
      // The unknown slug never reaches the demo query (and its fallback).
      expect(useEvent).toHaveBeenCalledWith(undefined, { enabled: false });
    });

    it("queries a known demo slug", () => {
      renderHook(() => useMessageLinkCard(EVENT_URL));
      expect(useEvent).toHaveBeenCalledWith(
        gatheringPath(KNOWN_SLUG).slice("/gatherings/".length),
        { enabled: true },
      );
    });

    it("never treats an Object prototype key as a known demo slug", () => {
      const { result } = renderHook(() =>
        useMessageLinkCard("https://queerpulse.com/gatherings/constructor"),
      );
      expect(result.current.isEventUnavailable).toBe(true);
    });

    it("keeps Studio links ahead of event handling", () => {
      const { result } = renderHook(() => useMessageLinkCard(TRACK_URL));
      expect(result.current.eventParam).toBeNull();
      expect(useEvent).toHaveBeenCalledWith(undefined, { enabled: false });
    });

    it("calls useEvent disabled for a non-event link and leaves it unchanged", () => {
      const { result } = renderHook(() =>
        useMessageLinkCard("https://example.com/post"),
      );
      expect(useEvent).toHaveBeenCalledWith(undefined, { enabled: false });
      expect(result.current.eventParam).toBeNull();
      expect(result.current.event).toBeUndefined();
      expect(result.current.isEventUnavailable).toBe(false);
      expect(useLinkPreview).toHaveBeenCalledWith("https://example.com/post");
    });

    it("does not treat a deeper event route as an event card", () => {
      const { result } = renderHook(() =>
        useMessageLinkCard(`${EVENT_URL}/manage`),
      );
      expect(result.current.eventParam).toBeNull();
    });
  });
});
