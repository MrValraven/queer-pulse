import {
  useInfiniteQuery,
  type InfiniteData,
  type QueryKey,
  type UseInfiniteQueryResult,
} from "@tanstack/react-query";
import { useDemoMode } from "../../../app/providers/DemoModeProvider";
import type { AdminQueueConfig } from "./adminQueueConfig";
import type { KeyCodec } from "./keyCodec";
import type { PageShape } from "./pageShapes";

export interface QueueListOptions<DemoInput> {
  /** Passed to the query as `enabled` only when given, so queues that never
   *  gate keep the client default. */
  isEnabled?: boolean;
  /** Render-time values the demo page needs that are not part of the key
   *  (the signed-in staff member, for "assigned to me"). */
  demoInput?: DemoInput;
}

export interface QueueList<Row, Page, PageParam> {
  query: UseInfiniteQueryResult<InfiniteData<Page, PageParam>, Error>;
  /** Every loaded page's rows, in page order. */
  rows: Row[];
  /** The first page's total, 0 while loading and for cursor pages. */
  total: number;
  /** The first page, for page-level fields (counts, unhandledCount). */
  firstPage: Page | undefined;
}

async function demoPageFor<Row, Filter, Page, PageParam, DemoInput>(
  config: AdminQueueConfig<Row, Filter, Page, PageParam, DemoInput>,
  pageShape: PageShape<Row, Page, PageParam>,
  matchesFilter: (row: Row, filter: Filter) => boolean,
  filter: Filter,
  demoInput: DemoInput,
): Promise<Page> {
  if (config.demoPage) return config.demoPage(filter, demoInput);
  if (!config.demoRows || !pageShape.singleDemoPage) {
    throw new Error(
      `Queue "${config.keyPrefix}" has no demo page: give it demoPage, or demoRows with a page shape that builds a single demo page.`,
    );
  }
  const rows = (await config.demoRows(filter, demoInput)).filter((row) =>
    matchesFilter(row, filter),
  );
  const demoOrder = config.demoOrder;
  const ordered = demoOrder
    ? [...rows].sort((first, second) => demoOrder(first, second, filter))
    : rows;
  return pageShape.singleDemoPage(ordered);
}

/**
 * The list half of a queue: builds the key, answers demo mode from the
 * fixture without touching the network, pages through live mode, and
 * flattens the loaded pages.
 */
export function useQueueList<Row, Filter, Page, PageParam, DemoInput>(
  config: AdminQueueConfig<Row, Filter, Page, PageParam, DemoInput>,
  codec: KeyCodec<Filter>,
  pageShape: PageShape<Row, Page, PageParam>,
  matchesFilter: (row: Row, filter: Filter) => boolean,
  filter: Filter,
  options: QueueListOptions<DemoInput> = {},
): QueueList<Row, Page, PageParam> {
  const { demoMode } = useDemoMode();
  const query = useInfiniteQuery<
    Page,
    Error,
    InfiniteData<Page, PageParam>,
    QueryKey,
    PageParam
  >({
    queryKey: codec.encode(demoMode, filter),
    ...(config.isKeyPrivate ? { meta: { isPrivateQueryKey: true } } : {}),
    // Set only for queues that set it today: an explicit undefined replaces
    // the client's default staleTime.
    ...(config.staleTimeInDemo === undefined
      ? {}
      : { staleTime: demoMode ? config.staleTimeInDemo : undefined }),
    ...(options.isEnabled === undefined ? {} : { enabled: options.isEnabled }),
    initialPageParam: pageShape.initialPageParam,
    queryFn: (context) => {
      if (demoMode) {
        return demoPageFor(
          config,
          pageShape,
          matchesFilter,
          filter,
          options.demoInput as DemoInput,
        );
      }
      return config.fetchPage({
        filter,
        pageParam: context.pageParam as PageParam,
        // Read lazily: react-query makes a fetch abortable only when the
        // signal is read, and most queue endpoints never read it.
        get signal() {
          return context.signal;
        },
      });
    },
    getNextPageParam: (lastPage) => pageShape.nextPageParam(lastPage),
  });
  const pages = query.data?.pages;
  return {
    query,
    rows: pages?.flatMap((page) => [...pageShape.rowsOf(page)]) ?? [],
    total: pageShape.totalOf(pages?.[0]),
    firstPage: pages?.[0],
  };
}
