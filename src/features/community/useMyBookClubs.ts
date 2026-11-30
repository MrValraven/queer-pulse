import { useMemo } from "react";
import { useDemoMode } from "../../app/providers/DemoModeProvider";
import {
  useMyCommunities,
  useMyCommunitiesResolving,
} from "../communities/api/useMyCommunities";
import { isBookClubMembership } from "../communities/membershipKind";
import { useAllCommunities } from "../communities/useAllCommunities";

export interface MyBookClub {
  slug: string;
  name: string;
}

/**
 * The book clubs the viewer belongs to, for the directory's "Your book clubs"
 * band.
 *
 * Live mode reads `GET /me/communities`, whose rows carry their kind and
 * name. The demo membership store records neither, so demo keeps the
 * memberships whose slug the created-communities store knows as a book club
 * and reads each name from the demo directory.
 */
export function useMyBookClubs(): {
  bookClubs: MyBookClub[];
  isResolving: boolean;
} {
  const { demoMode } = useDemoMode();
  const memberships = useMyCommunities();
  const isResolving = useMyCommunitiesResolving();
  const allCommunities = useAllCommunities();

  const bookClubs = useMemo(() => {
    const demoNames = new Map(
      allCommunities.map((community) => [community.slug, community.name]),
    );
    return Object.entries(memberships)
      .filter(([slug, membership]) =>
        isBookClubMembership(slug, membership, demoMode),
      )
      .map(([slug, membership]) => ({
        slug,
        name: membership.name ?? demoNames.get(slug) ?? slug,
      }));
  }, [memberships, allCommunities, demoMode]);

  return { bookClubs, isResolving };
}
