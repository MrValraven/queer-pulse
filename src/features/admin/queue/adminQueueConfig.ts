import type { KeyLayout } from "./keyCodec";
import type { PageShape } from "./pageShapes";
import type { PageRowChange, RowId } from "./queueCache";

export interface QueuePageRequest<Filter, PageParam> {
  filter: Filter;
  pageParam: PageParam;
  readonly signal: AbortSignal;
}

/**
 * Everything one admin triage queue declares. Only `keyPrefix`,
 * `filterFields`, `fetchPage` and a demo source are required; the rest
 * defaults to the common queue: `{ items, total, page, pageSize }` pages,
 * rows identified by `id`, keys shaped `[prefix, demoMode, ...filter]`, and a
 * decided row leaving every tab it no longer matches.
 */
export interface AdminQueueConfig<
  Row,
  Filter,
  Page,
  PageParam,
  DemoInput = undefined,
> {
  keyPrefix: string;
  /** The filter fields in key order. */
  filterFields: readonly (keyof Filter & string)[];
  /** Default `demoModeThenFilter`. */
  keyLayout?: KeyLayout;
  /** Default `itemsPage()`. */
  pageShape?: PageShape<Row, Page, PageParam>;
  /** Default `row.id`. */
  rowId?: (row: Row) => RowId;
  /** The live call for one page. Never runs in demo mode. */
  fetchPage: (request: QueuePageRequest<Filter, PageParam>) => Promise<Page>;
  /**
   * Whether a row belongs on the tab this filter shows. The same rule picks
   * the demo rows for a tab and decides whether a decided row stays on each
   * cached tab. Criteria the backend applies that a decision cannot change
   * (search text, a group, the inviter) belong in `demoRows`. Omitted: every
   * row belongs on every tab.
   */
  matchesFilter?: (row: Row, filter: Filter) => boolean;
  /** Default true. False keeps a decided row on every tab that holds it
   *  until the next refetch. */
  shouldDropRowsLeavingFilter?: boolean;
  /** Default `stayOut`. `prependToFirstPage` puts a decided row at the top
   *  of every cached tab it now matches and was missing from. */
  rowsEnteringFilter?: "stayOut" | "prependToFirstPage";
  /** Page-level fields that move with a row (an unhandled count, a total).
   *  Runs on every page of a list whose copy of the row changed. */
  adjustPageAfterRowChange?: (page: Page, change: PageRowChange<Row>) => Page;
  /** The key holds what a staff member typed: an error reports it as
   *  "[private]". */
  isKeyPrivate?: boolean;
  /** A staleTime for demo mode; live mode then passes undefined (fetch
   *  fresh). */
  staleTimeInDemo?: number;
  /** Demo source, one of two. Rows for this filter before the tab rule;
   *  the module keeps the ones `matchesFilter` admits, sorts them with
   *  `demoOrder` and serves them as one page. */
  demoRows?: (
    filter: Filter,
    demoInput: DemoInput,
  ) => readonly Row[] | Promise<readonly Row[]>;
  demoOrder?: (first: Row, second: Row, filter: Filter) => number;
  /** Demo source, one of two. The whole demo page, served as given, for
   *  pages that carry counts or are filtered by a shared fixture helper. */
  demoPage?: (filter: Filter, demoInput: DemoInput) => Page | Promise<Page>;
}
