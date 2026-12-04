import { useQuery, type UseQueryResult } from "@tanstack/react-query";
import type { AdminCinemaCounts } from "../../../cinema/api/cinema.types";
import { useCinemaAdminWorkspace } from "../source/useCinemaAdminWorkspace";

/** The tab badges: submissions received and members waiting for access. The
 *  count of waiting members is 0 for an editorial-only caller. */
export function useCinemaAdminCounts(): UseQueryResult<AdminCinemaCounts> {
  const { source, keys, storeStaleTimeMs } = useCinemaAdminWorkspace();
  return useQuery({
    queryKey: keys.counts(),
    staleTime: storeStaleTimeMs,
    queryFn: () => source.readTitleCounts(),
  });
}
