import type { ModReport } from "../community.model";
import { communityKeysFor } from "./communityQueryKeys";
import { useCommunityRead } from "./useCommunityRead";
import { useCommunitySource } from "./useCommunitySource";

/**
 * Open reports on this community's own posts/replies, for the mod-tools
 * "Reported posts" queue, read through the communities port
 * (`source/moderation.ts`). Demo returns the flagship's mock reports
 * synchronously (unchanged); live calls GET /communities/:slug/reports
 * (owner/mod-only) and adapts each row to a `ModReport`. Mirrors
 * `useJoinRequests`.
 */
export interface CommunityReportsResult {
  items: ModReport[];
  isLoading: boolean;
  isError: boolean;
  refetch: () => void;
}

/**
 * The failure signal is part of the result for the same reason it is on
 * `useJoinRequests`: a 403 or a network error used to render as "Nothing
 * reported", which reads to a moderator as an empty queue rather than as a
 * queue that never loaded.
 */
export function useCommunityReports(
  slug: string | undefined,
): CommunityReportsResult {
  const source = useCommunitySource();
  const read = useCommunityRead<ModReport[]>({
    queryKey: communityKeysFor(source.scope).reports(slug),
    snapshot: source.communityReportsSnapshot(slug),
    // `enabled` holds the slug back, so the read only runs with one.
    read: () => source.readCommunityReports(slug!),
    enabled: Boolean(slug),
  });
  return {
    items: read.data ?? [],
    isLoading: read.isLoading,
    isError: read.isError,
    refetch: read.refetch,
  };
}
