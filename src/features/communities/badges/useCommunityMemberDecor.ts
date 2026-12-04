import { useMemo, useSyncExternalStore } from "react";
import type { CommunityMemberDecor } from "../api/source/badges";
import { useCommunitySource } from "../api/useCommunitySource";
import type { CommunityFlairDTO } from "./api/communityBadges.api";

export type { CommunityMemberDecor } from "../api/source/badges";

interface DecorMember {
  slug?: string;
  flair?: CommunityFlairDTO | null;
  hasRecentGift?: boolean;
}

const NO_DECOR: CommunityMemberDecor = { flair: null, hasRecentGift: false };

/**
 * What a member's name line shows in a community: the worn badge and whether a
 * gift mark is showing. Every name-line surface reads it through this one hook.
 *
 * The communities port answers it in render (`memberDecorOf`): live from the
 * fields the roster, post and reply DTOs carry, demo from the badge store
 * joined by member slug. The hook subscribes through the port
 * (`subscribeMemberDecor`), so a demo store write (wearing, switching a badge
 * off, sending a gift) re-renders the name line; live never notifies. A
 * member without a slug has no decor in either mode.
 */
export function useCommunityMemberDecor(
  communitySlug: string | undefined,
  member: DecorMember,
): CommunityMemberDecor {
  const source = useCommunitySource();
  const decorVersion = useSyncExternalStore(
    source.subscribeMemberDecor,
    source.memberDecorVersion,
  );
  const memberSlug = member.slug;
  const carriedFlair = member.flair ?? null;
  const carriedHasRecentGift = member.hasRecentGift === true;

  return useMemo(() => {
    if (!communitySlug || !memberSlug) return NO_DECOR;
    return source.memberDecorOf(communitySlug, {
      slug: memberSlug,
      flair: carriedFlair,
      hasRecentGift: carriedHasRecentGift,
    });
    // The decor version is not read inside, but a store write must rerun the
    // demo join.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    source,
    communitySlug,
    memberSlug,
    carriedFlair,
    carriedHasRecentGift,
    decorVersion,
  ]);
}
