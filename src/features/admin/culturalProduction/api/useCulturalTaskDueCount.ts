import { useQuery, type UseQueryResult } from "@tanstack/react-query";
import { useCulturalWorkspace } from "./useCulturalWorkspace";

/**
 * How many of the caller's open tasks are due today or earlier (the Lisbon
 * day): the nav badge's number. Off while `isEnabled` is false (no Cultural
 * Production access), so it sends no request then.
 */
export function useCulturalTaskDueCount(options: {
  isEnabled: boolean;
}): UseQueryResult<number, Error> {
  const { source, keys, storeStaleTimeMs } = useCulturalWorkspace();
  return useQuery<number, Error>({
    queryKey: keys.dueCount(),
    enabled: options.isEnabled,
    staleTime: storeStaleTimeMs,
    meta: { silentError: true },
    queryFn: ({ signal }) => source.readTaskDueCount(signal),
  });
}
