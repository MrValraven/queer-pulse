import {
  useInfiniteQuery,
  useQueryClient,
  type InfiniteData,
  type QueryClient,
} from "@tanstack/react-query";
import { useDemoMode } from "../../../../app/providers/DemoModeProvider";
import type {
  AdminCinemaAccessRequest,
  AdminCinemaAccessRequestPage,
  CinemaAccessGrant,
} from "../../../cinema/api/cinema.types";
import { isCinemaErrorCode } from "../../../cinema/cinemaErrors.data";
import {
  cinemaAccessRequestPagesWithout,
  dismissAdminCinemaAccessRequest,
  getAdminCinemaAccessRequests,
  grantAdminCinemaAccessRequest,
} from "../../api/cinemaAdminAccess.api";
import { cinemaAdminKeys } from "../../api/cinemaAdmin.keys";
import { useDemoAwareMutation } from "../../api/demoAwareMutation";

type AccessRequestPages = InfiniteData<AdminCinemaAccessRequestPage>;

/** Every row mutation shows its own line, so the global toast stays quiet. */
const SILENT_META = { silentError: true } as const;

/**
 * Waiting for Cinema, 30 a page, oldest first. The next page loads on "Show
 * more" only: no effect fetches it. The page passes `isEnabled: false` for a
 * viewer who cannot see the Waiting tab (an editorial-only role), so no
 * request fires.
 */
export function useCinemaAdminAccessRequests(
  options: { isEnabled?: boolean } = {},
) {
  const { demoMode } = useDemoMode();
  return useInfiniteQuery<
    AdminCinemaAccessRequestPage,
    Error,
    AccessRequestPages,
    ReturnType<typeof cinemaAdminKeys.accessRequests>,
    string | null
  >({
    queryKey: cinemaAdminKeys.accessRequests(demoMode),
    initialPageParam: null,
    getNextPageParam: (page) => page.nextCursor,
    enabled: options.isEnabled ?? true,
    staleTime: demoMode ? Number.POSITIVE_INFINITY : 30_000,
    queryFn: async ({ pageParam }) =>
      demoMode
        ? (
            await import("../demo/cinemaAdminDemoQueues")
          ).demoGetAdminCinemaAccessRequests(pageParam)
        : getAdminCinemaAccessRequests(pageParam),
  });
}

function removeRequestRow(
  queryClient: QueryClient,
  demoMode: boolean,
  requestId: string,
): void {
  queryClient.setQueryData<AccessRequestPages>(
    cinemaAdminKeys.accessRequests(demoMode),
    (data) =>
      cinemaAccessRequestPagesWithout(data, (row) => row.id === requestId),
  );
}

/** A request another console already granted or dismissed answers 404. The
 *  row is gone either way, so it leaves the list and the caller still reads
 *  the refusal. */
function removeRowWhenAlreadyGone(
  queryClient: QueryClient,
  demoMode: boolean,
  error: unknown,
  requestId: string,
): void {
  if (isCinemaErrorCode(error, "cinema_access_request_not_found"))
    removeRequestRow(queryClient, demoMode, requestId);
}

/** POST /admin/cinema/access-requests/:id/grant. The row leaves every loaded
 *  page, the Waiting count reads again, and the member's drawer line takes
 *  the grant. */
export function useGrantCinemaAccessRequest() {
  const { demoMode } = useDemoMode();
  const queryClient = useQueryClient();
  return useDemoAwareMutation<
    CinemaAccessGrant,
    unknown,
    AdminCinemaAccessRequest
  >({
    demoMode,
    demoLatencyMs: 0,
    meta: SILENT_META,
    demoResult: async (request) =>
      (
        await import("../demo/cinemaAdminDemoQueues")
      ).demoGrantAdminCinemaAccessRequest(request.id),
    live: (request) => grantAdminCinemaAccessRequest(request.id),
    onSuccess: (grant, request) => {
      removeRequestRow(queryClient, demoMode, request.id);
      void queryClient.invalidateQueries({
        queryKey: cinemaAdminKeys.counts(demoMode),
      });
      // The demo drawer reads the in-memory store through a cache that never
      // goes stale, so it takes the grant as written; live reads it again.
      if (demoMode)
        queryClient.setQueryData(
          cinemaAdminKeys.memberAccess(true, request.member.id),
          grant,
        );
      else
        void queryClient.invalidateQueries({
          queryKey: cinemaAdminKeys.memberAccess(false, request.member.id),
        });
    },
    onError: (error, request) =>
      removeRowWhenAlreadyGone(queryClient, demoMode, error, request.id),
  });
}

/** DELETE /admin/cinema/access-requests/:id. Quiet: the member hears nothing. */
export function useDismissCinemaAccessRequest() {
  const { demoMode } = useDemoMode();
  const queryClient = useQueryClient();
  return useDemoAwareMutation<void, unknown, AdminCinemaAccessRequest>({
    demoMode,
    demoLatencyMs: 0,
    meta: SILENT_META,
    demoResult: async (request) =>
      (
        await import("../demo/cinemaAdminDemoQueues")
      ).demoDismissAdminCinemaAccessRequest(request.id),
    live: (request) => dismissAdminCinemaAccessRequest(request.id),
    onSuccess: (_result, request) => {
      removeRequestRow(queryClient, demoMode, request.id);
      void queryClient.invalidateQueries({
        queryKey: cinemaAdminKeys.counts(demoMode),
      });
    },
    onError: (error, request) =>
      removeRowWhenAlreadyGone(queryClient, demoMode, error, request.id),
  });
}
