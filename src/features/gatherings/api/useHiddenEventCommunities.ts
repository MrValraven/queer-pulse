import { useCallback, useMemo } from "react";
import {
  useMutationState,
  useQuery,
  type InfiniteData,
  type QueryClient,
  type QueryFilters,
} from "@tanstack/react-query";
import {
  HIDEABLE_UPCOMING_LISTS,
  isDemoSlugHidden,
} from "../hiddenEventCommunities";
import type { EventSource } from "./eventSource";
import { eventKeys, eventKeysFor } from "./eventKeys";
import type { HiddenEventCommunityDTO } from "./hiddenEventCommunities.api";
import type { EventsPageVM } from "./source/list";
import { useEventSource } from "./useEventSource";

/** How long a hidden list stays fresh. One the server keeps goes stale after
 *  30 seconds; one kept in this session's cache alone never goes stale and is
 *  never collected (the actions write it, and it never refetches back to the
 *  seed). */
function hiddenListCachePolicy(isHiddenListServerKept: boolean) {
  return {
    staleTime: isHiddenListServerKept ? 30_000 : Infinity,
    ...(isHiddenListServerKept ? {} : { gcTime: Infinity }),
  };
}

/** The hidden list query, read through the events source port. */
function useHiddenListQuery(source: EventSource) {
  const keys = eventKeysFor(source.scope);
  return useQuery<HiddenEventCommunityDTO[]>({
    queryKey: keys.hiddenCommunities(),
    queryFn: () => source.readHiddenCommunities(),
    ...hiddenListCachePolicy(source.capabilities.isHiddenListServerKept),
  });
}

export interface HiddenEventCommunitiesResult {
  /** The member's hidden communities, newest first. */
  communities: HiddenEventCommunityDTO[];
  hiddenIds: ReadonlySet<string>;
  hiddenSlugs: ReadonlySet<string>;
  isLoading: boolean;
  isError: boolean;
  refetch: () => void;
}

/**
 * The communities the member hid from their events lists. Read by the Browse
 * refine group, the Browse notice and the settings pane; changed through
 * `useHiddenEventCommunityActions`.
 */
export function useHiddenEventCommunities(): HiddenEventCommunitiesResult {
  const source = useEventSource();
  const query = useHiddenListQuery(source);
  const communities = useMemo(() => query.data ?? [], [query.data]);
  const hiddenIds = useMemo(
    () => new Set(communities.map((community) => community.communityId)),
    [communities],
  );
  const hiddenSlugs = useMemo(
    () => new Set(communities.map((community) => community.slug)),
    [communities],
  );
  const { refetch } = query;
  return {
    communities,
    hiddenIds,
    hiddenSlugs,
    isLoading: query.isLoading,
    isError: query.isError,
    refetch: useCallback(() => void refetch(), [refetch]),
  };
}

/** For the homepage's static demo strip (it renders its own list, outside the
 *  events query): whether the demo gathering with this slug is hidden. It
 *  always reads the demo hidden list, whichever source answers the events, so
 *  it never goes through the source port. */
export function useIsDemoGatheringHidden(): (slug: string) => boolean {
  const query = useQuery<HiddenEventCommunityDTO[]>({
    queryKey: eventKeysFor("demo").hiddenCommunities(),
    queryFn: () => Promise.resolve<HiddenEventCommunityDTO[]>([]),
    ...hiddenListCachePolicy(false),
  });
  const hiddenIds = useMemo(
    () => new Set((query.data ?? []).map((row) => row.communityId)),
    [query.data],
  );
  return useCallback(
    (slug: string) => isDemoSlugHidden(slug, hiddenIds),
    [hiddenIds],
  );
}

/** Whether a hide or unhide of this slug is in flight, from any component
 *  (keyed under the hidden list root). A row disables its button meanwhile. */
