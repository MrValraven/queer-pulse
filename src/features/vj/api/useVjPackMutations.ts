import {
  useIsMutating,
  useMutation,
  useQueryClient,
  type UseMutationResult,
} from "@tanstack/react-query";
import { useMemo } from "react";
import type {
  VjPackClipsDTO,
  VjPackDTO,
  VjPackDeletedDTO,
} from "../../../shared/contracts/vj";
import { vjReasonOf } from "../vjErrors";
import { useVjSource } from "./useVjSource";
import { VJ_WRITE_KEY, vjKeysFor } from "./vjKeys";

/** Where a write's answer lands in the cache, and what it leaves for a read to
 *  settle. Shared by the pack and the clip writes. */
export interface VjCacheWriter {
  setPacks: (packs: VjPackDTO[]) => void;
  /** Puts a just-created pack last in the cached list, so the selection can
   *  land on it before the read settles. */
  appendPack: (pack: VjPackDTO) => void;
  setPackClips: (answer: VjPackClipsDTO) => void;
  invalidatePacks: () => void;
  invalidateClips: () => void;
  /** Every pack's clip list, except the one the answer just set. */
  invalidatePackClipsExcept: (packId: string | null) => void;
  invalidateRoot: () => void;
  /** A refusal that says the pack or the clip is gone reads the whole library
   *  again, so the stale row leaves the screen. */
  invalidateOnMissing: (cause: unknown) => void;
}

export function useVjCacheWriter(): VjCacheWriter {
  const queryClient = useQueryClient();
  const { scope } = useVjSource();
  return useMemo<VjCacheWriter>(() => {
    const keys = vjKeysFor(scope);
    return {
      setPacks: (packs) => {
        queryClient.setQueryData(keys.packs(), packs);
      },
      appendPack: (pack) => {
        queryClient.setQueryData<VjPackDTO[]>(keys.packs(), (packs) =>
          packs && !packs.some((cached) => cached.id === pack.id)
            ? [...packs, pack]
            : packs,
        );
      },
      setPackClips: (answer) => {
        queryClient.setQueryData(keys.packClips(answer.pack.id), answer);
      },
      invalidatePacks: () => {
        void queryClient.invalidateQueries({ queryKey: keys.packs() });
      },
      invalidateClips: () => {
        void queryClient.invalidateQueries({ queryKey: keys.clips() });
      },
      invalidatePackClipsExcept: (packId) => {
        void queryClient.invalidateQueries({
          queryKey: keys.packClipsRoot,
          predicate: (query) => packId === null || query.queryKey[3] !== packId,
        });
      },
      invalidateRoot: () => {
        void queryClient.invalidateQueries({ queryKey: keys.root });
      },
      invalidateOnMissing: (cause) => {
        const reason = vjReasonOf(cause);
        if (reason === "VJ_PACK_NOT_FOUND" || reason === "VJ_CLIP_NOT_FOUND") {
          void queryClient.invalidateQueries({ queryKey: keys.root });
        }
      },
    };
  }, [queryClient, scope]);
}

/** True while any library write is in flight. */
export function useVjIsWriting(): boolean {
  return useIsMutating({ mutationKey: VJ_WRITE_KEY }) > 0;
}

export function useCreateVjPack(): UseMutationResult<
  VjPackDTO,
  Error,
  { name: string }
> {
  const source = useVjSource();
  const cache = useVjCacheWriter();
  return useMutation<VjPackDTO, Error, { name: string }>({
    mutationKey: VJ_WRITE_KEY,
    meta: { silentError: true },
    mutationFn: ({ name }) => source.createPack({ name }),
    onSuccess: (createdPack) => {
      cache.appendPack(createdPack);
      cache.invalidatePacks();
    },
    onError: (cause) => {
      cache.invalidateOnMissing(cause);
    },
  });
}

export function useRenameVjPack(): UseMutationResult<
  VjPackDTO,
  Error,
  { packId: string; name: string }
> {
  const source = useVjSource();
  const cache = useVjCacheWriter();
  return useMutation<VjPackDTO, Error, { packId: string; name: string }>({
    mutationKey: VJ_WRITE_KEY,
    meta: { silentError: true },
    mutationFn: ({ packId, name }) => source.renamePack(packId, { name }),
    onSuccess: () => {
      cache.invalidatePacks();
      cache.invalidatePackClipsExcept(null);
    },
    onError: (cause) => {
      cache.invalidateOnMissing(cause);
    },
  });
}

