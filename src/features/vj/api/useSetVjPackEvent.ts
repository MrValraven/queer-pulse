import {
  type UseMutationResult,
  useMutation,
  useQueryClient,
} from "@tanstack/react-query";
import type { VjPackClipsDTO, VjPackDTO } from "../../../shared/contracts/vj";
import { vjReasonOf } from "../vjErrors";
import { VJ_WRITE_KEY, vjKeysFor } from "./vjKeys";
import { useVjCacheWriter } from "./useVjPackMutations";
import { useVjSource } from "./useVjSource";

/** Links a pack to an upcoming event, or unlinks it with `eventId: null`. The
 *  answer is the pack, which replaces the cached one; its event card reads
 *  again. */
export function useSetVjPackEvent(): UseMutationResult<
  VjPackDTO,
  Error,
  { packId: string; eventId: string | null }
> {
  const source = useVjSource();
  const keys = vjKeysFor(source.scope);
  const queryClient = useQueryClient();
  const cache = useVjCacheWriter();
  return useMutation<
    VjPackDTO,
    Error,
    { packId: string; eventId: string | null }
  >({
    mutationKey: VJ_WRITE_KEY,
    meta: { silentError: true },
    mutationFn: ({ packId, eventId }) =>
      source.setPackEvent(packId, { eventId }),
    onSuccess: (updatedPack) => {
      queryClient.setQueryData<VjPackDTO[]>(keys.packs(), (packs) =>
        packs?.map((pack) => (pack.id === updatedPack.id ? updatedPack : pack)),
      );
      // The pack's clip list carries the pack too, for its header.
      queryClient.setQueryData<VjPackClipsDTO>(
        keys.packClips(updatedPack.id),
        (answer) => answer && { ...answer, pack: updatedPack },
      );
      void queryClient.invalidateQueries({
        queryKey: keys.packEvent(updatedPack.id),
      });
    },
    onError: (cause) => {
      cache.invalidateOnMissing(cause);
      const reason = vjReasonOf(cause);
      // The event is gone or no longer linkable, so the picker's list is stale.
      if (
        reason === "VJ_EVENT_NOT_FOUND" ||
        reason === "VJ_EVENT_NOT_LINKABLE"
      ) {
        void queryClient.invalidateQueries({
          queryKey: keys.upcomingEvents(),
        });
      }
    },
  });
}
