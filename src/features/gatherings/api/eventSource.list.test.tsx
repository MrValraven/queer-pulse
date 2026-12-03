import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { renderHook, waitFor } from "@testing-library/react";
import type { ReactNode } from "react";
import { describe, expect, it, vi } from "vitest";
import { calendarEvents, type CalendarEvent } from "../data";
import { DEMO_EVENT_GUEST_COMMUNITY_IDS } from "../hiddenEventCommunities.data";
import { countDemoBrowseFacets, filterDemoEvents } from "./demoBrowseFacets";
import type { EventSource, EventSourceEnv } from "./eventSource";
import { eventKeys, eventKeysFor } from "./eventKeys";
import type { EventWhenWindows } from "./events.api";
import type { HiddenEventCommunityDTO } from "./hiddenEventCommunities.api";
import { demoEventHidden, httpEventHidden } from "./source/hidden";
import { demoEventList, type EventsPageVM } from "./source/list";
import { useEvents } from "./useEvents";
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

const WHEN_WINDOWS: EventWhenWindows = {
  today: { from: "2026-01-01T00:00:00.000Z", to: "2026-01-01T23:59:59.999Z" },
  weekend: { from: "2026-01-03T00:00:00.000Z", to: "2026-01-04T23:59:59.999Z" },
  week: { from: "2026-01-01T00:00:00.000Z", to: "2026-01-07T23:59:59.999Z" },
  month: { from: "2026-01-01T00:00:00.000Z", to: "2026-12-31T23:59:59.999Z" },
};

function newQueryClient(): QueryClient {
  return new QueryClient({ defaultOptions: { queries: { retry: false } } });
}

function demoEnvWith(queryClient: QueryClient): EventSourceEnv {
  return { t: (key: string) => key, queryClient };
}

function hiddenRow(communityId: string): HiddenEventCommunityDTO {
  return {
    communityId,
    slug: communityId,
    name: communityId,
    avatarImageUrl: null,
    hiddenAt: "2026-01-01T00:00:00.000Z",
  };
}

/** An upcoming demo row led by one community with no guest communities, so
 *  hiding its lead alone takes it off the board. */
function soleLedUpcomingRow(): CalendarEvent {
  const upcomingRows = filterDemoEvents(
    calendarEvents,
    "upcoming",
    undefined,
    new Date(),
  );
  const row = upcomingRows.find(
    (event) =>
      event.hostingCommunity !== undefined &&
      (DEMO_EVENT_GUEST_COMMUNITY_IDS[event.slug ?? ""] ?? []).length === 0,
  );
  if (!row) throw new Error("the demo registry has no sole-led upcoming row");
  return row;
}

describe("demo events list adapter", () => {
  it("answers the filtered registry as one synthetic page", async () => {
    const list = demoEventList(demoEnvWith(newQueryClient()));

    const page = await list.readEventsPage(
      { filter: "upcoming", includeHidden: false },
      1,
    );

    const expected = filterDemoEvents(
      calendarEvents,
      "upcoming",
      undefined,
      new Date(),
    );
    expect(page.items).toEqual(expected);
    expect(page.total).toBe(expected.length);
    expect(page.page).toBe(1);
    expect(page.facets).toBeUndefined();
  });

  it("splits past from upcoming the way live does", async () => {
    const list = demoEventList(demoEnvWith(newQueryClient()));

    const upcoming = await list.readEventsPage(
      { filter: "upcoming", includeHidden: false },
      1,
    );
    const past = await list.readEventsPage(
      { filter: "past", includeHidden: false },
      1,
    );

    const upcomingTitles = new Set(upcoming.items.map((event) => event.title));
    expect(past.items.length).toBeGreaterThan(0);
    for (const event of past.items) {
      expect(upcomingTitles.has(event.title)).toBe(false);
    }
  });

  it("applies the browse filters", async () => {
    const list = demoEventList(demoEnvWith(newQueryClient()));

    const page = await list.readEventsPage(
      { filter: "upcoming", browse: { family: "eat" }, includeHidden: false },
      1,
    );

    expect(page.items.length).toBeGreaterThan(0);
    for (const event of page.items) {
      expect(event.gatheringFamily).toBe("eat");
    }
  });

  it("leaves out a hidden community's events unless includeHidden", async () => {
    const queryClient = newQueryClient();
    const row = soleLedUpcomingRow();
    queryClient.setQueryData(eventKeysFor("demo").hiddenCommunities(), [
      hiddenRow(row.hostingCommunity!.id),
    ]);
    const list = demoEventList(demoEnvWith(queryClient));

    const withoutHidden = await list.readEventsPage(
      { filter: "upcoming", includeHidden: false },
      1,
    );
    const withHidden = await list.readEventsPage(
      { filter: "upcoming", includeHidden: true },
      1,
    );

    expect(withoutHidden.items.map((event) => event.slug)).not.toContain(
      row.slug,
    );
    expect(withHidden.items.map((event) => event.slug)).toContain(row.slug);
  });

  it("counts the facets over the rows before the browse filters", async () => {
    const list = demoEventList(demoEnvWith(newQueryClient()));
    const browse = { family: "eat" as const };

    const page = await list.readEventsPage(
      {
        filter: "upcoming",
        browse,
        includeHidden: false,
        facetWhenWindows: WHEN_WINDOWS,
      },
      1,
    );

    const expected = countDemoBrowseFacets(
      filterDemoEvents(calendarEvents, "upcoming", undefined, new Date()),
      browse,
      WHEN_WINDOWS,
    );
    expect(page.facets).toEqual(expected);
  });
});

