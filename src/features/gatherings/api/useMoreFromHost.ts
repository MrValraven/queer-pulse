import { useQuery } from "@tanstack/react-query";
import type { EventCardDTO } from "./events.api";
import { eventKeysFor } from "./eventKeys";
import { useEventSource } from "./useEventSource";

/**
 * `GatheringRecapPage`'s "more from this host" CTA: up to `MORE_FROM_HOST_LIMIT` (3) other
 * upcoming, published gatherings by the same host, soonest first, excluding
 * the one the recap is already about. A real query against `GET
 * /events?filter=upcoming&hostSlug=&excludeSlug=` (see `ListEventsQuery`).
 *
 * MSG-10/16 note: when the recapped gathering is part of a recurring series,
 * its next occurrence is itself a real `Event` row by the same host, so it
 * already surfaces in this same query — no separate series lookup needed.
 * `MoreFromHost` (the caller) recognizes that case via each card's own
 * `EventCardDTO.series` and reframes the section accordingly.
 *
 * Read through the events source port (`useEventSource`); the source decides
 * whether it reads at all (`canReadMoreFromHost`). The demo one never does, so
 * the recap page's demo experience stays the static prototype it always was.
 */
export function useMoreFromHost(hostSlug: string, excludeSlug: string) {
  const source = useEventSource();
  const keys = eventKeysFor(source.scope);
  return useQuery<EventCardDTO[]>({
    queryKey: keys.moreFromHost(hostSlug, excludeSlug),
    enabled: source.canReadMoreFromHost(hostSlug),
    queryFn: () => source.readMoreFromHost(hostSlug, excludeSlug),
  });
}
