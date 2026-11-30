import type { CommunityKind } from "../communities/api/communities.api";
import { useMyCommunities } from "../communities/api/useMyCommunities";
import { readCommunityKind } from "../communities/communityKind";
import type { AccessTier, Membership } from "../communities/membership.types";
import type { GatheringGuestCommunity } from "./api/eventCommunities.api";
import type { EventCommunityDTO } from "./api/events.api";
import type { GatheringDetail } from "./data";

/**
 * Whether this viewer may see a hosting community named.
 *
 * A public, request or invite community is listed in Discover, so naming it
 * on a gathering gives nothing away. A `private` one withholds its very
 * existence (a coming-out or survivors' group), so its name is shown only
 * to its own roster and to the gathering's organisers. The server already
 * omits it for everyone else; this is the second line, in case an older
 * server sends it anyway. The lead and every guest pass through it on their
 * own.
 */
export function isCommunityNamedForViewer(
  community: { slug: string; accessTier: AccessTier },
  isOrganizer: boolean,
  memberships: Readonly<Record<string, unknown>>,
): boolean {
  if (community.accessTier !== "private") return true;
  return isOrganizer || Boolean(memberships[community.slug]);
}

/**
 * The kind an event's hosting community links and labels under. The wire kind
 * wins when the server sends it. Without one, the viewer's own membership in
 * that community tells the kind. A community the viewer has not joined and
 * the server did not label reads as a community, and the detail page's
 * redirect corrects the link on arrival.
 */
export function resolveEventCommunityKind(
  community: { slug: string; kind?: CommunityKind },
  memberships: Record<string, Membership>,
): CommunityKind {
  if (community.kind) return readCommunityKind(community.kind);
  return readCommunityKind(memberships[community.slug]?.kind);
}

/** The lead community, when this viewer may see it named; otherwise `null`. */
export function useVisibleGatheringCommunity(
  gathering: GatheringDetail,
): EventCommunityDTO | null {
  const memberships = useMyCommunities();
  const { community } = gathering;
  if (!community) return null;
  return isCommunityNamedForViewer(
    community,
    Boolean(gathering.viewerIsOrganizer),
    memberships,
  )
    ? community
    : null;
}

/** The accepted guest communities this viewer may see named. */
export function useVisibleGuestCommunities(
  gathering: GatheringDetail,
): GatheringGuestCommunity[] {
  const memberships = useMyCommunities();
  return (gathering.guestCommunities ?? []).filter((guest) =>
    isCommunityNamedForViewer(
      guest,
      Boolean(gathering.viewerIsOrganizer),
      memberships,
    ),
  );
}
