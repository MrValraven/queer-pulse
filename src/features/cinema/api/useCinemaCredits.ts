import {
  useMutation,
  useQuery,
  useQueryClient,
  type UseMutationResult,
  type UseQueryResult,
} from "@tanstack/react-query";
import type { CinemaIdentityTag, CinemaMyCredit } from "./cinema.types";
import {
  INLINE_ERROR_READ_META,
  cinemaKeysFor,
  retryUnlessNotFound,
} from "./cinemaQueryKeys";
import { useCinemaSource } from "./useCinemaSource";

// The owner dialogs show the failure's named cause inside the dialog, so the
// global toast stays off. Identity tags are sensitive: they travel only in the
// request body and the cached row, never in a key, a URL or a log call, and no
// mutation key is set because the global handler logs it.
const SILENT = { silentError: true } as const;

/**
 * The credits on personas the member owns or co-owns (GET /cinema/credits/mine).
 * Open to every signed-in member, with or without a Cinema grant. A source
 * that is not server kept (`capabilities.isServerKept`) holds what the
 * mutations wrote to the cache, so the list never goes stale.
 */
export function useMyCinemaCredits(options?: {
  enabled?: boolean;
}): UseQueryResult<CinemaMyCredit[]> {
  const source = useCinemaSource();
  const keys = cinemaKeysFor(source.scope);
  return useQuery({
    queryKey: keys.creditsMine(),
    queryFn: ({ signal }) => source.readMyCredits(signal),
    enabled: options?.enabled ?? true,
    staleTime: source.capabilities.isServerKept ? undefined : Infinity,
    retry: retryUnlessNotFound,
    meta: INLINE_ERROR_READ_META,
  });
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
  const source = useCinemaSource();
  const keys = cinemaKeysFor(source.scope);
  const queryClient = useQueryClient();
  return useMutation<
    CinemaMyCredit,
    Error,
    { creditId: string; identityTags: CinemaIdentityTag[] }
  >({
    meta: SILENT,
    mutationFn: ({ creditId, identityTags }) => {
      const uniqueIdentityTags = [...new Set(identityTags)];
      return source.setCreditIdentityTags(creditId, uniqueIdentityTags);
    },
    onSuccess: (updated) => {
      queryClient.setQueryData<CinemaMyCredit[]>(
        keys.creditsMine(),
        (current) =>
          current?.map((row) => (row.id === updated.id ? updated : row)),
      );
      void queryClient.invalidateQueries({ queryKey: keys.titlePrefix });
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
  const source = useCinemaSource();
  const keys = cinemaKeysFor(source.scope);
  const queryClient = useQueryClient();
  return useMutation<void, Error, { creditId: string }>({
    meta: SILENT,
    mutationFn: ({ creditId }) => source.removeCredit(creditId),
    onSuccess: (_result, { creditId }) => {
      queryClient.setQueryData<CinemaMyCredit[]>(
        keys.creditsMine(),
        (current) => current?.filter((row) => row.id !== creditId),
      );
      void queryClient.invalidateQueries({ queryKey: keys.titlePrefix });
      void queryClient.invalidateQueries({ queryKey: keys.home() });
      void queryClient.invalidateQueries({ queryKey: ["cinema", "filmmaker"] });
      void queryClient.invalidateQueries({ queryKey: ["cinema", "titles"] });
    },
  });
}
