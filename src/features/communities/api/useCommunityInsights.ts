import type { CommunityInsightsTrendDTO } from "./communityInsightsTrend.api";
import { communityKeysFor } from "./communityQueryKeys";
import { useCommunityRead } from "./useCommunityRead";
import { useCommunitySource } from "./useCommunitySource";

export interface CommunityInsightsResult {
  data: CommunityInsightsTrendDTO | null;
  isLoading: boolean;
  isError: boolean;
  refetch: () => void;
}

/**
 * A community's owner/mod-only aggregate stats (`GET
 * /communities/:slug/insights`) — member growth + post-volume counts and the
 * two 12-week trend series behind them. This platform's carved-out
 * "leadership looking at their own community's shape" exception to the
 * no-user-behavior-analytics house rule: every field here is a volume, and
 * none of them can be traced back to an individual member.
 *
 * Meant to be called only from a mount point already gated to owner/co-owner/
 * mod (e.g. `ModToolsTab`) rather than gated inside the hook itself — mirrors
 * `useJoinRequests`/`useCommunityReports`'s "gate by where it's mounted".
 *
 * Read through the communities port (`source/detail.ts`): demo derives the
 * stats from the flagship fixtures in render and never fetches.
 */
export function useCommunityInsights(
  slug: string | undefined,
): CommunityInsightsResult {
  const source = useCommunitySource();
  const read = useCommunityRead<CommunityInsightsTrendDTO>({
    queryKey: communityKeysFor(source.scope).insights(slug),
    snapshot: source.communityInsightsSnapshot(slug),
    // `enabled` holds the slug back, so the read only runs with one.
    read: () => source.readCommunityInsights(slug!),
    enabled: Boolean(slug),
  });
  return {
    data: read.data ?? null,
    isLoading: read.isLoading,
    isError: read.isError,
    refetch: read.refetch,
  };
}
