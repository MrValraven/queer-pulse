import {
  useInfiniteQuery,
  useMutation,
  useQuery,
  useQueryClient,
  type QueryClient,
} from "@tanstack/react-query";
import { useDemoMode } from "../../../app/providers/DemoModeProvider";
import { useAuth } from "../../../app/providers/authContext";
import { useToast } from "../../../shared/components/feedback/useToast";
import { useTranslation } from "../../../shared/i18n/useTranslation";
import type {
  VerificationLevel,
  VerificationRequestStatus,
  VerificationType,
} from "../../economy/api/verification.api";
import {
  ADMIN_VERIFICATION_HISTORY,
  filterDemoVerifications,
} from "../adminVerifications.data";
import { filterDemoVerificationRequests } from "../verificationRequests.data";
import {
  demoVerificationRequestDetail,
  demoVerificationRequests,
  recordDemoVerificationDecision,
} from "../verificationRequestsDemoDecisions";
import { useDemoAwareMutation } from "./demoAwareMutation";
import {
  adminQueue,
  cursorRowsPage,
  type QueueCache,
  type QueueSnapshot,
} from "../queue/adminQueue";
import { bulkRefusalLines } from "../staffActionRefusals";
import {
  bulkDecideVerificationRequests,
  decideVerificationRequest,
  getAdminVerificationRequestDetail,
  getAdminVerificationRequests,
  getAdminVerifications,
  getVerificationHistory,
  overrideVerification,
  type AdminVerificationDTO,
  type AdminVerificationListDTO,
  type AdminVerificationRequestDetailDTO,
  type AdminVerificationRequestDTO,
  type AdminVerificationRequestListDTO,
  type BulkDecideVerificationRequestsResultDTO,
  type VerificationEventDTO,
  type VerificationLevelFilter,
  type VerificationRequestCounts,
  type VerificationRequestDecisionAction,
  type VerificationRequestSort,
  type VerificationRequestStatusFilter,
  type VerificationSort,
} from "./adminVerifications.api";

export const ADMIN_VERIFICATIONS_KEY = "admin-verifications";
export const ADMIN_VERIFICATION_HISTORY_KEY = "admin-verification-history";

const EMPTY_VERIFICATION_COUNTS: AdminVerificationListDTO["counts"] = {
  none: 0,
  email: 0,
  phone: 0,
  id_verified: 0,
};

export interface UseAdminVerificationsFilter {
  level: VerificationLevelFilter;
  query: string;
  sort: VerificationSort;
}

/**
 * The manual/stub verification review queue for the admin console —
 * filterable by level, free-text search, and sort, with real keyset
 * pagination via `useInfiniteQuery` (`fetchNextPage`/`hasNextPage` accumulate
 * `rows` across pages instead of truncating at page 1). `counts` reflects
 * the `query` search but is NOT scoped by `level` — it's the axis the four
 * level tabs vary across, per `GET /admin/verifications`.
 *
 * Demo mode returns the colocated fixture filtered/sorted in-memory (never
 * hits the network) as a single full page — this is a Moderator/Admin-only
 * endpoint that 403s for anyone else, so this fabricated data must never
 * appear as platform truth in live mode.
 */
export function useAdminVerifications(filter: UseAdminVerificationsFilter) {
  const { demoMode } = useDemoMode();
  const { level, query, sort } = filter;

  const infiniteQuery = useInfiniteQuery<AdminVerificationListDTO>({
    queryKey: [ADMIN_VERIFICATIONS_KEY, demoMode, filter],
    initialPageParam: undefined as string | undefined,
    queryFn: ({ pageParam }) => {
      if (demoMode) {
        return Promise.resolve(filterDemoVerifications({ level, query, sort }));
      }
      return getAdminVerifications({
        level,
        query: query || undefined,
        sort,
        cursor: pageParam as string | undefined,
      });
    },
    getNextPageParam: (lastPage) => lastPage.nextCursor ?? undefined,
  });

  const rows = infiniteQuery.data?.pages.flatMap((page) => page.rows) ?? [];
  const counts =
    infiniteQuery.data?.pages[0]?.counts ?? EMPTY_VERIFICATION_COUNTS;

  return { ...infiniteQuery, rows, counts };
}

/** A member's verification audit history for the drawer's history panel.
 *  Demo returns the colocated fixture's history for that member and never
 *  hits the (admin-only) network. */