export function useReorderVjPacks(): UseMutationResult<
  VjPackDTO[],
  Error,
  { packIds: string[] }
> {
  const source = useVjSource();
  const cache = useVjCacheWriter();
  return useMutation<VjPackDTO[], Error, { packIds: string[] }>({
    mutationKey: VJ_WRITE_KEY,
    meta: { silentError: true },
    mutationFn: async ({ packIds }) =>
      (await source.reorderPacks({ packIds })).items,
    onSuccess: (packs) => {
      cache.setPacks(packs);
      cache.invalidatePackClipsExcept(null);
      cache.invalidateClips();
    },
    onError: (cause) => {
      cache.invalidateOnMissing(cause);
    },
  });
}

export function useDeleteVjPack(): UseMutationResult<
  VjPackDeletedDTO,
  Error,
  { packId: string }
> {
  const source = useVjSource();
  const cache = useVjCacheWriter();
  return useMutation<VjPackDeletedDTO, Error, { packId: string }>({
    mutationKey: VJ_WRITE_KEY,
    meta: { silentError: true },
    mutationFn: ({ packId }) => source.deletePack(packId),
    onSuccess: () => {
      cache.invalidateRoot();
    },
    onError: (cause) => {
      cache.invalidateOnMissing(cause);
    },
  });
}

/** What a membership write leaves behind: the answer is the pack's clip list,
 *  so the pack's own cache is set and everything that counts or lists
 *  membership reads again. */
function settleMembership(cache: VjCacheWriter, answer: VjPackClipsDTO): void {
  cache.setPackClips(answer);
  cache.invalidatePacks();
  cache.invalidatePackClipsExcept(answer.pack.id);
  cache.invalidateClips();
}

export function useAddVjPackClip(): UseMutationResult<
  VjPackClipsDTO,
  Error,
  { packId: string; clipId: string }
> {
  const source = useVjSource();
  const cache = useVjCacheWriter();
  return useMutation<VjPackClipsDTO, Error, { packId: string; clipId: string }>(
    {
      mutationKey: VJ_WRITE_KEY,
      meta: { silentError: true },
      mutationFn: ({ packId, clipId }) =>
        source.addPackClip(packId, { clipId }),
      onSuccess: (answer) => {
        settleMembership(cache, answer);
      },
      onError: (cause) => {
        cache.invalidateOnMissing(cause);
      },
    },
  );
}

export function useRemoveVjPackClip(): UseMutationResult<
  VjPackClipsDTO,
  Error,
  { packId: string; clipId: string }
> {
  const source = useVjSource();
  const cache = useVjCacheWriter();
  return useMutation<VjPackClipsDTO, Error, { packId: string; clipId: string }>(
    {
      mutationKey: VJ_WRITE_KEY,
      meta: { silentError: true },
      mutationFn: ({ packId, clipId }) => source.removePackClip(packId, clipId),
      onSuccess: (answer) => {
        settleMembership(cache, answer);
      },
      onError: (cause) => {
        cache.invalidateOnMissing(cause);
      },
    },
  );
}

export function useReorderVjPackClips(): UseMutationResult<
  VjPackClipsDTO,
  Error,
  { packId: string; clipIds: string[] }
> {
  const source = useVjSource();
  const cache = useVjCacheWriter();
  return useMutation<
    VjPackClipsDTO,
    Error,
    { packId: string; clipIds: string[] }
  >({
    mutationKey: VJ_WRITE_KEY,
    meta: { silentError: true },
    mutationFn: ({ packId, clipIds }) =>
      source.reorderPackClips(packId, { clipIds }),
    onSuccess: (answer) => {
      // The pack's own list is the answer. The pack row's cover is the first
      // clip's thumbnail, so the pack list reads again; membership did not
      // change, so the clip list stays as it is.
      cache.setPackClips(answer);
      cache.invalidatePacks();
    },
    onError: (cause) => {
      cache.invalidateOnMissing(cause);
    },
  });
}
