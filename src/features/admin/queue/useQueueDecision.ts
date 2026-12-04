import {
  useQueryClient,
  type MutationKey,
  type QueryKey,
  type UseMutationOptions,
  type UseMutationResult,
} from "@tanstack/react-query";
import { useDemoMode } from "../../../app/providers/DemoModeProvider";
import { useDemoAwareMutation } from "../api/demoAwareMutation";
import {
  createQueueCache,
  type QueueCache,
  type QueueCacheParts,
  type QueueSnapshot,
  type RowId,
} from "./queueCache";

/**
 * What one decision does to its row in the cached tabs. Optimistic changes
 * land before the server answers and roll back on failure; result changes
 * land once the decision succeeds and never need a rollback.
 */
export type QueueRowChange<Row, Variables, Result> =
  | { kind: "optimisticRow"; row: (variables: Variables) => Row }
  | {
      kind: "optimisticUpdate";
      rowId: (variables: Variables) => RowId;
      /** Runs once per cached copy; null removes the row. */
      update: (existingRow: Row, variables: Variables) => Row | null;
    }
  | { kind: "optimisticRemoval"; rowId: (variables: Variables) => RowId }
  | { kind: "resultRow"; row: (result: Result, variables: Variables) => Row }
  | {
      kind: "resultRemoval";
      rowId: (result: Result, variables: Variables) => RowId;
    };

/**
 * When the queue's prefix (plus `alsoInvalidate`) is refetched:
 * - `liveSettled` (default): live mode, after success or failure
 * - `liveSuccess`: live mode, after success
 * - `successInBothModes`: after success in demo and live
 * - `never`
 */
export type QueueInvalidationTiming =
  "liveSettled" | "liveSuccess" | "successInBothModes" | "never";

export interface DecisionContext<Page> {
  snapshot: QueueSnapshot<Page>;
}

type DecisionMutationOptions<Result, ErrorType, Variables, Page> =
  UseMutationOptions<Result, ErrorType, Variables, DecisionContext<Page>>;

interface QueueDecisionBase<Row, Variables, Result, ErrorType, Page> {
  /** The real network call. Never runs in demo mode. */
  live: (variables: Variables) => Promise<Result>;
  rowChange?: QueueRowChange<Row, Variables, Result>;
  /** Demo log line, written as `logLabel + " (demo, no network)"`. Omitted:
   *  demo mode logs nothing. */
  logLabel?: string;
  logContext?: (variables: Variables) => Record<string, unknown>;
  demoLatencyMs?: number;
  mutationKey?: MutationKey;
  /** Default false: the caller reports failures itself, so the global error
   *  toast stays quiet (`meta.silentError`). */
  shouldToastErrors?: boolean;
  invalidateWhen?: QueueInvalidationTiming;
  /** Keys outside the queue refetched alongside it. */
  alsoInvalidate?: (variables: Variables) => QueryKey[];
  /** Live mode: refetch the queue after a failure this returns true for
   *  (a refusal saying the row moved on). */
  shouldInvalidateAfterLiveError?: (error: ErrorType) => boolean;
  /** Passthroughs, run after the queue's own work for the same step. */
  onSuccess?: DecisionMutationOptions<
    Result,
    ErrorType,
    Variables,
    Page
  >["onSuccess"];
  onError?: DecisionMutationOptions<
    Result,
    ErrorType,
    Variables,
    Page
  >["onError"];
  onSettled?: DecisionMutationOptions<
    Result,
    ErrorType,
    Variables,
    Page
  >["onSettled"];
  onLiveSuccess?: DecisionMutationOptions<
    Result,
    ErrorType,
    Variables,
    Page
  >["onSuccess"];
  onLiveError?: DecisionMutationOptions<
    Result,
    ErrorType,
    Variables,
    Page
  >["onError"];
  onLiveSettled?: DecisionMutationOptions<
    Result,
    ErrorType,
    Variables,
    Page
  >["onSettled"];
}

type DemoResult<Variables, Result> = (
  variables: Variables,
) => Result | Promise<Result>;

/** A decision whose result can be undefined may leave out `demoResult`
 *  (demo mode then resolves undefined); any other decision must give one. */
type DemoResultField<Variables, Result> = undefined extends Result
  ? { demoResult?: DemoResult<Variables, Result> }
  : { demoResult: DemoResult<Variables, Result> };

export type QueueDecisionConfig<Row, Variables, Result, ErrorType, Page> =
  QueueDecisionBase<Row, Variables, Result, ErrorType, Page> &
    DemoResultField<Variables, Result>;