describe("hidden communities adapters", () => {
  const env = demoEnvWith(newQueryClient());

  it("demo starts with an empty hidden list", async () => {
    await expect(demoEventHidden(env).readHiddenCommunities()).resolves.toEqual(
      [],
    );
  });

  it("demo tells on its own whether a hide takes an event off", () => {
    const row = soleLedUpcomingRow();
    const hidden = demoEventHidden(env);

    expect(
      hidden.isEventHiddenLocally(
        row.slug ?? "",
        new Set([row.hostingCommunity!.id]),
      ),
    ).toBe(true);
    expect(hidden.dropRuleForHide(row.hostingCommunity!.id, [])(row)).toBe(
      true,
    );
  });

  it("live leaves the co-host rule and the search to the server", () => {
    const hidden = httpEventHidden(env);

    expect(hidden.isEventHiddenLocally("any-slug", new Set(["id"]))).toBe(
      undefined,
    );
    expect(hidden.fallbackCommunityId("any-slug")).toBeUndefined();
    expect(
      hidden.searchHideableCommunitiesLocally("queer", () => false),
    ).toBeUndefined();
  });
});

const STUB_PAGE: EventsPageVM = {
  items: calendarEvents.slice(0, 2),
  total: 2,
  page: 1,
};

function stubSource(scope: EventSource["scope"]): EventSource {
  const partialSource: Partial<EventSource> = {
    scope,
    readEventsPage: vi.fn(() => Promise.resolve(STUB_PAGE)),
  };
  return partialSource as EventSource;
}

function setup(source: EventSource, queryClient: QueryClient) {
  const wrapper = ({ children }: { children: ReactNode }) => (
    <QueryClientProvider client={queryClient}>
      <EventSourceProvider source={source}>{children}</EventSourceProvider>
    </QueryClientProvider>
  );
  return { wrapper };
}

describe("useEvents through the event source port", () => {
  it("returns the page the source reads", async () => {
    const source = stubSource("live");
    const { wrapper } = setup(source, newQueryClient());
    const { result } = renderHook(() => useEvents({ filter: "upcoming" }), {
      wrapper,
    });

    await waitFor(() => expect(result.current.isLoading).toBe(false));
    expect(result.current.items).toEqual(STUB_PAGE.items);
    expect(result.current.total).toBe(2);
    expect(result.current.hasNextPage).toBe(false);
    expect(source.readEventsPage).toHaveBeenCalledWith(
      {
        filter: "upcoming",
        browse: undefined,
        includeHidden: false,
        facetWhenWindows: undefined,
      },
      1,
    );
  });

  it("caches under the same key the boolean builder makes", async () => {
    const queryClient = newQueryClient();
    const source = stubSource("demo");
    const { wrapper } = setup(source, queryClient);
    const { result } = renderHook(
      () => useEvents({ filter: "upcoming", includeHidden: true }),
      { wrapper },
    );

    await waitFor(() => expect(result.current.isLoading).toBe(false));
    const scopedKey = eventKeysFor("demo").list("upcoming", undefined, true);
    expect(scopedKey).toEqual(
      eventKeys.list("upcoming", true, undefined, true),
    );
    expect(queryClient.getQueryData(scopedKey)).toBeDefined();
  });
});
