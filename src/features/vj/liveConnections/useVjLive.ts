import { useQuery, type UseQueryResult } from "@tanstack/react-query";
import type { VjLiveDTO } from "../../../shared/contracts/vj";
import { useVjSource } from "../api/useVjSource";
import { vjKeysFor } from "../api/vjKeys";

/** How often the library reads the live connections while the tab is in view. */
export const VJ_LIVE_POLL_MS = 5_000;

/**
 * The screens and remotes connected right now, read every five seconds while
 * the tab is in view (react-query pauses the interval in a hidden tab). Demo
 * asks the demo server over the demo channel, and reads nothing connected
 * while no demo screen or remote is open.
 */
export function useVjLive(): UseQueryResult<VjLiveDTO, Error> {
  const source = useVjSource();
  const keys = vjKeysFor(source.scope);
  return useQuery<VjLiveDTO, Error>({
    queryKey: keys.live(),
    refetchInterval: VJ_LIVE_POLL_MS,
    refetchIntervalInBackground: false,
    refetchOnWindowFocus: true,
    refetchOnMount: "always",
    meta: { silentError: true },
    queryFn: ({ signal }) => source.readLive(signal),
  });
}
