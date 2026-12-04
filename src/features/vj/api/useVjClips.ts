import { useQuery, type UseQueryResult } from "@tanstack/react-query";
import type { VjClipDTO } from "../../../shared/contracts/vj";
import { useVjSource } from "./useVjSource";
import { vjKeysFor } from "./vjKeys";
import { VJ_LIVE_STALE_MS } from "./useVjPacks";

/** Every clip of the library, newest first (the All clips view and the pack
 *  membership checks). */
export function useVjClips(options?: {
  isEnabled?: boolean;
}): UseQueryResult<VjClipDTO[], Error> {
  const source = useVjSource();
  const keys = vjKeysFor(source.scope);
  const isServerKept = source.capabilities.isServerKept;
  return useQuery<VjClipDTO[], Error>({
    queryKey: keys.clips(),
    enabled: options?.isEnabled ?? true,
    staleTime: isServerKept ? VJ_LIVE_STALE_MS : Number.POSITIVE_INFINITY,
    // The app turns focus refetch off; live reads again when the admin comes
    // back to the tab, so another admin's edit shows. Demo follows other tabs
    // through `useVjDemoLibrarySync`.
    refetchOnWindowFocus: isServerKept,
    meta: { silentError: true },
    queryFn: async ({ signal }) => (await source.readClips(signal)).items,
  });
}