export function useVerificationHistory(userId: string) {
  const { demoMode } = useDemoMode();
  const query = useQuery<VerificationEventDTO[]>({
    queryKey: [ADMIN_VERIFICATION_HISTORY_KEY, demoMode, userId],
    queryFn: () =>
      demoMode
        ? Promise.resolve(ADMIN_VERIFICATION_HISTORY[userId] ?? [])
        : getVerificationHistory(userId),
    enabled: Boolean(userId),
  });
  return {
    events: query.data ?? [],
    isLoading: query.isLoading,
    isError: query.isError,
    refetch: () => void query.refetch(),
  };
}

/** Manual override — live only (demo has no real record to change; the
 *  review UI disables the control there). `reason` maps to the backend's
 *  `note` field and is required by the service when lowering a level. */
export function useApplyVerificationLevel() {
  const queryClient = useQueryClient();
  return useMutation<
    AdminVerificationDTO,
    Error,
    { userId: string; level: VerificationLevel; reason?: string }
  >({
    mutationFn: ({ userId, level, reason }) =>
      overrideVerification(userId, level, reason),
    // The drawer owns the error toast, so a SEC-141 refusal reads as its own
    // line and the global toast does not repeat it.
    meta: { silentError: true },
    onSuccess: (_updated, variables) => {
      // Override only ever runs live (demo disables the control), so these
      // invalidations target the live ("demoMode: false") cache entries the
      // same way the pre-existing override hook did.
      void queryClient.invalidateQueries({
        queryKey: [ADMIN_VERIFICATIONS_KEY, false],
      });
      void queryClient.invalidateQueries({
        queryKey: [ADMIN_VERIFICATION_HISTORY_KEY, false, variables.userId],
      });
    },
  });
}

// --- request lifecycle (Phase 2 review queue) ---

export const ADMIN_VERIFICATION_REQUESTS_KEY = "admin-verification-requests";
export const ADMIN_VERIFICATION_REQUEST_DETAIL_KEY =
  "admin-verification-request-detail";

const EMPTY_VERIFICATION_REQUEST_COUNTS: VerificationRequestCounts = {
  pending: 0,
  in_review: 0,
  approved: 0,
  rejected: 0,
  appealing: 0,
  withdrawn: 0,
};

export interface UseVerificationRequestsFilter {
  status: VerificationRequestStatusFilter;
  type?: VerificationType;
  query: string;
  sort: VerificationRequestSort;
  /**
   * OPS-04's "Assigned to me" filter. Applied SERVER-side in live mode (and
   * over the fixture in demo mode, so the two agree): this queue is keyset
   * paginated, and narrowing after the fetch would hide claimed rows that had
   * simply not loaded yet. Part of the query key, so switching it starts a new
   * keyset rather than reusing a cursor issued under the other value.
   */
  assignedTo?: "me" | "unassigned";
}

/** What the demo page needs beside the filter: the signed-in staff member,
 *  for "assigned to me". Kept out of the key, as before. */
interface VerificationRequestDemoInput {
  currentUserId: string | null;
}

type VerificationRequestQueueCache = QueueCache<
  AdminVerificationRequestDTO,
  UseVerificationRequestsFilter,
  AdminVerificationRequestListDTO
>;

/**
 * The review request queue, keyed `[prefix, demoMode, filter]` with the
 * filter object hashed whole. Cursor pages carry the status `counts`, so demo
 * mode builds its whole page with the shared fixture helper, over the
 * fixture with this session's demo decisions applied. A decided row keeps
 * its place on every tab until the refetch each decision starts, in both
 * modes; that refetch moves the row and the tab counts together.
 */
export const verificationRequestQueue = adminQueue<
  AdminVerificationRequestDTO,
  UseVerificationRequestsFilter,
  AdminVerificationRequestListDTO,
  string | undefined,
  VerificationRequestDemoInput
