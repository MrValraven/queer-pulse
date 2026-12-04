import { useTranslation } from "../../../shared/i18n/useTranslation";
import type { Membership } from "../membership.types";
import { communityKeysFor } from "./communityQueryKeys";
import { useCommunityRead } from "./useCommunityRead";
import { useCommunitySource } from "./useCommunitySource";

/** Stable empty map so live-mode consumers don't see a new object every render. */
const EMPTY: Record<string, Membership> = {};

/**
 * Shared read behind both `useMyCommunities` and `useMyCommunitiesResolving`:
 * the same `my-communities` key (language, then the mode slot) and the same
 * gate, so the two hooks always agree on cache identity and neither can drift
 * from the other's fetch behaviour.
 *
 * The demo snapshot answers the session membership store's own map in render,
 * so demo never fetches. Live calls `GET /me/communities` and formats each
 * joined label for the language, which is why the language sits in the key:
 * switching language must re-derive them.
 */
function useMyCommunitiesRead(enabled: boolean) {
  const source = useCommunitySource();
  const { language } = useTranslation();

  return useCommunityRead<Record<string, Membership>>({
    queryKey: communityKeysFor(source.scope).myCommunities(language),
    snapshot: source.myCommunitiesSnapshot(),
    read: () => source.readMyCommunities(language),
    // Callers may gate the live fetch via `options.enabled` (e.g. a profile
    // viewing another member doesn't consume this map).
    enabled,
  });
}

/**
 * The viewer's complete membership map, keyed by community slug.
 *
 * Surfaces that aggregate across *all* your communities (the communities home,
 * the feed's cross-community pulse) need the whole map in one piece. In
 * live mode that comes from `GET /me/communities`, which returns a bare array
 * for exactly this reason: reconstructing it by filtering paginated
 * `GET /communities?filter=mine` pages is incomplete by construction, since only
 * the pages already fetched would ever be counted.
 *
 * Demo mode reads the session membership store (`CommunityMembershipProvider`),
 * which seeds the mock flagships and records demo joins: unchanged behaviour,
 * and no network.
 */
export function useMyCommunities(
  options: { enabled?: boolean } = {},
): Record<string, Membership> {
  const { enabled = true } = options;
  const membershipsRead = useMyCommunitiesRead(enabled);
  return membershipsRead.data ?? EMPTY;
}

/**
 * Whether the membership map is still being fetched: `false` in demo mode
 * (the membership store reads synchronously) and, in live mode, `true` while
 * `GET /me/communities` is in flight. `/communities` reads it to hold its
 * Joined grid on skeletons and to fold the "Your communities" band open only
 * once the map has landed.
 */
export function useMyCommunitiesResolving(
  options: { enabled?: boolean } = {},
): boolean {
  const { enabled = true } = options;
  const membershipsRead = useMyCommunitiesRead(enabled);
  // The demo snapshot answers in render, so its read never loads.
  return enabled && membershipsRead.isLoading;
}
