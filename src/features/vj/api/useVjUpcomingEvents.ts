import { useQuery, type UseQueryResult } from "@tanstack/react-query";
import type { VjEventOptionDTO } from "../../../shared/contracts/vj";
import { useVjSource } from "./useVjSource";
import { vjKeysFor } from "./vjKeys";

/** Upcoming events change slowly, so live keeps them a minute. */
const VJ_UPCOMING_EVENTS_STALE_MS = 60_000;

/** The events a pack may link, soonest first (contract 6.2 "Upcoming events",
 *  key 9.3). Feeds the pack event picker. */
export function useVjUpcomingEvents(options?: {
  isEnabled?: boolean;
}): UseQueryResult<VjEventOptionDTO[], Error> {
  const source = useVjSource();
  const keys = vjKeysFor(source.scope);
  const isServerKept = source.capabilities.isServerKept;
  return useQuery<VjEventOptionDTO[], Error>({
    queryKey: keys.upcomingEvents(),
    enabled: options?.isEnabled ?? true,
    staleTime: isServerKept
      ? VJ_UPCOMING_EVENTS_STALE_MS
      : Number.POSITIVE_INFINITY,
    refetchOnWindowFocus: isServerKept,
    meta: { silentError: true },
    queryFn: async ({ signal }) =>
      (await source.readUpcomingEvents(signal)).items,
  });
}
