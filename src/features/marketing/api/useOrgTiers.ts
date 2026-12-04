import { useQuery } from "@tanstack/react-query";
import { isDemoScope } from "../../../shared/api/sourceScope";
import type { OrgTier } from "../orgTiers.data";
import { usePartnershipSource } from "./usePartnershipSource";

export interface OrgTiersResult {
  tiers: OrgTier[];
  isLoading: boolean;
  /** True when the tiers read failed (DES-22). The section renders the shared
   *  error panel rather than vanishing, which would read as "we offer no
   *  partnership tiers". */
  isError: boolean;
  /** Re-run the failed read, for the error state's retry. */
  refetch: () => void;
}

/** Partnership tiers for the For Organisations page, through the
 *  partnership source: the demo adapter answers ORG_TIERS_DEMO, the live one
 *  GET /org-tiers, adapted. */
export function useOrgTiers(): OrgTiersResult {
  const source = usePartnershipSource();
  const query = useQuery<OrgTier[]>({
    queryKey: ["org-tiers", isDemoScope(source.scope)],
    queryFn: () => source.readOrgTiers(),
  });
  return {
    tiers: query.data ?? [],
    isLoading: query.isLoading,
    isError: query.isError,
    refetch: () => void query.refetch(),
  };
}
