import { useTranslation } from "../../../shared/i18n/useTranslation";
import type { Community } from "../../homepage/data/types";
import { cardDtoToCommunity } from "./communities.adapters";
import type { CommunityCardDTO } from "./communities.api";
import { communityKeysFor } from "./communityQueryKeys";
import { useCommunityRead } from "./useCommunityRead";
import { useCommunitySource } from "./useCommunitySource";

export interface UseSimilarCommunitiesResult {
  communities: Community[];
  isLoading: boolean;
}

/**
 * Up to 4 communities ranked by shared curated-tag overlap with the one
 * being viewed (`GET /communities/:slug/related`) — the "Similar
 * communities" section on the detail page. Distinct from the sidebar's own
 * `useRelatedCommunities` (a same-`type` client-side filter that already
 * works in demo mode): this ranking is server-computed from the real curated
 * tag vocabulary, which the demo fixture has no equivalent for, so — like
 * `useCommunityPulse`'s threads/opportunities — it always resolves empty in
 * demo mode and the section simply doesn't render there.
 *
 * A plain read through the communities port (`source/directory.ts`) that
 * leaves the page's own loading state alone: the caller renders its own
 * section only once this settles, so the community detail page's primary
 * content never waits on it.
 */
export function useSimilarCommunities(
  slug: string | undefined,
): UseSimilarCommunitiesResult {
  const source = useCommunitySource();
  const { t } = useTranslation();
  const read = useCommunityRead<CommunityCardDTO[]>({
    queryKey: communityKeysFor(source.scope).related(slug),
    snapshot: source.similarSnapshot(slug),
    // `enabled` holds the slug back, so the read only runs with one.
    read: () => source.readSimilar(slug!),
    enabled: Boolean(slug),
  });

  if (!read.data) {
    return { communities: [], isLoading: read.isLoading };
  }
  // Mapped outside the read, so a language switch re-renders the labels
  // straight off the cached DTOs with no refetch.
  return {
    communities: read.data.map((card) => cardDtoToCommunity(card, t)),
    isLoading: false,
  };
}
