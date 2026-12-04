import type {
  InfiniteData,
  InvalidateQueryFilters,
  QueryClient,
  QueryKey,
} from "@tanstack/react-query";
import type { KeyCodec } from "./keyCodec";
import type { PageShape } from "./pageShapes";

export type RowId = string;

/** A copy of every list the queue holds in one mode, taken before an
 *  optimistic write so a failed decision can put each list back. */
export type QueueSnapshot<Page> = Array<[QueryKey, InfiniteData<Page>]>;

/** What happened to the changed row on one cached list, handed to a queue's
 *  `adjustPageAfterRowChange` for every page of that list. */
export interface PageRowChange<Row> {
  previousRow: Row;
  /** null when the row left this list. */
  nextRow: Row | null;
  /** Whether this page held the row before the change. */
  isPageHoldingRow: boolean;
}

/** Where a queue's rows belong and what moves with them. */
export interface QueuePlacementRules<Row, Filter, Page> {
  rowIdOf: (row: Row) => RowId;
  matchesFilter: (row: Row, filter: Filter) => boolean;
  shouldDropRowsLeavingFilter: boolean;
  rowsEnteringFilter: "stayOut" | "prependToFirstPage";
  adjustPageAfterRowChange?: (page: Page, change: PageRowChange<Row>) => Page;
}

export interface QueueInvalidation<Filter> {
  /** Narrow to the lists of the current mode whose first filter values are
   *  these. Omitted: the whole prefix, both modes and every key under it. */
  leadingFilter?: Partial<Filter>;
  refetchType?: InvalidateQueryFilters["refetchType"];
}

/**
 * The cache of one queue in one mode. Writes reach only the list queries
 * this queue's codec built for that mode; other keys under the same prefix
 * (detail, history, editable) are never written.
 */
export interface QueueCache<Row, Filter, Page> {
  /** Stops in-flight fetches of this mode's lists so they cannot overwrite
   *  an optimistic write. */
  cancel(): Promise<void>;
  snapshot(): QueueSnapshot<Page>;
  restore(snapshot: QueueSnapshot<Page>): void;
  /** Replace the row wherever it is held; then it leaves lists whose tab it
   *  no longer matches, and enters first pages when the queue says so. */
  writeRow(row: Row): void;
  /** Same placement, with the next row computed from each held copy. An
   *  update that returns null removes the row. */
  updateRow(rowId: RowId, update: (existingRow: Row) => Row | null): void;
  /** Remove the row from every list. */
  removeRow(rowId: RowId): void;
  /** Remove the row only from lists whose tab no longer admits it, leaving
   *  every other list untouched. For queues that keep a decided row in view
   *  until the moderator moves on. */
  settleMembership(row: Row): void;
  invalidate(options?: QueueInvalidation<Filter>): Promise<void>;
}

export interface QueueCacheParts<Row, Filter, Page, PageParam> {
  keyPrefix: string;
  codec: KeyCodec<Filter>;
  pageShape: PageShape<Row, Page, PageParam>;
  placement: QueuePlacementRules<Row, Filter, Page>;
}

type NextRow<Row> = Row | null | ((existingRow: Row) => Row | null);

interface OwnedList<Filter, Page> {
  queryKey: QueryKey;
  filter: Filter;
  data: InfiniteData<Page>;
}

