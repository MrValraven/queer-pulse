import { useQuery } from "@tanstack/react-query";
import type { MyVolunteerContributionDTO } from "./volunteering.api";
import { opportunityKeysFor } from "./opportunityKeys";
import { useOpportunitySource } from "./useOpportunitySource";

/**
 * The viewer's OWN confirmed volunteer sessions and hours
 * (GET /volunteering/me/contribution). Sessions here are ones a poster
 * confirmed, never self-declared, which is what makes the number worth
 * showing back.
 *
 * `enabled` exists because the endpoint sits behind `ActiveMemberGuard` and
 * would 401 for a signed-out visitor, exactly as `useMyOpportunities` handles
 * the same problem.
 *
 * Read through the volunteering source port; the demo source serves a static
 * stand-in and never touches the network.
 */
export function useMyContribution(options: { enabled?: boolean } = {}) {
  const source = useOpportunitySource();
  const keys = opportunityKeysFor(source.scope);
  return useQuery<MyVolunteerContributionDTO>({
    queryKey: keys.contribution(),
    enabled: options.enabled ?? true,
    queryFn: () => source.readMyContribution(),
  });
}
