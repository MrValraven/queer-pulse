import {
  calendarEvents,
  gatheringDetails,
  type CalendarEvent,
} from "../../data";
import {
  eventBatchTemplateOptionOf,
  type EventBatchTemplateOption,
} from "../eventBatch.api";
import { eventKeysFor } from "../eventKeys";
import type { EventSourceEnv } from "../eventSource";
import { cardToCalendarEvent } from "../events.adapters";
import {
  getEvents,
  type EventBrowseFacetsDTO,
  type EventBrowseFilters,
  type EventCardDTO,
  type EventFilter,
  type EventWhenWindows,
} from "../events.api";
import { countDemoBrowseFacets, filterDemoEvents } from "../demoBrowseFacets";
import type { HiddenEventCommunityDTO } from "../hiddenEventCommunities.api";

/** One loaded page of an events list, as the infinite query caches it. */
export interface EventsPageVM {
  items: CalendarEvent[];
  total: number;
  page: number;
  facets?: EventBrowseFacetsDTO;
}

/** Which events list to read. */
export interface EventListQuery {
  filter?: EventFilter;
  browse?: EventBrowseFilters;
  /** Keeps events from the member's hidden communities in the list. */
  includeHidden: boolean;
  /** Asks for the browse board's availability counts over these windows. */
  facetWhenWindows?: EventWhenWindows;
}

/** One `e/event` mention typeahead row. */
export interface EventMentionOption {
  /** Backend/demo slug: `e/` mentions link via `gatheringPath(slug)`, and the
   *  backend resolves by slug. */
  slug: string;
  name: string;
}

/** One loaded page of the month template picker. `rawCount` counts every card
 *  the server sent, cancelled ones included, so paging measures against its
 *  `total`. */
export interface EventBatchTemplatePage {
  options: EventBatchTemplateOption[];
  rawCount: number;
  total: number;
  page: number;
}

/**
 * The events lists: the paged browse and My events lists, a recap page's
 * "more from this host", the mention typeahead corpus and the month template
 * picker.
 */
export interface EventListPort {
  /** One page of the list `query` names, filtered and counted. */
  readonly readEventsPage: (
    query: EventListQuery,
    page: number,
  ) => Promise<EventsPageVM>;
  /** Whether "more from this host" may be read for this host at all. */
  readonly canReadMoreFromHost: (hostSlug: string) => boolean;
  readonly readMoreFromHost: (
    hostSlug: string,
    excludeSlug: string,
  ) => Promise<EventCardDTO[]>;
  readonly readMentionOptions: () => Promise<EventMentionOption[]>;
  readonly readBatchTemplatePage: (
    page: number,
  ) => Promise<EventBatchTemplatePage>;
}

/** How many other upcoming gatherings the recap page's re-engagement CTA
 *  shows: a short, scannable list. */
const MORE_FROM_HOST_LIMIT = 3;

/**
 * Live: GET /events with the filter, page, browse filters and facet windows,
 * each card mapped to the calendar view model. `ApiError` passes through
 * untouched, so the page's error state and its retry work as before.
 */
export function httpEventList(env: EventSourceEnv): EventListPort {
  return {
    readEventsPage: async (query, page) => {
      const response = await getEvents({
        filter: query.filter,
        page,
        includeHidden: query.includeHidden,
        ...(query.facetWhenWindows
          ? { withFacets: { whenWindows: query.facetWhenWindows } }
          : {}),
        ...query.browse,
      });
      return {
        items: response.items.map((card) => cardToCalendarEvent(card, env.t)),
        total: response.total,
        page: response.page,
        facets: response.facets,
      };
    },
    canReadMoreFromHost: (hostSlug) => hostSlug !== "",
    readMoreFromHost: async (hostSlug, excludeSlug) => {
      const response = await getEvents({
        filter: "upcoming",
        hostSlug,
        excludeSlug,
      });
      return response.items.slice(0, MORE_FROM_HOST_LIMIT);
    },
    readMentionOptions: async () => {
      // Mentions name any event, so events from hidden communities stay in.
      const response = await getEvents({ includeHidden: true });
      return response.items.map((dto) => ({ slug: dto.slug, name: dto.title }));
    },
    readBatchTemplatePage: async (page) => {
      const response = await getEvents({ filter: "hosting", page });
      return {
        options: response.items
          .map(eventBatchTemplateOptionOf)
          .filter((option) => option !== null),
        rawCount: response.items.length,
        total: response.total,
        page: response.page,
      };
    },
  };
}

/**
 * Demo: the `calendarEvents` registry as one synthetic page, with the time
 * split, the hidden communities and the browse filters applied here
 * (`filterDemoEvents`) and the facets counted the server's way
 * (`countDemoBrowseFacets`). `total` is the FILTERED length, so the infinite
 * query never asks the synthetic page for a page 2 that does not exist. No
 * simulated pause: these lists feed many surfaces that have always answered at
 * once in demo.
 */
export function demoEventList(env: EventSourceEnv): EventListPort {
  const demoKeys = eventKeysFor("demo");
  return {
    readEventsPage: (query) => {
      // Read at fetch time: a hide or unhide invalidates this list, and the
      // refetch picks up the hidden list the action has just written.
      const hiddenRows =
        env.queryClient.getQueryData<HiddenEventCommunityDTO[]>(
          demoKeys.hiddenCommunities(),
        ) ?? [];
      const now = new Date();
      const hiddenIds = new Set(hiddenRows.map((row) => row.communityId));
      const items = filterDemoEvents(
        calendarEvents,
        query.filter,
        query.browse,
        now,
        hiddenIds,
        query.includeHidden,
      );
      // Counted over the rows before the browse filters, the way the server
      // counts over its base query with one group lifted.
      const facets = query.facetWhenWindows
        ? countDemoBrowseFacets(
            filterDemoEvents(
              calendarEvents,
              query.filter,
              undefined,
              now,
              hiddenIds,
              query.includeHidden,
            ),
            query.browse ?? {},
            query.facetWhenWindows,
          )
        : undefined;
      return Promise.resolve({ items, total: items.length, page: 1, facets });
    },
    // The recap page's demo stays the static prototype it always was, so this
    // rail never reads.
    canReadMoreFromHost: () => false,
    readMoreFromHost: () => Promise.resolve([]),
    readMentionOptions: () =>
      Promise.resolve(
        Object.values(gatheringDetails).map((gathering) => ({
          slug: gathering.slug,
          name: gathering.title,
        })),
      ),
    readBatchTemplatePage: async () => {
      const { demoEventBatchTemplateOptions } =
        await import("../../addMonth/eventBatchDemo");
      const options = demoEventBatchTemplateOptions();
      return {
        options,
        rawCount: options.length,
        total: options.length,
        page: 1,
      };
    },
  };
}