export function createQueueCache<Row, Filter, Page, PageParam>(
  parts: QueueCacheParts<Row, Filter, Page, PageParam>,
  queryClient: QueryClient,
  demoMode: boolean,
): QueueCache<Row, Filter, Page> {
  const { keyPrefix, codec, pageShape, placement } = parts;

  const isOwnedKey = (queryKey: QueryKey) =>
    codec.decode(queryKey)?.demoMode === demoMode;

  function ownedLists(): OwnedList<Filter, Page>[] {
    const lists: OwnedList<Filter, Page>[] = [];
    for (const [queryKey, data] of queryClient.getQueriesData<
      InfiniteData<Page>
    >({ queryKey: [keyPrefix] })) {
      const decoded = codec.decode(queryKey);
      if (!decoded || decoded.demoMode !== demoMode || !data) continue;
      lists.push({ queryKey, filter: decoded.filter, data });
    }
    return lists;
  }

  function findRow(data: InfiniteData<Page>, rowId: RowId): Row | undefined {
    for (const page of data.pages) {
      const found = pageShape
        .rowsOf(page)
        .find((row) => placement.rowIdOf(row) === rowId);
      if (found) return found;
    }
    return undefined;
  }

  function isPageHolding(page: Page, rowId: RowId): boolean {
    return pageShape
      .rowsOf(page)
      .some((row) => placement.rowIdOf(row) === rowId);
  }

  function placeOnList(
    list: OwnedList<Filter, Page>,
    rowId: RowId,
    next: NextRow<Row>,
    isSettling: boolean,
  ): InfiniteData<Page> | undefined {
    const existingRow = findRow(list.data, rowId);
    const nextRow =
      typeof next === "function"
        ? existingRow
          ? (next as (existingRow: Row) => Row | null)(existingRow)
          : null
        : next;
    const shouldDrop = isSettling || placement.shouldDropRowsLeavingFilter;
    const isMember =
      nextRow !== null &&
      (!shouldDrop || placement.matchesFilter(nextRow, list.filter));

    let pages: Page[];
    if (existingRow && isMember && !isSettling) {
      pages = list.data.pages.map((page) =>
        pageShape.withRows(
          page,
          pageShape
            .rowsOf(page)
            .map((row) =>
              placement.rowIdOf(row) === rowId ? (nextRow as Row) : row,
            ),
        ),
      );
    } else if (existingRow && !isMember) {
      pages = list.data.pages.map((page) =>
        pageShape.withRows(
          page,
          pageShape
            .rowsOf(page)
            .filter((row) => placement.rowIdOf(row) !== rowId),
        ),
      );
    } else if (
      !existingRow &&
      isMember &&
      !isSettling &&
      placement.rowsEnteringFilter === "prependToFirstPage"
    ) {
      pages = list.data.pages.map((page, pageIndex) =>
        pageIndex === 0
          ? pageShape.withRows(page, [
              nextRow as Row,
              ...pageShape.rowsOf(page),
            ])
          : page,
      );
    } else {
      return undefined;
    }

    const adjust = placement.adjustPageAfterRowChange;
    if (existingRow && adjust) {
      const isHeldByPage = list.data.pages.map((page) =>
        isPageHolding(page, rowId),
      );
      pages = pages.map((page, pageIndex) =>
        adjust(page, {
          previousRow: existingRow,
          nextRow: isMember ? nextRow : null,
          isPageHoldingRow: isHeldByPage[pageIndex] ?? false,
        }),
      );
    }
    return { ...list.data, pages };
  }

  function place(rowId: RowId, next: NextRow<Row>, isSettling: boolean) {
    for (const list of ownedLists()) {
      const placed = placeOnList(list, rowId, next, isSettling);
      if (placed) queryClient.setQueryData(list.queryKey, placed);
    }
  }

  return {
    cancel: () =>
      queryClient.cancelQueries({
        queryKey: [keyPrefix],
        predicate: (query) => isOwnedKey(query.queryKey),
      }),
    snapshot: () => ownedLists().map(({ queryKey, data }) => [queryKey, data]),
    restore: (snapshot) => {
      for (const [queryKey, data] of snapshot) {
        queryClient.setQueryData(queryKey, data);
      }
    },
    writeRow: (row) => place(placement.rowIdOf(row), row, false),
    updateRow: (rowId, update) => place(rowId, update, false),
    removeRow: (rowId) => place(rowId, null, false),
    settleMembership: (row) => place(placement.rowIdOf(row), row, true),
    invalidate: (options) =>
      queryClient.invalidateQueries({
        queryKey:
          options?.leadingFilter === undefined
            ? [keyPrefix]
            : codec.leadingKey(demoMode, options.leadingFilter),
        ...(options?.refetchType ? { refetchType: options.refetchType } : {}),
      }),
  };
}
