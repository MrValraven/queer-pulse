import {
  useMutation,
  useQuery,
  useQueryClient,
  type InfiniteData,
} from "@tanstack/react-query";
import type {
  AdminCinemaAccessRequestPage,
  CinemaAccessGrant,
} from "../../../cinema/api/cinema.types";
import { cinemaAccessRequestPagesWithout } from "../../api/cinemaAdminAccess.api";
import { useCinemaAdminPartsWorkspace } from "../source/useCinemaAdminPartsWorkspace";

/** The member drawer shows its own line, so the global toast stays quiet. */
const SILENT_META = { silentError: true } as const;

export interface AdminMemberCinemaAccessVariables {
  memberId: string;
}

/** The member's Cinema grant, or null when they hold none. */
export function useAdminMemberCinemaAccess(memberId: string) {
  // The narrow seam: the member drawer loads the access adapter on first
  // read, so its chunk carries no Cinema console adapter.
  const { source, keys, storeStaleTimeMs } = useCinemaAdminPartsWorkspace();
  return useQuery<CinemaAccessGrant | null>({
    queryKey: keys.memberAccess(memberId),
    staleTime: storeStaleTimeMs,
    queryFn: () => source.readMemberAccess(memberId),
  });
}

/** POST /admin/members/:id/cinema-access: idempotent. */
export function useGrantAdminMemberCinemaAccess() {
  const { source, keys } = useCinemaAdminPartsWorkspace();
  const queryClient = useQueryClient();
  return useMutation<
    CinemaAccessGrant,
    unknown,
    AdminMemberCinemaAccessVariables
  >({
    meta: SILENT_META,
    mutationFn: ({ memberId }) => source.grantMemberAccess(memberId),
    onSuccess: (grant, { memberId }) => {
      queryClient.setQueryData(keys.memberAccess(memberId), grant);
      void queryClient.invalidateQueries({
        queryKey: keys.counts(),
      });
      // A grant files away the member's Waiting request (the server deletes
      // it in the same transaction). A server-kept source reads the list
      // again. The demo drops the member's rows from the cache, since a
      // re-read would answer the store without the session's page loads.
      if (source.capabilities.isServerKept)
        void queryClient.invalidateQueries({
          queryKey: keys.accessRequests(),
        });
      else
        queryClient.setQueriesData<InfiniteData<AdminCinemaAccessRequestPage>>(
          { queryKey: keys.accessRequests() },
          (data) =>
            cinemaAccessRequestPagesWithout(
              data,
              (request) => request.member.id === memberId,
            ),
        );
    },
  });
}

/** DELETE /admin/members/:id/cinema-access: idempotent. */
export function useRevokeAdminMemberCinemaAccess() {
  const { source, keys } = useCinemaAdminPartsWorkspace();
  const queryClient = useQueryClient();
  return useMutation<void, unknown, AdminMemberCinemaAccessVariables>({
    meta: SILENT_META,
    mutationFn: ({ memberId }) => source.revokeMemberAccess(memberId),
    onSuccess: (_result, { memberId }) => {
      queryClient.setQueryData(keys.memberAccess(memberId), null);
    },
  });
}
