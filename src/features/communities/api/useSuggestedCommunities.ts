import { useQuery } from "@tanstack/react-query";
import { useConnections } from "../../../app/providers/useConnections";
import { useTranslation } from "../../../shared/i18n/useTranslation";
import type { Community } from "../../homepage/data/types";
import { cardDtoToCommunity } from "./communities.adapters";
import { communityKeysFor } from "./communityQueryKeys";
import { useCommunitySource } from "./useCommunitySource";

export interface UseSuggestedCommunitiesResult {
  communities: Community[];
  isLoading: boolean;
}

/** Stable empty list so a consumer never sees a new array identity per render. */
const EMPTY: Community[] = [];

/**
 * "Suggested for you": up to 6 communities the viewer has NOT joined where
 * people they are connected to already are, most-connected-in first
 * (`GET /communities/suggested`, see `CommunitiesService.suggestedCommunities`).
 *
 * The endpoint always answers with an array, never null, so this is a plain
 * `apiGet` rather than `apiGetNullable`. An empty array is the NORMAL answer
 * for a member with no connections, which is why the calling section renders
 * nothing at all rather than an empty state.
 *
 * Demo mode never touches the network: it computes the same ranking from the
 * fixtures the prototype already ships (`suggestedCommunities.demo.ts`), so
 * the band is demonstrable without a backend and can never leak demo people
 * into a live surface.
 *
 * Mapped outside `queryFn` (same as `useSimilarCommunities`), so a language
 * switch re-labels the cached DTOs with no refetch and `language` stays out of
 * the query key.
 */
export function useSuggestedCommunities(): UseSuggestedCommunitiesResult {
  const source = useCommunitySource();
  const { t } = useTranslation();
  const { connected } = useConnections();

  // Demo ranks the band in render from the connection slugs and the session
  // memberships (`source/directory.ts`); live leaves it undefined and asks
  // the server.
  const snapshot = source.suggestedSnapshot(connected);
  const query = useQuery({
    queryKey: communityKeysFor(source.scope).suggested(),
    enabled: snapshot === undefined,
    queryFn: () => source.readSuggested(),
  });

  if (snapshot !== undefined) {
    return { communities: snapshot, isLoading: false };
  }
  if (!query.data) {
    return { communities: EMPTY, isLoading: query.isLoading };
  }
  return {
    communities: query.data.map((card) => cardDtoToCommunity(card, t)),
    isLoading: false,
  };
}
