import { useQuery, type UseQueryResult } from "@tanstack/react-query";
import type { VjSetlistDTO } from "../../../shared/contracts/vj";
import { useVjSource } from "./useVjSource";
import { vjKeysFor } from "./vjKeys";
import { VJ_LIVE_STALE_MS } from "./useVjPacks";

/** Every set list of the library with its items, in position order (contract
 *  6.2 "Set lists", keys 9.3). The key holds the demo flag only, so set list
 *  names never reach a query key. */
export function useVjSetlists(options?: {
  isEnabled?: boolean;
}): UseQueryResult<VjSetlistDTO[], Error> {
  const source = useVjSource();
  const keys = vjKeysFor(source.scope);
  const isServerKept = source.capabilities.isServerKept;
  return useQuery<VjSetlistDTO[], Error>({
    queryKey: keys.setlists(),
    enabled: options?.isEnabled ?? true,
    staleTime: isServerKept ? VJ_LIVE_STALE_MS : Number.POSITIVE_INFINITY,
    // Live reads again when the admin comes back to the tab (v1 call 15); demo
    // follows other tabs through `useVjDemoLibrarySync`.
    refetchOnWindowFocus: isServerKept,
    meta: { silentError: true },
    queryFn: async ({ signal }) => (await source.readSetlists(signal)).items,
  });
}
