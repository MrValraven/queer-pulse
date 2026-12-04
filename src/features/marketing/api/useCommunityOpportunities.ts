import { useQuery } from "@tanstack/react-query";
import { opportunityKeysFor } from "./opportunityKeys";
import type { CommunityOpportunitiesPage } from "./opportunitySource";
import { useOpportunitySource } from "./useOpportunitySource";
import type { VolunteerOpportunity } from "../volunteerOpportunities";

export interface CommunityOpportunitiesResult {
  /** The newest open opportunities attributed to the community. */
  opportunities: VolunteerOpportunity[];
  /** Every open opportunity the community has, which can exceed
   *  `opportunities.length` when the server caps the page. */
  total: number;
  isLoading: boolean;
  /** Branch on this before an empty list: an outage shown as "no open
   *  opportunities" tells people nobody needs a hand. */
  isError: boolean;
  /** True while any request is in flight, a retry after an error included,
   *  so a retry button can show that it is working. */
  isFetching: boolean;
  refetch: () => void;
}

/**
 * One community's open volunteer opportunities, for its Volunteering tab,
 * read through the volunteering source port.
 *
 * The live source calls GET /communities/:slug/volunteering, which answers
 * only the open, unfilled, unmoderated ones, newest first, with the full
 * `total`. The demo source reads the shared registry the board and the detail
 * page read, so all three agree, and keeps the ones attributed to this
 * community that still have a spot.
 */
export function useCommunityOpportunities(
  slug: string,
  options: { enabled: boolean },
): CommunityOpportunitiesResult {
  const source = useOpportunitySource();
  const keys = opportunityKeysFor(source.scope);
  const query = useQuery<CommunityOpportunitiesPage>({
    queryKey: keys.community(slug),
    enabled: options.enabled && Boolean(slug),
    queryFn: () => source.readCommunityOpportunities(slug),
  });

  return {
    opportunities: query.data?.opportunities ?? [],
    total: query.data?.total ?? 0,
    isLoading: query.isLoading,
    isError: query.isError,
    isFetching: query.isFetching,
    refetch: () => void query.refetch(),
  };
}
