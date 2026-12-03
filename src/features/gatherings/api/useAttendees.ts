import { useQuery, useQueryClient } from "@tanstack/react-query";
import { eventKeysFor } from "./eventKeys";
import type { AttendeeRow } from "./events.adapters";
import { useEventHostScope } from "../eventHostScope";
import { useEventSource } from "./useEventSource";

/**
 * NOTE on shape: `going`/`waitlist`/`goingCount`/`waitlistCount`/`capacity`
 * are read AND optimistically patched by `useEventMutations.ts`'s
 * `useRsvp`/`useUnrsvp` (`queryClient.setQueryData(eventKeys.attendees(...),
 * { ...prev, goingCount: prev.goingCount + 1 })`) — kept exactly as they were
 * so that cache-patch keeps working unchanged. `*Page`/`hasMore*` are
 * additive: each RSVP status (`going`/`waitlisted`) is fetched a bounded
 * `PAGE_SIZE` page at a time server-side, replacing what used to be one
 * unbounded `GET /events/:slug/attendees` fetch of the entire guest list —
 * `loadMoreGoing`/`loadMoreWaitlist` below fetch and append further pages.
 */
export interface AttendeesResult {
  going: AttendeeRow[];
  waitlist: AttendeeRow[];
  goingCount: number;
  waitlistCount: number;
  capacity?: number;
  /**
   * Seats the going RSVPs actually occupy: one per going member plus every
   * extra guest they declared (LOC-07). This is the number capacity is
   * measured against. It used to be the row count, so a 20-seat gathering
   * where ten people each brought a plus-one reported ten free seats while
   * thirty arrived.
   */
  seatsTaken: number;
  /**
   * How many going members have been checked in at the door (LOC-03).
   *
   * NULLABLE, AND THE NULL IS LOAD-BEARING. `null` means the platform no
   * longer keeps this gathering's check-in records: they are cleared 30 days
   * after it ends, so past that point no count can be stated. `0` still means
   * nobody arrived. Coalescing the null to zero is the exact bug the server
   * side of this was changed to remove, so every consumer branches on it.
   */
  checkedInCount: number | null;
  goingPage: number;
  hasMoreGoing: boolean;
  waitlistPage: number;
  hasMoreWaitlist: boolean;
}

/**
 * Attendee list for the manage / day-of dashboard, read through the events
 * source port (`useEventSource`). The demo adapter returns the page's own
 * mock rosters; the live one fetches a bounded first page per RSVP status
 * (`going`/`waitlisted`), and `loadMoreGoing`/`loadMoreWaitlist` append
 * further pages wherever the server keeps the roster, patching the SAME
 * cached query the RSVP mutations' optimistic head-count already targets
 * (`eventKeysFor(scope).attendees`): see the shape note on `AttendeesResult`.
 */
export function useAttendees(
  slug: string | undefined,
  options: { refetchIntervalMs?: number | null } = {},
) {
  const source = useEventSource();
  const keys = eventKeysFor(source.scope);
  const isRosterServerKept = source.capabilities.isRosterServerKept;
  const { apiTarget } = useEventHostScope();
  const queryClient = useQueryClient();
  const key = keys.attendees(slug, apiTarget);

  const query = useQuery<AttendeesResult>({
    queryKey: key,
    enabled: Boolean(slug),
    // A scope's door polls on its own interval, only where the server keeps
    // the roster: a local roster never changes behind the page.
    refetchInterval: isRosterServerKept
      ? (options.refetchIntervalMs ?? false)
      : false,
    queryFn: () => source.readAttendees(slug ?? "", apiTarget),
  });

  const loadMore = async (status: "going" | "waitlisted") => {
    if (!slug || !isRosterServerKept) return;
    const prev = queryClient.getQueryData<AttendeesResult>(key);
    if (!prev) return;
    const nextPage =
      (status === "going" ? prev.goingPage : prev.waitlistPage) + 1;
    const page = await source.readRosterPage(slug, status, nextPage, apiTarget);
    const rows = page.rows;
    queryClient.setQueryData<AttendeesResult>(key, (current) => {
      if (!current) return current;
      return status === "going"
        ? {
            ...current,
            going: [...current.going, ...rows],
            goingPage: nextPage,
            hasMoreGoing: current.going.length + rows.length < page.total,
          }
        : {
            ...current,
            waitlist: [...current.waitlist, ...rows],
            waitlistPage: nextPage,
            hasMoreWaitlist: current.waitlist.length + rows.length < page.total,
          };
    });
  };

  return {
    ...query,
    loadMoreGoing: () => loadMore("going"),
    loadMoreWaitlist: () => loadMore("waitlisted"),
  };
}
