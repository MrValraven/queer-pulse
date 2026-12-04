import type { ItemsPage } from "../../../shared/api/pagination";
import type { Paginated } from "../../../shared/contracts/contracts";

/**
 * How one page of a queue holds its rows and how paging moves on. The rest of
 * the queue module never reads a page field directly, so a queue whose
 * envelope differs (cursor paging, `rows` with counts) only picks a different
 * shape here.
 */
export interface PageShape<Row, Page, PageParam> {
  initialPageParam: PageParam;
  nextPageParam: (lastPage: Page) => PageParam | undefined;
  rowsOf: (page: Page) => readonly Row[];
  /** The same page holding these rows; every other field (total, counts,
   *  unhandledCount) is carried over unchanged. */
  withRows: (page: Page, rows: Row[]) => Page;
  /** The list total the queue hooks report: the first page's `total`, or 0
   *  while loading and for cursor pages, which carry no total. */
  totalOf: (firstPage: Page | undefined) => number;
  /** The one synthetic page demo mode answers with when a queue gives demo
   *  rows. Shapes whose pages carry more than rows (counts) have none, so
   *  those queues build their own demo page. */
  singleDemoPage?: (rows: Row[]) => Page;
}

interface NumberedPage {
  total: number;
  page: number;
  pageSize: number;
}

function nextPageNumber(lastPage: NumberedPage): number | undefined {
  return lastPage.page * lastPage.pageSize < lastPage.total
    ? lastPage.page + 1
    : undefined;
}

/**
 * `{ items, total, page, pageSize }` paged by number: most admin queues.
 * The demo page is `{ items, total: n, page: 1, pageSize: n || 1 }`, so demo
 * never asks for a second page. A page type with more required fields (an
 * `unhandledCount`) must build its own demo page.
 */
export function itemsPage<
  Row,
  Page extends ItemsPage<Row> = ItemsPage<Row>,
>(): PageShape<Row, Page, number> {
  return {
    initialPageParam: 1,
    nextPageParam: nextPageNumber,
    rowsOf: (page) => page.items,
    withRows: (page, rows) => ({ ...page, items: rows }),
    totalOf: (firstPage) => firstPage?.total ?? 0,
    singleDemoPage: (rows) =>
      ({
        items: rows,
        total: rows.length,
        page: 1,
        pageSize: rows.length || 1,
      }) as Page,
  };
}

/** `{ rows, total, page, pageSize, counts }` paged by number: listings. */
export function rowsPage<
  Row,
  Page extends NumberedPage & { rows: Row[] },
>(): PageShape<Row, Page, number> {
  return {
    initialPageParam: 1,
    nextPageParam: nextPageNumber,
    rowsOf: (page) => page.rows,
    withRows: (page, rows) => ({ ...page, rows }),
    totalOf: (firstPage) => firstPage?.total ?? 0,
  };
}

/** `{ rows, nextCursor, counts }` paged by cursor: verification requests. */
export function cursorRowsPage<
  Row,
  Page extends { rows: Row[]; nextCursor?: string | null },
>(): PageShape<Row, Page, string | undefined> {
  return {
    initialPageParam: undefined,
    nextPageParam: (lastPage) => lastPage.nextCursor ?? undefined,
    rowsOf: (page) => page.rows,
    withRows: (page, rows) => ({ ...page, rows }),
    totalOf: () => 0,
  };
}

/** `{ data, pageInfo }` paged by cursor: forum review. */
export function cursorDataPage<Row>(): PageShape<
  Row,
  Paginated<Row>,
  string | undefined
> {
  return {
    initialPageParam: undefined,
    nextPageParam: (lastPage) =>
      lastPage.pageInfo.hasMore && lastPage.pageInfo.nextCursor
        ? lastPage.pageInfo.nextCursor
        : undefined,
    rowsOf: (page) => page.data,
    withRows: (page, rows) => ({ ...page, data: rows }),
    totalOf: () => 0,
    singleDemoPage: (rows) => ({
      data: rows,
      pageInfo: { nextCursor: null, hasMore: false },
    }),
  };
}
