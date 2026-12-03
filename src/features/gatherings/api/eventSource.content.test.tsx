import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { renderHook, waitFor } from "@testing-library/react";
import type { ReactNode } from "react";
import { describe, expect, it, vi } from "vitest";
import { demoEventLineup } from "./eventLineup.mock";
import { demoEventPhotos } from "./eventPhotos.mock";
import type { EventSource, EventSourceEnv } from "./eventSource";
import { createDemoEventSource } from "./eventSource.demo";
import { createHttpEventSource } from "./eventSource.http";
import type { EventPhotoDTO } from "./events.api";
import { demoEventContent, httpEventContent } from "./source/content";
import { useEventPhotos } from "./useEventPhotos";
import { EventSourceProvider } from "./useEventSource";

// The seam still reads both hooks when a provider injects the source.
vi.mock("../../../app/providers/DemoModeProvider", () => ({
  useDemoMode: () => ({ demoMode: false }),
}));
vi.mock("../../../shared/i18n/useTranslation", () => ({
  useTranslation: () => ({
    language: "en",
    setLanguage: () => undefined,
    t: (key: string) => key,
    translateIn: () => undefined,
  }),
}));

const LIVE_PHOTO: EventPhotoDTO = {
  id: "0b7a3f62-3c1f-4b8e-9a51-2f4b7d6c1e90",
  url: "https://cdn.example.test/photo.jpg",
  uploader: null,
  caption: "On the dance floor",
  createdAt: "2026-11-01T20:00:00.000Z",
};

function newQueryClient(): QueryClient {
  return new QueryClient({ defaultOptions: { queries: { retry: false } } });
}

const demoEnv: EventSourceEnv = {
  t: (key: string) => key,
  queryClient: newQueryClient(),
};

function stubSource(scope: EventSource["scope"]): EventSource {
  // The real adapter's flags, so the stub keeps up as capabilities grow.
  const capabilities =
    scope === "live"
      ? createHttpEventSource(demoEnv).capabilities
      : createDemoEventSource(demoEnv).capabilities;
  const contentStub: Partial<EventSource> = {
    scope,
    capabilities,
    canReadPhotos: vi.fn((slug: string) => slug !== ""),
    readPhotos: vi.fn(() => Promise.resolve([LIVE_PHOTO])),
  };
  return contentStub as EventSource;
}

function wrapperFor(source: EventSource, queryClient: QueryClient) {
  return ({ children }: { children: ReactNode }) => (
    <QueryClientProvider client={queryClient}>
      <EventSourceProvider source={source}>{children}</EventSourceProvider>
    </QueryClientProvider>
  );
}

describe("demo event content adapter", () => {
  const content = demoEventContent(demoEnv);

  it("answers today's demo lineup for a slug", async () => {
    await expect(
      content.readLineup("trans-hub-meetup", undefined, "member"),
    ).resolves.toEqual(demoEventLineup("trans-hub-meetup"));
  });

  it("answers today's demo photos", async () => {
    await expect(content.readPhotos("any-event")).resolves.toEqual(
      demoEventPhotos(),
    );
  });

  it("reads the lineup with no session and never without a slug", () => {
    expect(content.canReadLineup("trans-hub-meetup", false)).toBe(true);
    expect(content.canReadLineup(undefined, false)).toBe(false);
  });

  it("sends nothing on a lineup write", async () => {
    await expect(
      content.inviteToLineup(
        "trans-hub-meetup",
        { memberSlug: "ines", role: "dj" },
        "member",
      ),
    ).resolves.toBeUndefined();
  });
});

describe("live event content adapter gates", () => {
  const content = httpEventContent(demoEnv);

  it("reads the lineup only for an active session", () => {
    expect(content.canReadLineup("trans-hub-meetup", false)).toBe(false);
    expect(content.canReadLineup("trans-hub-meetup", true)).toBe(true);
  });

  it("never reads an album without a slug", () => {
    expect(content.canReadPhotos("")).toBe(false);
  });

  it("answers no demo snapshot of the partner spaces", () => {
    expect(content.hostSpacesSnapshot()).toBeUndefined();
  });
});

describe("useEventPhotos through the event source port", () => {
  it("returns the photos the source reads", async () => {
    const source = stubSource("live");
    const { result } = renderHook(() => useEventPhotos("drag-night"), {
      wrapper: wrapperFor(source, newQueryClient()),
    });

    await waitFor(() => expect(result.current.photos).toHaveLength(1));
    expect(result.current.photos[0]).toEqual(LIVE_PHOTO);
    expect(source.readPhotos).toHaveBeenCalledWith("drag-night");
  });

  it("stays idle when the source cannot read the album", () => {
    const source = stubSource("live");
    const { result } = renderHook(() => useEventPhotos(""), {
      wrapper: wrapperFor(source, newQueryClient()),
    });

    expect(result.current.isLoading).toBe(false);
    expect(source.readPhotos).not.toHaveBeenCalled();
  });
});
