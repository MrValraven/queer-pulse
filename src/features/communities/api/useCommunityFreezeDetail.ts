import { communityKeysFor } from "./communityQueryKeys";
import { NO_FREEZE_DETAIL, type CommunityFreezeDetail } from "./source/detail";
import { useCommunityRead } from "./useCommunityRead";
import { useCommunitySource } from "./useCommunitySource";

export type {
  CommunityFreezeDetail,
  CommunityFrozenReason,
} from "./source/detail";

/**
 * Why a community is paused, and since when: the fields the frozen banner
 * needs to stop narrating every pause as a report review.
 *
 * Read with its own narrow request rather than off `useCommunity`, which maps
 * the detail DTO straight into view-models and drops these three columns
 * before any component can see them. Only ever mounted by
 * `CommunityFrozenBanner`, which itself only renders while the community is
 * actually frozen, so this is one extra GET on a rare page state, never on the
 * common path.
 *
 * Every field is optional: a backend that has not yet widened
 * `CommunityDetailDTO` simply answers without them, and the banner falls back
 * to its neutral "paused" wording instead of inventing a reason.
 *
 * Read through the communities port (`source/detail.ts`): demo answers the
 * neutral empty facts in render and never fetches.
 */
export function useCommunityFreezeDetail(
  slug: string | undefined,
): CommunityFreezeDetail {
  const source = useCommunitySource();
  const read = useCommunityRead<CommunityFreezeDetail>({
    queryKey: communityKeysFor(source.scope).freezeDetail(slug),
    snapshot: source.communityFreezeDetailSnapshot(slug),
    // `enabled` holds the slug back, so the read only runs with one.
    read: () => source.readCommunityFreezeDetail(slug!),
    enabled: Boolean(slug),
  });
  return read.data ?? NO_FREEZE_DETAIL;
}