function applyOptimisticChange<Row, Filter, Page, Variables, Result>(
  cache: QueueCache<Row, Filter, Page>,
  rowChange: QueueRowChange<Row, Variables, Result>,
  variables: Variables,
) {
  if (rowChange.kind === "optimisticRow") {
    cache.writeRow(rowChange.row(variables));
  } else if (rowChange.kind === "optimisticUpdate") {
    cache.updateRow(rowChange.rowId(variables), (existingRow) =>
      rowChange.update(existingRow, variables),
    );
  } else if (rowChange.kind === "optimisticRemoval") {
    cache.removeRow(rowChange.rowId(variables));
  }
}

function applyResultChange<Row, Filter, Page, Variables, Result>(
  cache: QueueCache<Row, Filter, Page>,
  rowChange: QueueRowChange<Row, Variables, Result>,
  result: Result,
  variables: Variables,
) {
  if (rowChange.kind === "resultRow") {
    cache.writeRow(rowChange.row(result, variables));
  } else if (rowChange.kind === "resultRemoval") {
    cache.removeRow(rowChange.rowId(result, variables));
  }
}

/**
 * The decision half of a queue: a demo-aware mutation that owns cancel,
 * snapshot, the cross-tab write, rollback and live invalidation. In demo
 * mode the cache write is the only record of the decision, so it runs in
 * both modes; only invalidation is live by default.
 */
export function useQueueDecision<
  Row,
  Filter,
  Page,
  PageParam,
  Variables,
  Result,
  ErrorType,
>(
  parts: QueueCacheParts<Row, Filter, Page, PageParam>,
  config: QueueDecisionConfig<Row, Variables, Result, ErrorType, Page>,
): UseMutationResult<Result, ErrorType, Variables, DecisionContext<Page>> {
  const { demoMode } = useDemoMode();
  const queryClient = useQueryClient();
  const cache = createQueueCache(parts, queryClient, demoMode);
  const {
    live,
    rowChange,
    logLabel,
    logContext,
    demoLatencyMs,
    mutationKey,
    shouldToastErrors = false,
    invalidateWhen = "liveSettled",
    alsoInvalidate,
    shouldInvalidateAfterLiveError,
    onSuccess,
    onError,
    onSettled,
    onLiveSuccess,
    onLiveError,
    onLiveSettled,
  } = config;
  const demoResult =
    (config as { demoResult?: DemoResult<Variables, Result> }).demoResult ??
    (() => undefined as Result);
  const isOptimistic =
    rowChange !== undefined && rowChange.kind.startsWith("optimistic");

  const invalidateQueue = (variables: Variables) => {
    void cache.invalidate();
    for (const queryKey of alsoInvalidate?.(variables) ?? []) {
      void queryClient.invalidateQueries({ queryKey });
    }
  };

  return useDemoAwareMutation<
    Result,
    ErrorType,
    Variables,
    DecisionContext<Page>
  >({
    demoMode,
    demoLatencyMs,
    demoResult,
    live,
    logLabel,
    logContext,
    ...(mutationKey ? { mutationKey } : {}),
    ...(shouldToastErrors ? {} : { meta: { silentError: true } }),
    ...(isOptimistic && rowChange
      ? {
          onMutate: async (variables: Variables) => {
            await cache.cancel();
            const snapshot = cache.snapshot();
            applyOptimisticChange(cache, rowChange, variables);
            return { snapshot };
          },
        }
      : {}),
    onSuccess: (...successArgs) => {
      if (rowChange && !isOptimistic) {
        applyResultChange(cache, rowChange, successArgs[0], successArgs[1]);
      }
      onSuccess?.(...successArgs);
      if (invalidateWhen === "successInBothModes") {
        invalidateQueue(successArgs[1]);
      }
    },
    onError: (...errorArgs) => {
      const context = errorArgs[2];
      if (context) cache.restore(context.snapshot);
      onError?.(...errorArgs);
    },
    ...(onSettled ? { onSettled } : {}),
    onLiveSuccess: (...successArgs) => {
      if (invalidateWhen === "liveSuccess") invalidateQueue(successArgs[1]);
      onLiveSuccess?.(...successArgs);
    },
    onLiveError: (...errorArgs) => {
      if (shouldInvalidateAfterLiveError?.(errorArgs[0])) {
        void cache.invalidate();
      }
      onLiveError?.(...errorArgs);
    },
    onLiveSettled: (...settledArgs) => {
      if (invalidateWhen === "liveSettled") invalidateQueue(settledArgs[2]);
      onLiveSettled?.(...settledArgs);
    },
  });
}
