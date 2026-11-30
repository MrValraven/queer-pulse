import {
  useMutation,
  useQuery,
  useQueryClient,
  type QueryClient,
  type UseMutationResult,
  type UseQueryResult,
} from "@tanstack/react-query";
import { useDemoMode } from "../../../app/providers/DemoModeProvider";
import type { CinemaIdentityTag, CinemaMyCredit } from "./cinema.types";
import {
  getMyCinemaCredits,
  removeMyCinemaCredit,
  setCinemaCreditIdentityTags,
} from "./cinema.api";
import { DEMO_CINEMA_MY_CREDITS } from "./cinemaDemo.data";
import {
  INLINE_ERROR_READ_META,
  cinemaQueryKeys,
  demoNotFound,
  retryUnlessNotFound,
} from "./cinemaQueryKeys";

// The owner dialogs show the failure's named cause inside the dialog, so the
// global toast stays off. Identity tags are sensitive: they travel only in the
// request body and the cached row, never in a key, a URL or a log call, and no
// mutation key is set because the global handler logs it.
const SILENT = { silentError: true } as const;

/**
 * The credits on personas the member owns or co-owns (GET /cinema/credits/mine).
 * Open to every signed-in member, with or without a Cinema grant. Demo keeps
 * what the mutations wrote to the cache, so it never goes stale.
 */
export function useMyCinemaCredits(options?: {
  enabled?: boolean;
}): UseQueryResult<CinemaMyCredit[]> {
  const { demoMode } = useDemoMode();
  return useQuery({
    queryKey: cinemaQueryKeys.creditsMine(demoMode),
    queryFn: ({ signal }) =>
      demoMode
        ? Promise.resolve(DEMO_CINEMA_MY_CREDITS)
        : getMyCinemaCredits(signal),
    enabled: options?.enabled ?? true,
    staleTime: demoMode ? Infinity : undefined,
    retry: retryUnlessNotFound,
    meta: INLINE_ERROR_READ_META,
  });
}

/** The credit a demo write acts on: the cached row, else the fixture's. */
function demoCreditById(
  queryClient: QueryClient,
  creditId: string,
): CinemaMyCredit {
  const cachedRows = queryClient.getQueryData<CinemaMyCredit[]>(
    cinemaQueryKeys.creditsMine(true),
  );
  const row = (cachedRows ?? DEMO_CINEMA_MY_CREDITS).find(
    (candidate) => candidate.id === creditId,
  );
  if (!row) throw demoNotFound("cinema_credit_not_found");
  return row;
}

/**
 * Sets or clears the identity tags on one credit (PUT
 * /cinema/credits/:id/identity-tags). Sends each tag once; `[]` clears. The
 * answered row replaces the cached one, and every title read is invalidated
 * because the film page shows the viewer's own tags.
 */
export function useSetCreditIdentityTags(): UseMutationResult<
  CinemaMyCredit,
  Error,
  { creditId: string; identityTags: CinemaIdentityTag[] }
> {
  const { demoMode } = useDemoMode();
  const queryClient = useQueryClient();
  return useMutation<
    CinemaMyCredit,
    Error,
    { creditId: string; identityTags: CinemaIdentityTag[] }
  >({
    meta: SILENT,
    mutationFn: ({ creditId, identityTags }) => {
      const uniqueIdentityTags = [...new Set(identityTags)];
      return demoMode
        ? Promise.resolve({
            ...demoCreditById(queryClient, creditId),
            identityTags: uniqueIdentityTags,
          })
        : setCinemaCreditIdentityTags(creditId, {
            identityTags: uniqueIdentityTags,
          });
    },
    onSuccess: (updated) => {
      queryClient.setQueryData<CinemaMyCredit[]>(
        cinemaQueryKeys.creditsMine(demoMode),
        (current) =>
          current?.map((row) => (row.id === updated.id ? updated : row)),
      );
      void queryClient.invalidateQueries({
        queryKey: cinemaQueryKeys.titlePrefix,
      });
    },
  });
}

/**
 * Takes the member's persona off one film's credits (DELETE /cinema/credits/:id).
 * The row leaves the cached list at once; the film page, the hub, browse and
 * the filmmaker page all read credits, so each is invalidated.
 */
export function useRemoveMyCredit(): UseMutationResult<
  void,
  Error,
  { creditId: string }
> {
  const { demoMode } = useDemoMode();
  const queryClient = useQueryClient();
  return useMutation<void, Error, { creditId: string }>({
    meta: SILENT,
    mutationFn: async ({ creditId }) => {
      if (demoMode) {
        demoCreditById(queryClient, creditId);
        return;
      }
      await removeMyCinemaCredit(creditId);
    },
    onSuccess: (_result, { creditId }) => {
      queryClient.setQueryData<CinemaMyCredit[]>(
        cinemaQueryKeys.creditsMine(demoMode),
        (current) => current?.filter((row) => row.id !== creditId),
      );
      void queryClient.invalidateQueries({
        queryKey: cinemaQueryKeys.titlePrefix,
      });
      void queryClient.invalidateQueries({
        queryKey: cinemaQueryKeys.home(demoMode),
      });
      void queryClient.invalidateQueries({ queryKey: ["cinema", "filmmaker"] });
      void queryClient.invalidateQueries({ queryKey: ["cinema", "titles"] });
    },
  });
}
