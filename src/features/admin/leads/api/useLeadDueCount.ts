import { useQuery, type UseQueryResult } from "@tanstack/react-query";
import { useLeadWorkspace } from "./useLeadWorkspace";

/**
 * How many open leads have a follow-up due today or earlier and are the
 * caller's or nobody's: the nav badge's number. Off while `isEnabled` is
 * false (no leads access), so it sends no request then.
 */
export function useLeadDueCount(options: {
  isEnabled: boolean;
}): UseQueryResult<number, Error> {
  const { source, keys, storeStaleTimeMs } = useLeadWorkspace();
  return useQuery<number, Error>({
    queryKey: keys.dueCount(),
    enabled: options.isEnabled,
    staleTime: storeStaleTimeMs,
    meta: { silentError: true },
    queryFn: ({ signal }) => source.readDueCount(signal),
  });
}
