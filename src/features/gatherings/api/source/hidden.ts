import { foldForSearch } from "../../../../shared/lib/foldForSearch";
import type { CommunityKind } from "../../../communities/api/communities.api";
import type { CalendarEvent } from "../../data";
import {
  demoHiddenRowFor,
  isDemoSlugHidden,
  isDroppedOptimistically,
  type HiddenCommunityTarget,
} from "../../hiddenEventCommunities";
import {
  DEMO_EVENT_COMMUNITIES,
  demoCommunityId,
} from "../../hiddenEventCommunities.data";
import type { EventSourceEnv } from "../eventSource";
import {
  getHiddenEventCommunities,
  hideEventCommunity,
  unhideEventCommunity,
  type HiddenEventCommunityDTO,
} from "../hiddenEventCommunities.api";

/** Rows the Browse refine group offers at once. A name search lands in the
 *  first few. */
export const HIDEABLE_COMMUNITY_RESULT_LIMIT = 6;

/** A community the member could hide from their events lists. */
export interface HideableCommunity {
  slug: string;
  name: string;
  /** Book clubs can be hidden too, so the row can label them. */
  kind: CommunityKind;
  avatarImageUrl: string | null;
}

/**
 * The communities a member hid from their events lists: the list itself, the
 * hide and the unhide, and the rules a hide applies to the lists already on
 * screen before the server answers.
 */
export interface EventHiddenPort {
  /** The member's hidden communities, newest first. */
  readonly readHiddenCommunities: () => Promise<HiddenEventCommunityDTO[]>;
  /** Saves a hide and answers the saved row. */
  readonly hideCommunity: (
    target: HiddenCommunityTarget,
  ) => Promise<HiddenEventCommunityDTO>;
  readonly unhideCommunity: (communityId: string) => Promise<void>;
  /** The community id a hide of this slug uses when no cached card names it,
   *  or undefined when only the server can tell. */
  readonly fallbackCommunityId: (communitySlug: string) => string | undefined;
  /** Which cached upcoming row a hide of `communityId` takes off the board
   *  before the server answers, given the hidden list before the hide. */
  readonly dropRuleForHide: (
    communityId: string,
    hiddenRowsBefore: readonly HiddenEventCommunityDTO[],
  ) => (event: CalendarEvent) => boolean;
  /** Whether the event with this slug is hidden by these communities, when
   *  the adapter can tell on its own. Undefined when only the server knows
   *  (a co-host the member still sees may keep it listed). */
  readonly isEventHiddenLocally: (
    slug: string,
    hiddenIds: ReadonlySet<string>,
  ) => boolean | undefined;
  /** Communities matching a typed name, answered on the spot from the
   *  adapter's own corpus. Undefined when the search goes to the community
   *  directory. `isMemberOf` keeps a private community the viewer is outside
   *  out of the answer. */
  readonly searchHideableCommunitiesLocally: (
    searchTerm: string,
    isMemberOf: (communitySlug: string) => boolean,
  ) => HideableCommunity[] | undefined;
}

/**
 * Live: `/me/hidden-event-communities`. `ApiError` passes through untouched,
 * so the actions still name the reason a hide or unhide failed. A hide drops
 * the rows the community leads alone; a co-hosted row waits for the refetch,
 * since only the server knows whether a guest the member still sees keeps it.
 */
export function httpEventHidden(_env: EventSourceEnv): EventHiddenPort {
  return {
    readHiddenCommunities: getHiddenEventCommunities,
    hideCommunity: (target) => hideEventCommunity(target.slug),
    unhideCommunity: (communityId) =>
      unhideEventCommunity(communityId).then(() => undefined),
    fallbackCommunityId: () => undefined,
    dropRuleForHide: (communityId) => (event) =>
      isDroppedOptimistically(event, communityId),
    isEventHiddenLocally: () => undefined,
    searchHideableCommunitiesLocally: () => undefined,
  };
}

/**
 * Demo: the hidden list starts empty and lives in the query cache for the
 * session (see `isHiddenListServerKept`). A hide saves the row the demo corpus
 * names, and the full hiding rule runs against the demo guest registry, which
 * is known here.
 */
export function demoEventHidden(_env: EventSourceEnv): EventHiddenPort {
  return {
    readHiddenCommunities: () => Promise.resolve([]),
    hideCommunity: (target) => Promise.resolve(demoHiddenRowFor(target)),
    unhideCommunity: () => Promise.resolve(),
    fallbackCommunityId: demoCommunityId,
    dropRuleForHide: (communityId, hiddenRowsBefore) => {
      const hiddenIdsAfterHide = new Set([
        ...hiddenRowsBefore.map((row) => row.communityId),
        communityId,
      ]);
      return (event) =>
        isDroppedOptimistically(event, communityId, hiddenIdsAfterHide);
    },
    isEventHiddenLocally: isDemoSlugHidden,
    searchHideableCommunitiesLocally: (searchTerm, isMemberOf) => {
      const typedNeedle = foldForSearch(searchTerm.trim());
      if (typedNeedle === "") return [];
      return DEMO_EVENT_COMMUNITIES.filter((community) => {
        const isHiddenPrivate =
          community.accessTier === "private" && !isMemberOf(community.slug);
        return (
          !isHiddenPrivate &&
          foldForSearch(community.name).includes(typedNeedle)
        );
      })
        .slice(0, HIDEABLE_COMMUNITY_RESULT_LIMIT)
        .map(({ slug, name, avatarImageUrl }) => ({
          slug,
          name,
          kind: "community" as const,
          avatarImageUrl,
        }));
    },
  };
}
