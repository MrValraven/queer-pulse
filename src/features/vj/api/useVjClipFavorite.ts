import {
  type UseMutationResult,
  useMutation,
  useQueryClient,
} from "@tanstack/react-query";
import { isDemoScope } from "../../../shared/api/sourceScope";
import type { VjClipDTO } from "../../../shared/contracts/vj";
import { VJ_WRITE_KEY, vjKeysFor } from "./vjKeys";
import { patchVjClipCaches } from "./useVjClipMutations";
import { useVjCacheWriter } from "./useVjPackMutations";
import { useVjSource } from "./useVjSource";

/**
 * Stars or unstars a clip. The star flips in every cache at once; a refusal
 * flips back only that clip's star, and only while it still shows the refused
 * value, so a rename or a newer star made meanwhile stays. It rejects with the
 * server's error, so the caller's toast can name the reason.
 */
export function useVjClipFavorite(): UseMutationResult<
  VjClipDTO,
  Error,
  { clipId: string; isFavorite: boolean }
> {
  const source = useVjSource();
  const keys = vjKeysFor(source.scope);
  const isDemoMode = isDemoScope(source.scope);
  const queryClient = useQueryClient();
  const cache = useVjCacheWriter();
  return useMutation<VjClipDTO, Error, { clipId: string; isFavorite: boolean }>(
    {
      mutationKey: VJ_WRITE_KEY,
      meta: { silentError: true },
      mutationFn: ({ clipId, isFavorite }) =>
        source.updateClip(clipId, { isFavorite }),
      onMutate: async ({ clipId, isFavorite }) => {
        // A read on its way would land over the flipped star.
        await Promise.all([
          queryClient.cancelQueries({ queryKey: keys.clips() }),
          queryClient.cancelQueries({ queryKey: keys.packClipsRoot }),
        ]);
        patchVjClipCaches(queryClient, isDemoMode, clipId, (clip) => ({
          ...clip,
          isFavorite,
        }));
      },
      onSuccess: (updated) => {
        patchVjClipCaches(queryClient, isDemoMode, updated.id, () => updated);
      },
      onError: (cause, { clipId, isFavorite }) => {
        patchVjClipCaches(queryClient, isDemoMode, clipId, (clip) =>
          clip.isFavorite === isFavorite
            ? { ...clip, isFavorite: !isFavorite }
            : clip,
        );
        cache.invalidateOnMissing(cause);
      },
    },
  );
}
