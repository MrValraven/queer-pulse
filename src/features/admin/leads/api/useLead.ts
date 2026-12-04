import { useQuery, type UseQueryResult } from "@tanstack/react-query";
import { leadReasonOf, type LeadDTO } from "./leads.types";
import { useLeadWorkspace } from "./useLeadWorkspace";

/**
 * One lead with its whole history. A refusal that names a reason (the lead
 * is gone) answers at once; any other failure retries twice. Demo reads the
 * demo store, which only demo writes change, so it never goes stale there.
 */
export function useLead(leadId: string): UseQueryResult<LeadDTO, Error> {
  const { source, keys, storeStaleTimeMs } = useLeadWorkspace();
  return useQuery<LeadDTO, Error>({
    queryKey: keys.detail(leadId),
    staleTime: storeStaleTimeMs,
    retry: (failureCount, error) =>
      leadReasonOf(error) === null && failureCount < 2,
    meta: { silentError: true, isPrivateQueryKey: true },
    queryFn: ({ signal }) => source.readLead(leadId, signal),
  });
}
