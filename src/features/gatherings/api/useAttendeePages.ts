import { keepPreviousData, useInfiniteQuery } from "@tanstack/react-query";
import { useCallback, useMemo } from "react";
import { isDemoScope } from "../../../shared/api/sourceScope";
import type { AttendeeArrival } from "./events.api";
import type { AttendeeRow } from "./events.adapters";
import { eventKeys } from "./eventKeys";
import { useAttendees } from "./useAttendees";
import type { EventApiTarget } from "./eventApiTarget";
import { useEventHostScope } from "../eventHostScope";
import { filterRosterRows, tintIndexForSlug } from "./source/attendees";
import { useEventSource } from "./useEventSource";

// The tint moved beside the live adapter that stamps it; the check-in hook
// and its specs still import it from here.
export { tintIndexForSlug };

export interface AttendeePagesFilter {
  status: "going" | "waitlisted";
  arrival?: AttendeeArrival;
  q?: string;
}

export interface AttendeePage {
  rows: AttendeeRow[];
  total: number;
  page: number;
  pageSize: number;
}

export interface AttendeePagesResult {
  rows: AttendeeRow[];
  total: number;
  hasMore: boolean;
  isLoading: boolean;
  isFetchingMore: boolean;
  /** The group's own load failed. A failed load-more page also sets the
   *  query's isError, so that case is left out here. */
  isLoadError: boolean;
  /** A further page failed; the rows already shown stay. */
  isLoadMoreError: boolean;
  loadMore: () => void;
  retry: () => void;
}

/** Under the roster's own key, so every existing invalidation of a
 *  gathering's attendees also refreshes the door's groups. The music admin
 *  target adds its segment before `"pages"`, under the admin roster's key. */
export const attendeePagesRoot = (
  slug: string | undefined,
  demoMode: boolean,
  apiTarget?: EventApiTarget,
) => [...eventKeys.attendees(slug, demoMode, apiTarget), "pages"] as const;

/** One past the root is the status, two past it the arrival filter and four
 *  past it the search term (indexes 5 and 7 for a member key); the check-in
 *  cache patch reads them back off each cached key. */
export const attendeePagesKey = (
  slug: string | undefined,
  demoMode: boolean,
  filter: AttendeePagesFilter,
  apiTarget?: EventApiTarget,
) =>
  [
    ...attendeePagesRoot(slug, demoMode, apiTarget),
    filter.status,
    filter.arrival ?? "any",
    "q",
    filter.q ?? "",
  ] as const;

/**
 * One server-paginated slice of a gathering's roster: the door's "still to
 * arrive" and "arrived" groups, and a name search over either RSVP status,
 * read through the events source port. Where the server keeps the roster,
 * rows are shown exactly as it returns them; nothing filters them again by
 * text on the client. A local roster (see `isRosterServerKept`) is one whole
 * answer, so its groups are cut from it here.
 */
export function useAttendeePages(
  slug: string | undefined,
  filter: AttendeePagesFilter,
  options: { isEnabled?: boolean; refetchIntervalMs?: number | null } = {},
): AttendeePagesResult {
  const source = useEventSource();
  const isRosterServerKept = source.capabilities.isRosterServerKept;
  const { apiTarget } = useEventHostScope();
  const isEnabled = options.isEnabled ?? true;
  // Only a local roster derives its groups from the whole roster; a server
  // roster leaves it alone.
  const { data: roster } = useAttendees(isRosterServerKept ? undefined : slug);

  const query = useInfiniteQuery<AttendeePage>({
    queryKey: attendeePagesKey(
      slug,
      isDemoScope(source.scope),
      filter,
      apiTarget,
    ),
    enabled: Boolean(slug) && isRosterServerKept && isEnabled,
    // A scope's door polls on its own interval, server roster only.
    refetchInterval: isRosterServerKept
      ? (options.refetchIntervalMs ?? false)
      : false,
    initialPageParam: 1,
    queryFn: ({ pageParam }) =>
      source.readAttendeePage(
        slug ?? "",
        filter,
        pageParam as number,
        apiTarget,
      ),
    getNextPageParam: (lastPage) =>
      lastPage.page * lastPage.pageSize < lastPage.total
        ? lastPage.page + 1
        : undefined,
    // A new search keeps the previous rows on screen until its own land.
    placeholderData: keepPreviousData,
  });

  const localRoster =
    filter.status === "going" ? roster?.going : roster?.waitlist;
  const { status, arrival, q } = filter;
  // The filter's primitive fields, because callers pass a fresh object
  // literal every render.
  const localResult = useMemo(
    () =>
      isRosterServerKept
        ? []
        : filterRosterRows(localRoster ?? [], { status, arrival, q }),
    [isRosterServerKept, localRoster, status, arrival, q],
  );

  const { hasNextPage, isFetchingNextPage, fetchNextPage, refetch } = query;
  // An explicit press, so it may try again after a failed load-more.
  const loadMore = useCallback(() => {
    if (!hasNextPage || isFetchingNextPage) return;
    void fetchNextPage();
  }, [hasNextPage, isFetchingNextPage, fetchNextPage]);
  const retry = useCallback(() => {
    void refetch();
  }, [refetch]);

  if (!isRosterServerKept) {
    return {
      rows: isEnabled ? localResult : [],
      total: localResult.length,
      hasMore: false,
      isLoading: !roster,
      isFetchingMore: false,
      isLoadError: false,
      isLoadMoreError: false,
      loadMore: () => undefined,
      retry: () => undefined,
    };
  }

  const pages = query.data?.pages ?? [];
  // A page-boundary shift can repeat a guest; the first occurrence stays.
  const seenSlugs = new Set<string>();
  const liveRows = pages
    .flatMap((page) => page.rows)
    .filter((row) => {
      if (seenSlugs.has(row.slug)) return false;
      seenSlugs.add(row.slug);
      return true;
    });
  return {
    rows: liveRows,
    total: pages[0]?.total ?? 0,
    hasMore: Boolean(hasNextPage),
    isLoading: query.isLoading,
    isFetchingMore: isFetchingNextPage,
    isLoadError: query.isError && !query.isFetchNextPageError,
    isLoadMoreError: query.isFetchNextPageError,
    loadMore,
    retry,
  };
}