export function useIsHiddenCommunityChangePending(): (slug: string) => boolean {
  const pendingSlugs = useMutationState({
    filters: {
      mutationKey: eventKeys.hiddenCommunitiesRoot,
      status: "pending",
    },
    select: (mutation) =>
      (mutation.state.variables as { slug?: string } | undefined)?.slug,
  });
  return useCallback(
    (slug: string) => pendingSlugs.includes(slug),
    [pendingSlugs],
  );
}

/**
 * Refetches every list a hidden community can change, once the LAST hide or
 * unhide in flight settles (the settling one still counts as mutating). An
 * earlier settle would refetch the lists and the hidden list while a later
 * change is pending, bringing its cards and its chip back until it lands.
 * A hidden list kept in the session cache alone is never refetched (it would
 * resolve the seed). Resolves true once the active lists have refetched,
 * false when it skipped.
 */
export async function refreshAfterLastHiddenChange(
  queryClient: QueryClient,
  isHiddenListServerKept: boolean,
): Promise<boolean> {
  const changesInFlight = queryClient.isMutating({
    mutationKey: eventKeys.hiddenCommunitiesRoot,
  });
  if (changesInFlight > 1) return false;
  const roots = [
    eventKeys.listRoot,
    eventKeys.homepageGatheringsRoot,
    eventKeys.moreFromHostRoot,
    ...(isHiddenListServerKept ? [eventKeys.hiddenCommunitiesRoot] : []),
  ];
  await Promise.all(
    roots.map((queryKey) => queryClient.invalidateQueries({ queryKey })),
  );
  return true;
}

/** Every row the cached upcoming lists the filters match currently hold. */
function cachedUpcomingRows(queryClient: QueryClient, filters: QueryFilters) {
  return queryClient
    .getQueriesData<InfiniteData<EventsPageVM>>(filters)
    .flatMap(([, data]) => data?.pages ?? [])
    .flatMap((page) => page.items);
}

/**
 * Whether a co-hosted event the member hid a community from stays listed.
 * A source that can tell on its own (`isEventHiddenLocally`, the demo one
 * applies the rule to its registry) answers against the saved hidden list.
 * Otherwise the upcoming lists on screen are read once they hold the server's
 * answer, refetched here when `refreshing` skipped for a later change.
 */
export async function doesHiddenEventStay(
  queryClient: QueryClient,
  source: EventSource,
  slug: string,
  refreshing: Promise<boolean>,
): Promise<boolean> {
  const hiddenRows =
    queryClient.getQueryData<HiddenEventCommunityDTO[]>(
      eventKeysFor(source.scope).hiddenCommunities(),
    ) ?? [];
  const isHiddenLocally = source.isEventHiddenLocally(
    slug,
    new Set(hiddenRows.map((row) => row.communityId)),
  );
  if (isHiddenLocally !== undefined) return !isHiddenLocally;
  const activeUpcomingLists: QueryFilters = {
    ...HIDEABLE_UPCOMING_LISTS,
    type: "active",
  };
  if (!(await refreshing)) {
    await queryClient.refetchQueries(activeUpcomingLists);
  }
  return cachedUpcomingRows(queryClient, activeUpcomingLists).some(
    (event) => event.slug === slug,
  );
}

/** The id of a community a cached upcoming card names by `slug`, for a hide
 *  that arrives with a slug alone (the refine search). */
export function findCachedCommunityId(
  queryClient: QueryClient,
  slug: string,
): string | undefined {
  return cachedUpcomingRows(queryClient, HIDEABLE_UPCOMING_LISTS).find(
    (event) => event.hostingCommunity?.slug === slug,
  )?.hostingCommunity?.id;
}

/**
 * Demo mode keeps the hidden list in the query cache alone, so it must outlive
 * every observer: a hide made from a card on Highlights, with no hidden list
 * mounted, would otherwise be garbage collected five minutes later and quietly
 * bring the events back. The actions call it before each demo write (a
 * mounted list query sets the same options). Idempotent, demo key only.
 */
export function keepDemoHiddenListForSession(queryClient: QueryClient): void {
  queryClient.setQueryDefaults(eventKeys.hiddenCommunities(true), {
    staleTime: Infinity,
    gcTime: Infinity,
  });
}
