import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { renderHook, waitFor } from "@testing-library/react";
import type { ReactNode } from "react";
import { describe, expect, it, vi } from "vitest";
import { defaultGatheringSlug, gatheringDetails } from "../data";
import type { EventSource, EventSourceEnv } from "./eventSource";
import { eventKeys, eventKeysFor } from "./eventKeys";
import { demoEventDetail } from "./source/detail";
import { useEvent } from "./useEvent";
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

const KNOWN_DEMO_SLUG = defaultGatheringSlug;
const knownDemoDetail = gatheringDetails[KNOWN_DEMO_SLUG]!;

function stubSource(scope: EventSource["scope"]): EventSource {
  const detailStub: Partial<EventSource> = {
    scope,
    capabilities: {
      hasGuestPreview: scope === "live",
      hasMeetTheTable: scope === "demo",
      hasDetailPanels: scope === "live",
      hasEventBars: scope === "live",
      hasSharePlans: scope === "live",
      hasReportablePhotos: scope === "live",
      isHiddenListServerKept: scope === "live",
      isServerReconciled: scope === "live",
      isRosterServerKept: scope === "live",
      isRsvpTimingEnforced: scope === "live",
      hasMemberCardRegistry: scope === "live",
    },
    canReadDetail: vi.fn(() => true),
    readDetail: vi.fn(() => Promise.resolve(knownDemoDetail)),
    canReadGuestPreview: vi.fn(() => false),
    readGuestPreview: vi.fn(() => Promise.resolve(knownDemoDetail)),
    moreEvents: vi.fn(() => []),
  };
  return detailStub as EventSource;
}

function setup(source: EventSource, queryClient: QueryClient) {
  const wrapper = ({ children }: { children: ReactNode }) => (
    <QueryClientProvider client={queryClient}>
      <EventSourceProvider source={source}>{children}</EventSourceProvider>
    </QueryClientProvider>
  );
  return { wrapper };
}

function newQueryClient(): QueryClient {
  return new QueryClient({ defaultOptions: { queries: { retry: false } } });
}

describe("useEvent through the event source port", () => {
  it("returns the view model the source reads", async () => {
    const source = stubSource("live");
    const { wrapper } = setup(source, newQueryClient());
    const { result } = renderHook(() => useEvent(KNOWN_DEMO_SLUG), {
      wrapper,
    });

    await waitFor(() => expect(result.current.isSuccess).toBe(true));
    expect(result.current.data).toEqual({ gathering: knownDemoDetail });
    // With no host scope mounted the read targets the member API.
    expect(source.readDetail).toHaveBeenCalledWith(KNOWN_DEMO_SLUG, "member");
  });

  it("stays idle when the source cannot read the param", () => {
    const source = stubSource("live");
    vi.mocked(source.canReadDetail).mockReturnValue(false);
    const { wrapper } = setup(source, newQueryClient());
    const { result } = renderHook(() => useEvent(""), { wrapper });

    expect(result.current.fetchStatus).toBe("idle");
    expect(source.readDetail).not.toHaveBeenCalled();
  });

  it("caches each scope under its own key", async () => {
    const queryClient = newQueryClient();
    const liveSource = stubSource("live");
    const demoSource = stubSource("demo");
    const live = setup(liveSource, queryClient);
    const demo = setup(demoSource, queryClient);

    const liveRender = renderHook(() => useEvent(KNOWN_DEMO_SLUG), {
      wrapper: live.wrapper,
    });
    const demoRender = renderHook(() => useEvent(KNOWN_DEMO_SLUG), {
      wrapper: demo.wrapper,
    });
    await waitFor(() => expect(liveRender.result.current.isSuccess).toBe(true));
    await waitFor(() => expect(demoRender.result.current.isSuccess).toBe(true));

    // Both reads ran: neither scope answered from the other's cache entry.
    expect(liveSource.readDetail).toHaveBeenCalledTimes(1);
    expect(demoSource.readDetail).toHaveBeenCalledTimes(1);

    const liveKey = eventKeysFor("live").detail(KNOWN_DEMO_SLUG);
    const demoKey = eventKeysFor("demo").detail(KNOWN_DEMO_SLUG);
    expect(liveKey).not.toEqual(demoKey);
    expect(queryClient.getQueryData(liveKey)).toBeDefined();
    expect(queryClient.getQueryData(demoKey)).toBeDefined();
    // The scoped keys match the boolean keys callers outside the seam build.
    expect(liveKey).toEqual(eventKeys.detail(KNOWN_DEMO_SLUG, false));
    expect(demoKey).toEqual(eventKeys.detail(KNOWN_DEMO_SLUG, true));
  });
});

describe("demo event detail adapter", () => {
  const demoEnv: EventSourceEnv = {
    t: (key: string) => key,
    queryClient: newQueryClient(),
  };

  it("reads a known demo slug from the registry", async () => {
    const detail = await demoEventDetail(demoEnv).readDetail(KNOWN_DEMO_SLUG);

    expect(detail.slug).toBe(KNOWN_DEMO_SLUG);
    expect(detail).toBe(knownDemoDetail);
  });

  it("can read a detail with no param", () => {
    expect(demoEventDetail(demoEnv).canReadDetail(undefined)).toBe(true);
  });
});
