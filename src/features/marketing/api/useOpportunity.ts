import { useQuery } from "@tanstack/react-query";
import { useAuth } from "../../../app/providers/authContext";
import {
  OPPORTUNITY_ANONYMOUS_VIEWER,
  opportunityKeysFor,
} from "./opportunityKeys";
import { useOpportunitySource } from "./useOpportunitySource";
import type { OpportunityResult } from "./volunteering.adapters";

export type { OpportunityResult };

/**
 * Single opportunity detail, read through the volunteering source port. Both
 * adapters build the same view model through `toOpportunityResult`: the demo
 * one resolves the `:slug` against the mock registry, the live one calls
 * GET /volunteering/:slug and surfaces the viewer-specific flags.
 */
export function useOpportunity(slug: string | undefined) {
  const source = useOpportunitySource();
  const keys = opportunityKeysFor(source.scope);
  const { user, checking } = useAuth();
  const viewer = user?.id ?? OPPORTUNITY_ANONYMOUS_VIEWER;
  return useQuery<OpportunityResult>({
    queryKey: keys.detail(slug, viewer),
    // Parked while the live session is still resolving: the request carries
    // the session cookie, so a fetch now would file the member's flags under
    // the anonymous key and then fetch again once `user` lands. Callers read
    // `isPending`, so the page holds its skeleton through this window.
    enabled: Boolean(slug) && !checking,
    queryFn: () => source.readOpportunity(slug!),
  });
}
