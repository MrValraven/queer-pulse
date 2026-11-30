import {
  useQuery,
  useQueryClient,
  type InfiniteData,
} from "@tanstack/react-query";
import { useDemoMode } from "../../../../app/providers/DemoModeProvider";
import type {
  AdminCinemaAccessRequestPage,
  CinemaAccessGrant,
} from "../../../cinema/api/cinema.types";
import {
  cinemaAccessRequestPagesWithout,
  getAdminMemberCinemaAccess,
  grantAdminMemberCinemaAccess,
  revokeAdminMemberCinemaAccess,
} from "../../api/cinemaAdminAccess.api";
import { cinemaAdminKeys } from "../../api/cinemaAdmin.keys";
import { useDemoAwareMutation } from "../../api/demoAwareMutation";

const loadDemo = () => import("../demo/cinemaAdminDemoQueues");

/** The member drawer shows its own line, so the global toast stays quiet. */
const SILENT_META = { silentError: true } as const;

export interface AdminMemberCinemaAccessVariables {
  memberId: string;
}

/** The member's Cinema grant, or null. No grant is an empty 200 that the
 *  client reads as undefined, so undefined and null both mean "no grant". */
export function useAdminMemberCinemaAccess(memberId: string) {
  const { demoMode } = useDemoMode();
  return useQuery<CinemaAccessGrant | null>({
    queryKey: cinemaAdminKeys.memberAccess(demoMode, memberId),
    staleTime: demoMode ? Number.POSITIVE_INFINITY : 30_000,
    queryFn: async () =>
      demoMode
        ? (await loadDemo()).demoGetAdminMemberCinemaAccess(memberId)
        : ((await getAdminMemberCinemaAccess(memberId)) ?? null),
  });
}

/** POST /admin/members/:id/cinema-access: idempotent. */
export function useGrantAdminMemberCinemaAccess() {
  const { demoMode } = useDemoMode();
  const queryClient = useQueryClient();
  return useDemoAwareMutation<
    CinemaAccessGrant,
    unknown,
    AdminMemberCinemaAccessVariables
  >({
    demoMode,
    demoLatencyMs: 0,
    meta: SILENT_META,
    demoResult: async ({ memberId }) =>
      (await loadDemo()).demoGrantAdminMemberCinemaAccess(memberId),
    live: ({ memberId }) => grantAdminMemberCinemaAccess(memberId),
    onSuccess: (grant, { memberId }) => {
      queryClient.setQueryData(
        cinemaAdminKeys.memberAccess(demoMode, memberId),
        grant,
      );
      void queryClient.invalidateQueries({
        queryKey: cinemaAdminKeys.counts(demoMode),
      });
      // A grant files away the member's Waiting request (the server deletes
      // it in the same transaction). Live reads the list again; the demo
      // drops the member's rows from the cache, since a re-read would answer
      // the store without the session's page loads.
      if (demoMode)
        queryClient.setQueriesData<InfiniteData<AdminCinemaAccessRequestPage>>(
          { queryKey: cinemaAdminKeys.accessRequests(true) },
          (data) =>
            cinemaAccessRequestPagesWithout(
              data,
              (request) => request.member.id === memberId,
            ),
        );
      else
        void queryClient.invalidateQueries({
          queryKey: cinemaAdminKeys.accessRequests(false),
        });
    },
  });
}

/** DELETE /admin/members/:id/cinema-access: idempotent. */
export function useRevokeAdminMemberCinemaAccess() {
  const { demoMode } = useDemoMode();
  const queryClient = useQueryClient();
  return useDemoAwareMutation<void, unknown, AdminMemberCinemaAccessVariables>({
    demoMode,
    demoLatencyMs: 0,
    meta: SILENT_META,
    demoResult: async ({ memberId }) =>
      (await loadDemo()).demoRevokeAdminMemberCinemaAccess(memberId),
    live: ({ memberId }) => revokeAdminMemberCinemaAccess(memberId),
    onSuccess: (_result, { memberId }) =>
      queryClient.setQueryData(
        cinemaAdminKeys.memberAccess(demoMode, memberId),
        null,
      ),
  });
}
