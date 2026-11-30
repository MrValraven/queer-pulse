import { useMemo } from "react";
import { useDemoMode } from "../../app/providers/DemoModeProvider";
import {
  useMyCommunities,
  useMyCommunitiesResolving,
} from "./api/useMyCommunities";
import { getLiving } from "./livingCommunities.data";
import type { Membership } from "./membership.types";
import { isBookClubMembership } from "./membershipKind";

/**
 * Whether one membership is a space (a subcommunity). Live mode reads the
 * `parentSlug` that `GET /me/communities` sends; demo mode also asks the mock
 * registry, whose spaces carry a `parent` ref and whose membership store sets
 * no `parentSlug`.
 */
export function isSpaceMembership(
  slug: string,
  membership: Membership,
  isDemoMode: boolean,
): boolean {
  if (membership.parentSlug) return true;
  return isDemoMode && Boolean(getLiving(slug)?.parent);
}

/**
 * The viewer's top-level communities, keyed by slug, with their spaces and
 * their book clubs left out. `/communities` counts these: its Joined list (`filter=mine`) lists
 * top-level communities only, so the band's "Your N communities", its quick
 * links and the Membership control's presence all read the same set the
 * Joined grid shows. `allMemberships` keeps the spaces for the readers that
 * want every roster the viewer sits on (the moderator check), and
 * `bookClubMemberships` holds the book clubs, which have their own home at
 * `/book-clubs`.
 */
export function useTopLevelMemberships(): {
  memberships: Record<string, Membership>;
  bookClubMemberships: Record<string, Membership>;
  allMemberships: Record<string, Membership>;
  isResolving: boolean;
} {
  const { demoMode: isDemoMode } = useDemoMode();
  const allMemberships = useMyCommunities();
  const isResolving = useMyCommunitiesResolving();
  const memberships = useMemo(
    () =>
      Object.fromEntries(
        Object.entries(allMemberships).filter(
          ([slug, membership]) =>
            !isSpaceMembership(slug, membership, isDemoMode) &&
            !isBookClubMembership(slug, membership, isDemoMode),
        ),
      ),
    [allMemberships, isDemoMode],
  );
  const bookClubMemberships = useMemo(
    () =>
      Object.fromEntries(
        Object.entries(allMemberships).filter(([slug, membership]) =>
          isBookClubMembership(slug, membership, isDemoMode),
        ),
      ),
    [allMemberships, isDemoMode],
  );
  return { memberships, bookClubMemberships, allMemberships, isResolving };
}
