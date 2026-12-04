import { useQuery, type UseQueryResult } from "@tanstack/react-query";
import type { VjPackClipsDTO } from "../../../shared/contracts/vj";
import { useVjSource } from "./useVjSource";
import { vjKeysFor } from "./vjKeys";
import { VJ_LIVE_STALE_MS } from "./useVjPacks";

/** One pack with its clips in pack order. Idle while `packId` is null (the
 *  All clips view reads `useVjClips` instead). */
export function useVjPackClips(
  packId: string | null,
): UseQueryResult<VjPackClipsDTO, Error> {
  const source = useVjSource();
  const keys = vjKeysFor(source.scope);
  const isServerKept = source.capabilities.isServerKept;
  return useQuery<VjPackClipsDTO, Error>({
    queryKey: keys.packClips(packId ?? ""),
    enabled: packId !== null,
    staleTime: isServerKept ? VJ_LIVE_STALE_MS : Number.POSITIVE_INFINITY,
    // The app turns focus refetch off; live reads again when the admin comes
    // back to the tab, so another admin's edit shows. Demo follows other tabs
    // through `useVjDemoLibrarySync`.
    refetchOnWindowFocus: isServerKept,
    meta: { silentError: true },
    queryFn: async ({ signal }) => {
      if (packId === null) throw new Error("No pack selected");
      return source.readPackClips(packId, signal);
    },
  });
}
