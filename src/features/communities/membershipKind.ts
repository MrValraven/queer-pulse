import type { CommunityKind } from "./api/communities.api";
import type { Membership } from "./membership.types";
import { createdCommunityKind } from "./startCommunity/createdCommunities.store";

/**
 * The kind of the community a membership belongs to. Live mode trusts the
 * `kind` that `GET /me/communities` sends. The demo membership store records
 * no kind, so demo reads the created-communities store, which knows every
 * book club founded this session; the static demo registry holds no book
 * clubs. Anything unknown reads as a community.
 */
export function membershipKind(
  slug: string,
  membership: Membership,
  isDemoMode: boolean,
): CommunityKind {
  if (membership.kind) return membership.kind;
  if (isDemoMode) return createdCommunityKind(slug) ?? "community";
  return "community";
}

/** True when the membership is in a book club (see `membershipKind`). */
export function isBookClubMembership(
  slug: string,
  membership: Membership,
  isDemoMode: boolean,
): boolean {
  return membershipKind(slug, membership, isDemoMode) === "book_club";
}
