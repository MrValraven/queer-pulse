import { useInfiniteQuery } from "@tanstack/react-query";
import type {
  EventBrowseFacetsDTO,
  EventBrowseFilters,
  EventFilter,
  EventWhenWindows,
} from "./events.api";
import { eventKeysFor } from "./eventKeys";
import type { CalendarEvent } from "../data";
import type { EventsPageVM } from "./source/list";
import { useEventSource } from "./useEventSource";

// The demo filter moved beside the demo facet counts; members' profile events
// and the hidden communities spec still import it from here.
export { filterDemoEvents } from "./demoBrowseFacets";
export type { EventsPageVM };

export interface EventsResult {
  /** All events fetched so far, flattened across loaded pages. */
  items: CalendarEvent[];
  /** Server-reported total across all pages. */
  total: number;
  /** True when another page is available to fetch. */
  hasNextPage: boolean;
  /** Fetch the next page and append it. */
  fetchNextPage: () => void;
  /** True while a subsequent page is loading. */
  isFetchingNextPage: boolean;
  /** True during the very first fetch. */
  isLoading: boolean;
  /** True when the (live) fetch failed — the page shows an error state, not
   *  an empty "nothing in Lisbon". Demo mode never errors. */
  isError: boolean;
  /** ENG-501: the latest next-page fetch failed. react-query also sets
   *  `isError` then, so a view keeps the rows already loaded and lets its
   *  footer retry the page. Demo's single synthetic page never sets it. */
  isFetchNextPageError: boolean;
  /** Re-run the query — wired to the error state's "Try again" action. */
  refetch: () => void;
  /** The browse board's availability counts, read off the FIRST page (one
   *  filter run shares them). Undefined unless `facetWhenWindows` asked for
   *  them, while that page is in flight, after it failed, and from a server
   *  that predates them. Undefined means "not counted", and draws no number. */
  facets: EventBrowseFacetsDTO | undefined;
}

/**
 * Events list, paginated, read through the events source port
 * (`useEventSource`). The demo adapter returns the `calendarEvents` registry
 * as a single synthetic page (full fidelity for the "this season" board +
 * filters); the live one calls GET /events?filter=&page= and each page is
 * appended, stopping once the loaded count reaches the server `total`.
 *
 * The `filter` maps the EventsPage / My-Events tabs onto the backend's
 * upcoming|going|hosting|waitlisted|past|saved dimension. In demo mode only
 * `upcoming` and `past` are applied (see `filterDemoEvents`); the others
 * return the whole registry, since a demo row carries no RSVP, host or
 * bookmark standing to split on.
 *
 * The upcoming list leaves out events from the member's hidden communities
 * (live: the server; demo: `filterDemoEvents` against the demo hidden list in
 * the query cache, read by the demo adapter). `includeHidden` keeps them in,
 * for a surface that must see every event (the create wizard's clash notes).
 *
 * `facetWhenWindows` (the browse board) asks for availability counts as well,
 * each date chip counted over the window given. Live reads them off the
 * server's page envelope; demo counts the registry the same way
 * (`countDemoBrowseFacets`).
 */
export function useEvents(
  params: {
    filter?: EventFilter;
    browse?: EventBrowseFilters;
    includeHidden?: boolean;
    facetWhenWindows?: EventWhenWindows;
  } = {},
): EventsResult {
  const source = useEventSource();
  const keys = eventKeysFor(source.scope);
  const browse = params.browse;
  const includeHidden = params.includeHidden ?? false;
  const facetWhenWindows = params.facetWhenWindows;
  const query = useInfiniteQuery<EventsPageVM>({
    queryKey: keys.list(params.filter, browse, includeHidden, facetWhenWindows),
    initialPageParam: 1,
    queryFn: ({ pageParam }) =>
      source.readEventsPage(
        { filter: params.filter, browse, includeHidden, facetWhenWindows },
        pageParam as number,
      ),
    getNextPageParam: (last, all) => {
      const loaded = all.reduce((n, p) => n + p.items.length, 0);
      return loaded < last.total ? last.page + 1 : undefined;
    },
  });

  const pages = query.data?.pages ?? [];
  return {
    items: pages.flatMap((p) => p.items),
    total: pages[0]?.total ?? 0,
    hasNextPage: query.hasNextPage,
    fetchNextPage: () => void query.fetchNextPage(),
    isFetchingNextPage: query.isFetchingNextPage,
    isLoading: query.isLoading,
    isError: query.isError,
    isFetchNextPageError: query.isFetchNextPageError,
    refetch: () => void query.refetch(),
    facets: pages[0]?.facets,
  };
}
