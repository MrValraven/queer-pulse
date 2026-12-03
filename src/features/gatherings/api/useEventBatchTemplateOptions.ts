import { useInfiniteQuery } from "@tanstack/react-query";
import type { EventBatchTemplateOption } from "./eventBatch.api";
import { eventKeysFor } from "./eventKeys";
import type { EventBatchTemplatePage } from "./source/list";
import { useEventSource } from "./useEventSource";

export interface EventBatchTemplateOptionsResult {
  options: EventBatchTemplateOption[];
  isLoading: boolean;
  isError: boolean;
  hasNextPage: boolean;
  isFetchingNextPage: boolean;
  fetchNextPage: () => void;
  refetch: () => void;
}

/**
 * The events a member can start a month from: `GET /events?filter=hosting`
 * (hosted and co-hosted, past and upcoming, newest first), with cancelled
 * events dropped because the template routes refuse them. The key sits under
 * `eventKeys.listRoot`, so every create that refreshes the event lists
 * refreshes the picker too; `"batchTemplates"` holds the filter position.
 * Read through the events source port (`useEventSource`); the demo adapter
 * serves one page from `addMonth/eventBatchDemo.ts`.
 */
export function useEventBatchTemplateOptions(): EventBatchTemplateOptionsResult {
  const source = useEventSource();
  const keys = eventKeysFor(source.scope);
  const query = useInfiniteQuery<EventBatchTemplatePage>({
    queryKey: keys.batchTemplates(),
    initialPageParam: 1,
    meta: { silentError: true },
    queryFn: ({ pageParam }) =>
      source.readBatchTemplatePage(pageParam as number),
    getNextPageParam: (lastPage, allPages) => {
      const loadedCount = allPages.reduce(
        (count, page) => count + page.rawCount,
        0,
      );
      // An empty page ends the list even when `total` is stale.
      return lastPage.rawCount > 0 && loadedCount < lastPage.total
        ? lastPage.page + 1
        : undefined;
    },
  });
  return {
    options: query.data?.pages.flatMap((page) => page.options) ?? [],
    isLoading: query.isLoading,
    isError: query.isError,
    hasNextPage: query.hasNextPage,
    isFetchingNextPage: query.isFetchingNextPage,
    fetchNextPage: () => void query.fetchNextPage(),
    refetch: () => void query.refetch(),
  };
}
