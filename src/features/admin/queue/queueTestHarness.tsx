import {
  QueryClient,
  QueryClientProvider,
  type InfiniteData,
} from "@tanstack/react-query";
import type { ReactNode } from "react";
import type { AdminQueue } from "./adminQueue";

/**
 * Seeds and reads a queue's cached tabs through its own key layout, so a
 * spec never builds or indexes a key by hand. Pair it with a `vi.mock` of
 * `useDemoMode` that answers the same `demoMode` the harness was made with.
 */
export function createQueueHarness<Row, Filter, Page, PageParam, DemoInput>(
  queue: AdminQueue<Row, Filter, Page, PageParam, DemoInput>,
  { demoMode }: { demoMode: boolean },
) {
  const queryClient = new QueryClient({
    defaultOptions: { queries: { retry: false }, mutations: { retry: false } },
  });

  function seedPage(filter: Filter, page: Page) {
    queryClient.setQueryData<InfiniteData<Page, PageParam>>(
      queue.keyFor(demoMode, filter),
      { pages: [page], pageParams: [queue.pageShape.initialPageParam] },
    );
  }

  function seedTab(filter: Filter, rows: Row[]) {
    const buildPage = queue.pageShape.singleDemoPage;
    if (!buildPage) {
      throw new Error(
        `Queue "${queue.keyPrefix}" pages carry more than rows: seed them with seedPage.`,
      );
    }
    seedPage(filter, buildPage(rows));
  }

  function pagesOn(filter: Filter): Page[] | undefined {
    return queryClient.getQueryData<InfiniteData<Page, PageParam>>(
      queue.keyFor(demoMode, filter),
    )?.pages;
  }

  function rowsOn(filter: Filter): Row[] | undefined {
    return pagesOn(filter)?.flatMap((page) => [
      ...queue.pageShape.rowsOf(page),
    ]);
  }

  function wrapper({ children }: { children: ReactNode }) {
    return (
      <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
    );
  }

  return { queryClient, seedPage, seedTab, pagesOn, rowsOn, wrapper };
}
