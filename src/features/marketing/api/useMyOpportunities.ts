import { useQuery } from "@tanstack/react-query";
import { opportunityKeysFor } from "./opportunityKeys";
import { useOpportunitySource } from "./useOpportunitySource";

/**
 * Opportunities the viewer can review applicants for (their own, plus any
 * attributed to a community they own or moderate), with pending/accepted
 * applicant counts: backs the manage-applicants dashboard's opportunity list.
 * Read through the volunteering source port: the demo source returns the
 * single designated demo-poster opportunity (see `volunteerDemoPoster.ts`);
 * the live source calls GET /volunteering/mine.
 *
 * `enabled` exists so surfaces that only need "does the viewer post at all?"
 * (the /volunteer hero's manage CTA) can skip the request for signed-out
 * visitors: GET /volunteering/mine is behind `ActiveMemberGuard` and would
 * 401 for them.
 */
export function useMyOpportunities(options: { enabled?: boolean } = {}) {
  const source = useOpportunitySource();
  const keys = opportunityKeysFor(source.scope);
  return useQuery({
    queryKey: keys.myOpportunities(),
    enabled: options.enabled ?? true,
    queryFn: () => source.readMyOpportunities(),
  });
}
