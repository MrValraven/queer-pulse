import { useFormat } from "../../../shared/i18n/format";
import { useTranslation } from "../../../shared/i18n/useTranslation";
import type { CommunityEvent } from "../community.model";
import { pulseEventToCommunityEvent } from "./communities.adapters";
import { communityKeysFor } from "./communityQueryKeys";
import type { CommunityUpcomingGatheringsDTO } from "./communityUpcomingGatherings.api";
import { useCommunityPagedRead } from "./useCommunityPagedRead";
import { useCommunitySource } from "./useCommunitySource";

export interface CommunityUpcomingGatheringsResult {
  /** Every page loaded so far, soonest first. */
  events: CommunityEvent[];
  isLoading: boolean;
  isError: boolean;
  /** A further page is waiting behind "Show more gatherings". */
  hasMore: boolean;
  isLoadingMore: boolean;
  loadMore: () => void;
  refetch: () => void;
}

const NOOP = () => {};
const EMPTY: CommunityUpcomingGatheringsResult = {
  events: [],
  isLoading: false,
  isError: false,
  hasMore: false,
  isLoadingMore: false,
  loadMore: NOOP,
  refetch: NOOP,
};

/**
 * `GET /communities/:slug/upcoming-gatherings` — the gatherings a PROSPECTIVE
 * member may see on a community's Events tab (PRD-145).
 *
 * The exact mirror image of `useCommunityPulse`: that one is enabled for a
 * roster member and this one for everybody else, and the two are never called
 * together. A non-member used to get the pulse's `enabled: false` and
 * therefore an empty list, so the Events tab told every prospective member
 * "No gatherings on the calendar yet" no matter how full the calendar was.
 *
 * Read through the communities port (`source/posts.ts`). The demo snapshot
 * answers null (no lane), and the hook hands back `EMPTY` then, exactly as
 * `useCommunityPulse` does: the prototype keeps reading the mock
 * `living.events`.
 *
 * Paged at 10 by the server. Two surfaces subscribe to this one query (the
 * detail state hook, which feeds the events into the hub's view-model and the
 * tab's count, and `EventsTab` itself, which owns the "show more" control), so
 * they share a single react-query cache entry and a single request.
 */
export function useCommunityUpcomingGatherings(
  slug: string | undefined,
  options: { enabled?: boolean } = {},
): CommunityUpcomingGatheringsResult {
  const { enabled = true } = options;
  const source = useCommunitySource();
  const { t } = useTranslation();
  const fmt = useFormat();
  const paged = useCommunityPagedRead<CommunityUpcomingGatheringsDTO, null>({
    queryKey: communityKeysFor(source.scope).upcomingGatherings(slug),
    snapshot: source.upcomingGatheringsSnapshot(slug),
    // `enabled` holds the slug back, so the read only runs with one.
    readPage: (page) => source.readUpcomingGatheringsPage(slug!, page),
    initialPageParam: 1,
    getNextPageParam: (lastPage) =>
      lastPage.hasMore ? lastPage.page + 1 : undefined,
    enabled: enabled && Boolean(slug),
  });

  // The snapshot answered null: the adapter keeps no lane (demo).
  if (paged.isSnapshotAnswered) return EMPTY;
  if (!paged.pages) {
    return {
      ...EMPTY,
      isLoading: paged.isLoading,
      isError: paged.isError,
      refetch: paged.refetch,
    };
  }

  const onlineLabel = t("gatherings:spots.online");
  const events = paged.pages.flatMap((page) =>
    page.items.map((gathering) =>
      pulseEventToCommunityEvent(
        {
          slug: gathering.slug,
          title: gathering.title,
          startAt: gathering.startAt,
          // Carried because this lane now shows a gathering that is UNDERWAY:
          // an overnight party at 23:00 and a festival on its second day both
          // reach this list, and without the end the row would print their
          // opening day as the whole schedule.
          endAt: gathering.endAt,
          venue: gathering.venue,
          isOnline: gathering.isOnline,
          // Null means the host turned the attendee count off, on this lane
          // and on the pulse lane alike. Both null and zero read as
          // "open to all" rather than as "0 going", which would be a number
          // this response deliberately does not carry.
          goingCount: gathering.goingCount ?? 0,
          hostedAs: gathering.hostedAs,
          leadCommunity: gathering.leadCommunity,
        },
        fmt,
        t,
        gathering.goingCount && gathering.goingCount > 0
          ? t("gatherings:spots.going", { count: gathering.goingCount })
          : t("gatherings:spots.openToAll"),
        onlineLabel,
      ),
    ),
  );

  return {
    events,
    isLoading: false,
    isError: false,
    hasMore: paged.hasNextPage,
    isLoadingMore: paged.isFetchingNextPage,
    loadMore: paged.fetchNextPage,
    refetch: paged.refetch,
  };
}
