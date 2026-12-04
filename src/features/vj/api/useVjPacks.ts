import { useQuery, type UseQueryResult } from "@tanstack/react-query";
import type { VjPackDTO } from "../../../shared/contracts/vj";
import { useVjSource } from "./useVjSource";
import { vjKeysFor } from "./vjKeys";

export const VJ_LIVE_STALE_MS = 30_000;

/** The packs in position order. Demo reads the shared demo library, which only
 *  a write changes, so it never goes stale there. */
export function useVjPacks(): UseQueryResult<VjPackDTO[], Error> {
  const source = useVjSource();
  const keys = vjKeysFor(source.scope);
  const isServerKept = source.capabilities.isServerKept;
  return useQuery<VjPackDTO[], Error>({
    queryKey: keys.packs(),
    staleTime: isServerKept ? VJ_LIVE_STALE_MS : Number.POSITIVE_INFINITY,
    // The app turns focus refetch off; live reads again when the admin comes
    // back to the tab, so another admin's edit shows. Demo follows other tabs
    // through `useVjDemoLibrarySync`.
    refetchOnWindowFocus: isServerKept,
    // Opening the page always reads the library again, so a pack another admin
    // renamed or deleted since the last visit shows right away.
    refetchOnMount: "always",
    meta: { silentError: true },
    queryFn: async ({ signal }) => (await source.readPacks(signal)).items,
  });
}
