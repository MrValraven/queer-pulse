import { useCommunities } from "./useCommunities";
import type { Community } from "../../homepage/data/types";
import type { CommunityKind, CommunityType } from "./communities.api";

/**
 * The "Related Communities" list shown in the detail sidebar: real communities
 * of the SAME type as the one being viewed. In demo mode `useCommunities`
 * returns the static registry (which already carries `type`); in live mode it
 * fetches `GET /communities?type=…`. Either way we then drop the current
 * community and any private ones and keep the first few.
 *
 * A book club's related list is other book clubs of any type: it fetches
 * `kind=book_club` with no type filter and keeps rows of the same kind. A
 * missing `kind` reads as a community, so existing callers are unchanged.
 *
 * When no same-type peer exists the list is empty, and the sidebar hides the
 * card entirely rather than inventing communities that don't exist.
 */
export function useRelatedCommunities(
  currentSlug: string | undefined,
  type: CommunityType | undefined,
  kind: CommunityKind = "community",
  limit = 3,
): Community[] {
  const isBookClubSource = kind === "book_club";
  const { items } = useCommunities(
    isBookClubSource ? { kind: "book_club" } : type ? { type } : {},
    { enabled: isBookClubSource || Boolean(type) },
  );
  if (!isBookClubSource && !type) return [];
  return items
    .filter(
      (community) =>
        (isBookClubSource
          ? community.kind === "book_club"
          : community.type === type) &&
        community.slug !== currentSlug &&
        !community.privateBadge,
    )
    .slice(0, limit);
}
