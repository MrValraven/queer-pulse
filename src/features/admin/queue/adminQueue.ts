import {
  useQueryClient,
  type QueryClient,
  type QueryKey,
  type UseMutationResult,
} from "@tanstack/react-query";
import { useDemoMode } from "../../../app/providers/DemoModeProvider";
import type { ItemsPage } from "../../../shared/api/pagination";
import type { AdminQueueConfig } from "./adminQueueConfig";
import { createKeyCodec } from "./keyCodec";
import { itemsPage, type PageShape } from "./pageShapes";
import {
  createQueueCache,
  type QueueCache,
  type QueueCacheParts,
} from "./queueCache";
import {
  useQueueDecision,
  type DecisionContext,
  type QueueDecisionConfig,
} from "./useQueueDecision";
import {
  useQueueList,
  type QueueList,
  type QueueListOptions,
} from "./useQueueList";

export type { AdminQueueConfig, QueuePageRequest } from "./adminQueueConfig";
export type { KeyLayout } from "./keyCodec";
export {
  cursorDataPage,
  cursorRowsPage,
  itemsPage,
  rowsPage,
  type PageShape,
} from "./pageShapes";
export type {
  PageRowChange,
  QueueCache,
  QueueInvalidation,
  QueueSnapshot,
  RowId,
} from "./queueCache";
export type {
  DecisionContext,
  QueueDecisionConfig,
  QueueInvalidationTiming,
  QueueRowChange,
} from "./useQueueDecision";
export type { QueueList, QueueListOptions } from "./useQueueList";

/**
 * One admin triage queue: a moderator's list of rows split into tabs, and the
 * decisions that move rows between them.
 */
export interface AdminQueue<Row, Filter, Page, PageParam, DemoInput> {
  readonly keyPrefix: string;
  /** The list for one tab, demo and live. */
  useList(
    filter: Filter,
    options?: QueueListOptions<DemoInput>,
  ): QueueList<Row, Page, PageParam>;
  /** A decision on this queue's rows. */
  useDecision<Variables, Result = unknown, ErrorType = Error>(
    config: QueueDecisionConfig<Row, Variables, Result, ErrorType, Page>,
  ): UseMutationResult<Result, ErrorType, Variables, DecisionContext<Page>>;
  /** The cache bound to this render's client and mode, for decisions that
   *  write several rows or other caches beside the queue. */
  useCache(): QueueCache<Row, Filter, Page>;
  cacheFor(
    queryClient: QueryClient,
    demoMode: boolean,
  ): QueueCache<Row, Filter, Page>;
  /** The list key for one tab, for seeding a cache in a spec. */
  keyFor(demoMode: boolean, filter: Filter): QueryKey;
  readonly pageShape: PageShape<Row, Page, PageParam>;
}

/**
 * Declares an admin triage queue. The returned queue owns the key layout,
 * paging, demo filtering, the cross-tab write and drop, rollback and live
 * invalidation; the queue file only says what is specific to it.
 *
 * Usage (see `api/useAdminDsar.ts`):
 * ```ts
 * const dsarQueue = adminQueue<AdminDsarRequestDTO, { status: AdminDsarFilter }>({
 *   keyPrefix: "admin-dsar",
 *   filterFields: ["status"],
 *   fetchPage: ({ filter, pageParam }) => getAdminDsarRequests({ page: pageParam, ... }),
 *   demoRows: async () => (await import("../adminDsar.data")).ADMIN_DSAR_REQUESTS,
 *   matchesFilter: (request, { status }) => status === "all" || request.status === status,
 * });
 * ```
 */
export function adminQueue<
  Row,
  Filter,
  Page = ItemsPage<Row>,
  PageParam = number,
  DemoInput = undefined,
>(
  config: AdminQueueConfig<Row, Filter, Page, PageParam, DemoInput>,
): AdminQueue<Row, Filter, Page, PageParam, DemoInput> {
  const codec = createKeyCodec<Filter>(
    config.keyPrefix,
    config.filterFields,
    config.keyLayout ?? "demoModeThenFilter",
  );
  const pageShape =
    config.pageShape ??
    (itemsPage<Row>() as unknown as PageShape<Row, Page, PageParam>);
  const matchesFilter = config.matchesFilter ?? (() => true);
  const parts: QueueCacheParts<Row, Filter, Page, PageParam> = {
    keyPrefix: config.keyPrefix,
    codec,
    pageShape,
    placement: {
      rowIdOf:
        config.rowId ?? ((row: Row) => (row as unknown as { id: string }).id),
      matchesFilter,
      shouldDropRowsLeavingFilter: config.shouldDropRowsLeavingFilter ?? true,
      rowsEnteringFilter: config.rowsEnteringFilter ?? "stayOut",
      adjustPageAfterRowChange: config.adjustPageAfterRowChange,
    },
  };

  return {
    keyPrefix: config.keyPrefix,
    pageShape,
    useList(filter, options) {
      return useQueueList(
        config,
        codec,
        pageShape,
        matchesFilter,
        filter,
        options,
      );
    },
    useDecision(decisionConfig) {
      return useQueueDecision(parts, decisionConfig);
    },
    useCache() {
      const { demoMode } = useDemoMode();
      const queryClient = useQueryClient();
      return createQueueCache(parts, queryClient, demoMode);
    },
    cacheFor(queryClient, demoMode) {
      return createQueueCache(parts, queryClient, demoMode);
    },
    keyFor(demoMode, filter) {
      return codec.encode(demoMode, filter);
    },
  };
}
