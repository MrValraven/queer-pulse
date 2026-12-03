import { useQuery } from "@tanstack/react-query";
import { eventKeysFor } from "./eventKeys";
import type { EventMentionOption } from "./source/list";
import { useEventSource } from "./useEventSource";

export type { EventMentionOption };

/**
 * `e/event` mention-typeahead corpus, read through the events source port
 * (`useEventSource`). Used only by `useMentionSuggestions`.
 *
 * The demo adapter reads `gatheringDetails` (`../data.ts`), the raw
 * `Record<slug, GatheringDetail>` registry that backs `/gatherings/:slug`
 * pages: each `GatheringDetail` carries its own `slug` beside `title`, where
 * a `CalendarEvent` (used by the calendar grid) has none. The live adapter
 * calls `GET /events` and maps `EventCardDTO` directly (NOT via
 * `cardToCalendarEvent`, which drops the slug). The demo one never calls the
 * live API.
 */
export function useEventMentionOptionsQuery() {
  const source = useEventSource();
  const query = useQuery<EventMentionOption[]>({
    queryKey: eventKeysFor(source.scope).mentionOptions(),
    queryFn: () => source.readMentionOptions(),
  });
  return {
    options: query.data ?? [],
    isError: query.isError,
    isLoading: query.isLoading,
    refetch: () => void query.refetch(),
  };
}

/** The event mention corpus on its own, for `useMentionSuggestions`. A failed corpus
 *  fetch degrades to an empty typeahead rather than an error panel inside a
 *  dropdown; callers that need the failure read `useEventMentionOptionsQuery`. */
export function useEventMentionOptions(): EventMentionOption[] {
  return useEventMentionOptionsQuery().options;
}
