import {
  useInfiniteQuery,
  useMutation,
  useQueryClient,
  type InfiniteData,
  type QueryClient,
} from "@tanstack/react-query";
import type {
  AdminCinemaAccessRequest,
  AdminCinemaAccessRequestPage,
  CinemaAccessGrant,
} from "../../../cinema/api/cinema.types";
import { isCinemaErrorCode } from "../../../cinema/cinemaErrors.data";
import { cinemaAccessRequestPagesWithout } from "../../api/cinemaAdminAccess.api";
import type { CinemaAdminKeys } from "../../api/cinemaAdmin.keys";
import { useCinemaAdminWorkspace } from "../source/useCinemaAdminWorkspace";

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
  const { source, keys, storeStaleTimeMs } = useCinemaAdminWorkspace();
  return useInfiniteQuery<
    AdminCinemaAccessRequestPage,
    Error,
    AccessRequestPages,
    ReturnType<CinemaAdminKeys["accessRequests"]>,
    string | null
  >({
    queryKey: keys.accessRequests(),
    initialPageParam: null,
    getNextPageParam: (page) => page.nextCursor,
    enabled: options.isEnabled ?? true,
    staleTime: storeStaleTimeMs,
    queryFn: ({ pageParam }) => source.readAccessRequests(pageParam),
  });
}

function removeRequestRow(
  queryClient: QueryClient,
  keys: CinemaAdminKeys,
  requestId: string,
): void {
  queryClient.setQueryData<AccessRequestPages>(keys.accessRequests(), (data) =>
    cinemaAccessRequestPagesWithout(data, (row) => row.id === requestId),
  );
}

/** A request another console already granted or dismissed answers 404. The
 *  row is gone either way, so it leaves the list and the caller still reads
 *  the refusal. */
function removeRowWhenAlreadyGone(
  queryClient: QueryClient,
  keys: CinemaAdminKeys,
  error: unknown,
  requestId: string,
): void {
  if (isCinemaErrorCode(error, "cinema_access_request_not_found"))
    removeRequestRow(queryClient, keys, requestId);
}

/** POST /admin/cinema/access-requests/:id/grant. The row leaves every loaded
 *  page, the Waiting count reads again, and the member's drawer line takes
 *  the grant. */
export function useGrantCinemaAccessRequest() {
  const { source, keys } = useCinemaAdminWorkspace();
  const queryClient = useQueryClient();
  return useMutation<CinemaAccessGrant, unknown, AdminCinemaAccessRequest>({
    meta: SILENT_META,
    mutationFn: (request) => source.grantAccessRequest(request.id),
    onSuccess: (grant, request) => {
      removeRequestRow(queryClient, keys, request.id);
      void queryClient.invalidateQueries({
        queryKey: keys.counts(),
      });
      // A server-kept drawer reads the grant again. The demo drawer reads
      // the in-memory store through a cache that never goes stale, so it
      // takes the grant as written.
      if (source.capabilities.isServerKept)
        void queryClient.invalidateQueries({
          queryKey: keys.memberAccess(request.member.id),
        });
      else
        queryClient.setQueryData(keys.memberAccess(request.member.id), grant);
    },
    onError: (error, request) => {
      removeRowWhenAlreadyGone(queryClient, keys, error, request.id);
    },
  });
}

/** DELETE /admin/cinema/access-requests/:id. Quiet: the member hears nothing. */
export function useDismissCinemaAccessRequest() {
  const { source, keys } = useCinemaAdminWorkspace();
  const queryClient = useQueryClient();
  return useMutation<void, unknown, AdminCinemaAccessRequest>({
    meta: SILENT_META,
    mutationFn: (request) => source.dismissAccessRequest(request.id),
    onSuccess: (_result, request) => {
      removeRequestRow(queryClient, keys, request.id);
      void queryClient.invalidateQueries({
        queryKey: keys.counts(),
      });
    },
    onError: (error, request) => {
      removeRowWhenAlreadyGone(queryClient, keys, error, request.id);
    },
  });
}