>({
  keyPrefix: ADMIN_VERIFICATION_REQUESTS_KEY,
  keyLayout: "filterObject",
  filterFields: ["status", "type", "query", "sort", "assignedTo"],
  pageShape: cursorRowsPage<
    AdminVerificationRequestDTO,
    AdminVerificationRequestListDTO
  >(),
  shouldDropRowsLeavingFilter: false,
  fetchPage: ({ filter, pageParam }) =>
    getAdminVerificationRequests({
      status: filter.status,
      type: filter.type,
      query: filter.query || undefined,
      sort: filter.sort,
      assignedTo: filter.assignedTo,
      cursor: pageParam,
    }),
  demoPage: ({ status, type, query, sort, assignedTo }, { currentUserId }) =>
    filterDemoVerificationRequests(
      {
        status,
        type,
        query,
        sort,
        assignedTo,
        // Demo mode has no server to resolve "me" against, so the signed-in
        // demo user is passed in. The live branch never sends an id at all.
        currentUserId,
      },
      demoVerificationRequests(),
    ),
});

/**
 * The Phase 2 manual-review request queue for the admin console's "Review
 * queue" segment — filterable by status, type, free-text search, and sort,
 * with real keyset pagination via `useInfiniteQuery` (mirrors
 * `useAdminVerifications` above exactly). `counts` reflects the `query`/`type`
 * search but is NOT scoped by `status` — it's the axis the six status tabs
 * vary across, per `GET /admin/verifications/requests`.
 *
 * Demo mode returns the colocated fixture filtered/sorted in-memory (never
 * hits the network) as a single full page — this is a Moderator/Admin-only
 * endpoint that 403s for anyone else, so this fabricated data must never
 * appear as platform truth in live mode.
 *
 * `isEnabled: false` mounts the hook without fetching. It sits in its own
 * options argument because `filter` is hashed whole into the query key, and
 * the admin rail (which passes it for a grant holder) has to keep sharing the
 * review queue page's cache entry.
 */
export function useVerificationRequests(
  filter: UseVerificationRequestsFilter,
  { isEnabled = true }: { isEnabled?: boolean } = {},
) {
  const { user } = useAuth();
  const { query, rows, firstPage } = verificationRequestQueue.useList(filter, {
    isEnabled,
    demoInput: { currentUserId: user?.id ?? null },
  });
  const counts = firstPage?.counts ?? EMPTY_VERIFICATION_REQUEST_COUNTS;

  return { ...query, rows, counts };
}

/** A single request's full detail (context, evidence, signals, history) for
 *  the review drawer. Demo returns the colocated fixture with this session's
 *  demo decision applied and never hits the (admin-only) network. */
export function useVerificationRequestDetail(id: string) {
  const { demoMode } = useDemoMode();
  const query = useQuery<AdminVerificationRequestDetailDTO | null>({
    queryKey: [ADMIN_VERIFICATION_REQUEST_DETAIL_KEY, demoMode, id],
    queryFn: () =>
      demoMode
        ? Promise.resolve(demoVerificationRequestDetail(id))
        : getAdminVerificationRequestDetail(id),
    enabled: Boolean(id),
  });
  return {
    detail: query.data ?? null,
    isLoading: query.isLoading,
    isError: query.isError,
    refetch: () => void query.refetch(),
  };
}

const STATUS_BY_DECISION_ACTION: Record<
  VerificationRequestDecisionAction,
  VerificationRequestStatus
> = {
  in_review: "in_review",
  approve: "approved",
  reject: "rejected",
};

export interface DecideVerificationRequestVars {
  id: string;
  action: VerificationRequestDecisionAction;
  reason?: string;
}

interface DecideRequestContext {
  previousLists: QueueSnapshot<AdminVerificationRequestListDTO>;
  previousDetail: AdminVerificationRequestDetailDTO | null | undefined;
}

/** Patches one request row's `status` on every cached queue filter of the
 *  current mode that holds it, in place. Shared by the single-row
 *  `useDecideVerificationRequest` and the bulk
 *  `useBulkDecideVerificationRequests` below so the two patches stay the
 *  same. */
function patchRequestRowStatus(
  cache: VerificationRequestQueueCache,
  id: string,
  status: VerificationRequestStatus,
) {
  cache.updateRow(id, (row) => ({
    ...row,
    status,
    updatedAt: new Date().toISOString(),
  }));
}

/** Patches the open detail drawer's cache entry for one request, if one is
 *  cached. Shared the same way as {@link patchRequestRowStatus}. */
