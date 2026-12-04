import { useQuery, type UseQueryResult } from "@tanstack/react-query";
import type { VjPackEventDTO } from "../../../shared/contracts/vj";
import { useVjSource } from "./useVjSource";
import { vjKeysFor } from "./vjKeys";
import { VJ_LIVE_STALE_MS } from "./useVjPacks";

/** The one event card query (contract 6.2 "Pack event card", key 9.3
 *  `vjKeys.packEvent`). A screen reads the card as `.data?.card ?? null`; the
 *  library reads `unavailableReason` for its warning line. Waits while
 *  `packId` is null. */
export function useVjPackEvent(
  packId: string | null,
  options?: { isEnabled?: boolean },
): UseQueryResult<VjPackEventDTO, Error> {
  const source = useVjSource();
  const keys = vjKeysFor(source.scope);
  const isServerKept = source.capabilities.isServerKept;
  return useQuery<VjPackEventDTO, Error>({
    // The disabled branch never runs, so its placeholder id never asks anyone.
    queryKey: keys.packEvent(packId ?? ""),
    enabled: packId !== null && options?.isEnabled !== false,
    staleTime: isServerKept ? VJ_LIVE_STALE_MS : Number.POSITIVE_INFINITY,
    refetchOnWindowFocus: isServerKept,
    meta: { silentError: true },
    queryFn: async ({ signal }) => {
      if (packId === null) throw new Error("VJ_PACK_NOT_FOUND");
      return source.readPackEvent(packId, signal);
    },
  });
}
