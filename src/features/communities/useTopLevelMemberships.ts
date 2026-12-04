import { useMemo } from "react";
import type { CommunityDirectoryPort } from "./api/source/directory";
import { useCommunitySource } from "./api/useCommunitySource";
import {
  useMyCommunities,
  useMyCommunitiesResolving,
} from "./api/useMyCommunities";
import type { Membership } from "./membership.types";

/**
 * Whether one membership is a space (a subcommunity). Live reads the
 * `parentSlug` that `GET /me/communities` sends; demo also asks the living
 * fixture through the port's `livingFor`, since its spaces carry a `parent`
 * ref and its membership store sets no `parentSlug`. Live's `livingFor`
 * answers undefined, so only the `parentSlug` counts there.
 */
export function isSpaceMembership(
  slug: string,
  membership: Membership,
  livingFor: CommunityDirectoryPort["livingFor"],
): boolean {
  if (membership.parentSlug) return true;
  return Boolean(livingFor(slug)?.parent);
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
  // Both view methods keep one identity per adapter kind, so the lists below
  // recompute only when the memberships or the mode change.
  const { livingFor, membershipKindOf } = useCommunitySource();
  const allMemberships = useMyCommunities();
  const isResolving = useMyCommunitiesResolving();
  const memberships = useMemo(
    () =>
      Object.fromEntries(
        Object.entries(allMemberships).filter(
          ([slug, membership]) =>
            !isSpaceMembership(slug, membership, livingFor) &&
            membershipKindOf(slug, membership) !== "book_club",
        ),
      ),
    [allMemberships, livingFor, membershipKindOf],
  );
  const bookClubMemberships = useMemo(
    () =>
      Object.fromEntries(
        Object.entries(allMemberships).filter(
          ([slug, membership]) =>
            membershipKindOf(slug, membership) === "book_club",
        ),
      ),
    [allMemberships, membershipKindOf],
  );
  return { memberships, bookClubMemberships, allMemberships, isResolving };
}