function patchRequestDetailStatus(
  queryClient: QueryClient,
  demoMode: boolean,
  id: string,
  status: VerificationRequestStatus,
  reason: string | undefined,
) {
  queryClient.setQueryData<AdminVerificationRequestDetailDTO | null>(
    [ADMIN_VERIFICATION_REQUEST_DETAIL_KEY, demoMode, id],
    (data) =>
      data
        ? {
            ...data,
            status,
            decisionReason: reason ?? data.decisionReason,
            updatedAt: new Date().toISOString(),
          }
        : data,
  );
}

/**
 * Decide a request from the review drawer — mark in-review, approve, or
 * reject. Live mode calls `PATCH /admin/verifications/requests/:id`; demo
 * mode keeps the decision in the session's demo decisions
 * (`verificationRequestsDemoDecisions`). Both modes then reconcile the same
 * way, by invalidating the queue and the detail on settle, so the status tab
 * counts move with the decided row. Both modes patch the row's `status` on
 * every cached queue filter
 * of the current mode (through `verificationRequestQueue`'s cache, keeping
 * the row on each tab) AND the open detail drawer optimistically, and roll
 * both back on error. The detail patch keeps this hook hand-written.
 *
 * Approve raises the member's level via the Phase 1 override path
 * server-side, so on a successful approve this ALSO invalidates the level
 * console's list + history caches (live only — demo's level console is a
 * separate static fixture with no real level to change).
 */
export function useDecideVerificationRequest() {
  const { demoMode } = useDemoMode();
  const queryClient = useQueryClient();
  const cache = verificationRequestQueue.useCache();

  const patchRow = (id: string, status: VerificationRequestStatus) =>
    patchRequestRowStatus(cache, id, status);

  const patchDetail = (
    id: string,
    status: VerificationRequestStatus,
    reason: string | undefined,
  ) => patchRequestDetailStatus(queryClient, demoMode, id, status, reason);

  const mutation = useDemoAwareMutation<
    AdminVerificationRequestDTO,
    Error,
    DecideVerificationRequestVars,
    DecideRequestContext
  >({
    demoMode,
    demoResult: ({ id, action, reason }) => {
      const status = STATUS_BY_DECISION_ACTION[action];
      recordDemoVerificationDecision(id, status, reason);
      const demoRows = demoVerificationRequests();
      const decided = demoRows.find((row) => row.id === id) ?? demoRows[0]!;
      return { ...decided, status };
    },
    live: ({ id, action, reason }) =>
      decideVerificationRequest(id, action, reason),
    logLabel: "admin.verificationRequest.decide",
    logContext: ({ id, action }) => ({ id, action }),
    onMutate: async ({ id, action, reason }) => {
      await cache.cancel();
      const previousLists = cache.snapshot();
      const previousDetail =
        queryClient.getQueryData<AdminVerificationRequestDetailDTO | null>([
          ADMIN_VERIFICATION_REQUEST_DETAIL_KEY,
          demoMode,
          id,
        ]);
      const status = STATUS_BY_DECISION_ACTION[action];
      patchRow(id, status);
      patchDetail(id, status, reason);
      return { previousLists, previousDetail };
    },
    onError: (_error, { id }, context) => {
      if (context) {
        cache.restore(context.previousLists);
        queryClient.setQueryData(
          [ADMIN_VERIFICATION_REQUEST_DETAIL_KEY, demoMode, id],
          context.previousDetail,
        );
      }
    },
    onLiveSuccess: (updated) => {
      if (updated.status === "approved") {
        void queryClient.invalidateQueries({
          queryKey: [ADMIN_VERIFICATIONS_KEY, false],
        });
        void queryClient.invalidateQueries({
          queryKey: [ADMIN_VERIFICATION_HISTORY_KEY, false],
        });
      }
    },
    // Both modes: the demo reads answer the recorded decision, so the
    // refetch brings the status counts up to date there too.
    onSettled: (_data, _error, { id }) => {
      void cache.invalidate();
      void queryClient.invalidateQueries({
        queryKey: [ADMIN_VERIFICATION_REQUEST_DETAIL_KEY, demoMode, id],
      });
    },
    meta: { silentError: true },
  });

  return { decide: mutation.mutate, pending: mutation.isPending };
}

// --- bulk decide (Phase 3, Task 4) ---

export interface BulkDecideVerificationRequestsVars {
  ids: string[];
  action: VerificationRequestDecisionAction;
  reason?: string;
}

