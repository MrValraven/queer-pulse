import { useQuery } from "@tanstack/react-query";
import { isDemoScope } from "../../../shared/api/sourceScope";
import type { PartnerResult } from "./partnershipSource";
import { usePartnershipSource } from "./usePartnershipSource";

export type { PartnerResult } from "./partnershipSource";

/**
 * Single partner detail. The demo adapter resolves the `:slug` against the
 * mock `PARTNERS` registry (a miss answers notFound, exactly as the
 * prototype's redirect does today); the live adapter calls GET
 * /partners/:slug and adapts it. A 404 means the partner isn't approved
 * (partners are hidden until triaged), so the adapter maps it to the
 * not-found path and the query stays successful. Other statuses propagate as
 * errors.
 */
export function usePartner(slug: string | undefined) {
  const source = usePartnershipSource();
  return useQuery<PartnerResult>({
    queryKey: ["partner", isDemoScope(source.scope), slug],
    enabled: Boolean(slug),
    queryFn: () =>
      slug
        ? source.readPartner(slug)
        : Promise.resolve({ partner: undefined, notFound: true }),
  });
}