/**
 * The multi-select counterpart to `useDecideVerificationRequest` — the
 * Review-queue's `VerificationBulkActionBar` and the single-row keyboard
 * shortcuts (`A`/`R`, one id at a time) both go through this one hook.
 * Dual-mode like `useBulkListingAction`:
 *
 * - Demo mode never hits the network. It waits out the same demo latency,
 *   then for EACH id records the decision in the session's demo decisions
 *   and patches the row status across every cached queue filter AND the
 *   open detail drawer (the same pair `useDecideVerificationRequest`
 *   patches per row, just looped).
 * - Live mode calls the bulk endpoint once (one request server-side,
 *   returning which ids succeeded and which failed per-id).
 * - Both modes invalidate the shared queue cache on success, so the status
 *   tab counts follow the decided rows. Live has no optimistic patch: unlike a
 *   single-row decision, a bulk request can partially fail, and which ids
 *   actually landed is only known after the round trip.
 *
 * Approve raises each member's level via the Phase 1 override path
 * server-side, so a successful LIVE bulk approve (action === "approve" AND
 * at least one id succeeded) ALSO invalidates the level console's list +
 * history caches — same condition `useDecideVerificationRequest.onSuccess`
 * gates on (`updated.status === "approved"`), just checked against the
 * request `action` here since a bulk result has no single `status` to read.
 * A bulk reject or mark-in-review never touches those two caches.
 *
 * Every caller gets the same toast here (not left to `VerificationBulkActionBar`
 * to compose): full success reports how many succeeded, a partial result
 * also names how many were skipped.
 */
export function useBulkDecideVerificationRequests() {
  const { demoMode } = useDemoMode();
  const queryClient = useQueryClient();
  const cache = verificationRequestQueue.useCache();
  const { t } = useTranslation();
  const { showToast } = useToast();

  function reportOutcome(result: BulkDecideVerificationRequestsResultDTO) {
    if (result.failed.length > 0) {
      const refusalLines = bulkRefusalLines(result.failed).map((key) => t(key));
      showToast(
        {
          title: t("admin:verifications.requests.bulk.toast.partial", {
            succeeded: result.succeeded.length,
            failed: result.failed.length,
          }),
          detail: refusalLines.length > 0 ? refusalLines.join(" ") : undefined,
        },
        "warning",
      );
      return;
    }
    showToast(
      t("admin:verifications.requests.bulk.toast.success", {
        count: result.succeeded.length,
      }),
      "success",
    );
  }

  const mutation = useDemoAwareMutation<
    BulkDecideVerificationRequestsResultDTO,
    Error,
    BulkDecideVerificationRequestsVars
  >({
    demoMode,
    logLabel: "admin.verificationRequest.bulkDecide",
    logContext: ({ ids, action }) => ({ ids, action }),
    // The per-id cache patch IS the demo optimistic update (looped, unlike
    // the single-row hook), so it belongs in `demoResult`.
    demoResult: ({ ids, action, reason }) => {
      const status = STATUS_BY_DECISION_ACTION[action];
      for (const id of ids) {
        recordDemoVerificationDecision(id, status, reason);
        patchRequestRowStatus(cache, id, status);
        patchRequestDetailStatus(queryClient, demoMode, id, status, reason);
      }
      return { succeeded: ids, failed: [] };
    },
    live: ({ ids, action, reason }) =>
      bulkDecideVerificationRequests(ids, action, reason),
    onSuccess: (result) => {
      reportOutcome(result);
      // Both modes: the demo reads answer the recorded decisions.
      void cache.invalidate();
    },
    onLiveSuccess: (result, variables) => {
      // Only a bulk APPROVE raises a member's level server-side — a bulk
      // reject or mark-in-review has nothing for the level console to
      // reflect, so gate this on the action, not just on "something
      // succeeded" (see the doc comment above).
      if (variables.action === "approve" && result.succeeded.length > 0) {
        void queryClient.invalidateQueries({
          queryKey: [ADMIN_VERIFICATIONS_KEY, false],
        });
        void queryClient.invalidateQueries({
          queryKey: [ADMIN_VERIFICATION_HISTORY_KEY, false],
        });
      }
    },
    meta: { silentError: true },
  });

  return {
    bulkDecide: (
      ids: string[],
      action: VerificationRequestDecisionAction,
      reason?: string,
    ) => mutation.mutateAsync({ ids, action, reason }),
    pending: mutation.isPending,
  };
}
