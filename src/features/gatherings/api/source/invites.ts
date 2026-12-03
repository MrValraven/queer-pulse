import type { AccessTier } from "../../../communities/membership.types";
import {
  demoAnsweredCollabInvite,
  DEMO_COLLAB_INVITE,
} from "../../collabInvite.data";
import { DEMO_COHOST_INVITE } from "../../coHostInvite.data";
import { demoGuestCommunitiesFor } from "../../eventGuestCommunities.data";
import { applyDemoGuestChanges } from "../eventCommunities.adapters";
import {
  getCollabInvite,
  inviteGuestCommunity,
  leaveCollab,
  listEventGuestCommunities,
  removeGuestCommunity,
  respondCollabInvite,
  type CollabDecision,
  type EventCommunityInviteDetailDTO,
  type EventGuestCommunityView,
  type GuestCommunityChanges,
} from "../eventCommunities.api";
import { eventCommunityKeysFor } from "../eventCommunityKeys";
import { recordDemoInviteAnswer } from "../eventLineup.mock";
import type { EventSourceEnv } from "../eventSource";
import {
  acceptLineupInvite,
  declineLineupInvite,
  getCohostInvite,
  getLineupInvite,
  type CohostInviteDetailDTO,
  type LineupInviteDTO,
} from "../events.api";

/** How one save of guest community changes went. */
export interface GuestCommunityChangesResult {
  /** How many invites and removals the server refused. */
  failedCount: number;
  /** The first refusal's error, so a coded one can name its reason; null
   *  when nothing was refused. */
  firstRejection: unknown;
}

/** An answer to a lineup invite. */
export type LineupInviteOutcome = "accepted" | "declined";

/**
 * The invites around an event: a performer's lineup invite, a community's
 * invite to host with another (a collab), a co-host invite, and the guest
 * communities an organiser invites or removes.
 */
export interface EventInvitesPort {
  readonly readLineupInvite: (entryId: string) => Promise<LineupInviteDTO>;
  /** `gatheringSlug` is the event the invite is on. */
  readonly respondLineupInvite: (
    entryId: string,
    gatheringSlug: string,
    outcome: LineupInviteOutcome,
  ) => Promise<unknown>;

  readonly readCollabInvite: (
    inviteId: string,
  ) => Promise<EventCommunityInviteDetailDTO>;
  /** Answers the invite as it stands after the answer. */
  readonly respondCollabInvite: (
    inviteId: string,
    decision: CollabDecision,
  ) => Promise<EventCommunityInviteDetailDTO>;
  /** The guest community leaves an accepted collab. */
  readonly leaveCollab: (inviteId: string) => Promise<void>;

  readonly readCohostInvite: (
    inviteId: string,
  ) => Promise<CohostInviteDetailDTO>;

  /** Every guest row with its status, for the organisers. */
  readonly readGuestCommunities: (
    slug: string,
  ) => Promise<EventGuestCommunityView[]>;
  /**
   * Sends one save's changes: removals first (each frees a place under the
   * cap of five), then invites. Each call settles on its own, so one refusal
   * never blocks the rest, and the promise resolves with how many failed.
   * `isStaffOf` tells whether the viewer answers for a community, whose
   * invite is then accepted on the spot.
   */
  readonly applyGuestCommunityChanges: (
    slug: string,
    changes: GuestCommunityChanges,
    isStaffOf: (communitySlug: string) => boolean,
  ) => Promise<GuestCommunityChangesResult>;
  /** Whether a community from the directory may be offered as a guest.
   *  `isViewerMember` says whether the viewer belongs to it. */
  readonly isGuestCandidateOffered: (
    accessTier: AccessTier,
    isViewerMember: boolean,
  ) => boolean;
}

/**
 * Live: every read and write calls the API. `ApiError` passes through
 * untouched, so a 403, 404 or 409 still names its reason, and co-hosts and
 * guest communities reach the page exactly as the server sends them.
 */
export function httpEventInvites(_env: EventSourceEnv): EventInvitesPort {
  return {
    readLineupInvite: (entryId) => getLineupInvite(entryId),
    respondLineupInvite: (entryId, _gatheringSlug, outcome) =>
      outcome === "accepted"
        ? acceptLineupInvite(entryId)
        : declineLineupInvite(entryId),

    readCollabInvite: (inviteId) => getCollabInvite(inviteId),
    respondCollabInvite: (inviteId, decision) =>
      respondCollabInvite(inviteId, decision),
    leaveCollab: async (inviteId) => {
      await leaveCollab(inviteId);
    },

    readCohostInvite: (inviteId) => getCohostInvite(inviteId),

    readGuestCommunities: (slug) => listEventGuestCommunities(slug),
    applyGuestCommunityChanges: async (slug, changes) => {
      const removals = await Promise.allSettled(
        changes.removeSlugs.map((communitySlug) =>
          removeGuestCommunity(slug, communitySlug),
        ),
      );
      const invites = await Promise.allSettled(
        changes.invites.map((entry) => inviteGuestCommunity(slug, entry.slug)),
      );
      const rejections = [...removals, ...invites].filter(
        (result): result is PromiseRejectedResult =>
          result.status === "rejected",
      );
      return {
        failedCount: rejections.length,
        firstRejection: rejections[0]?.reason ?? null,
      };
    },
    // The discover list the server sends already leaves out every private
    // community the viewer is outside.
    isGuestCandidateOffered: () => true,
  };
}

const demoCommunityKeys = eventCommunityKeysFor("demo");

/**
 * Demo: nothing goes over the network. Every invite id resolves to its mock
 * invite, and the organisers' guest list lives in this session's query cache,
 * so a save patches it there.
 */
export function demoEventInvites(env: EventSourceEnv): EventInvitesPort {
  return {
    // The mock loads on first use, in its own chunk that live sessions never
    // fetch.
    readLineupInvite: async (entryId) => {
      const { demoLineupInvite } = await import("../lineupInvite.mock");
      return demoLineupInvite(entryId);
    },
    // Recorded in the mock, so a surface whose cache never loaded builds the
    // invite answered.
    respondLineupInvite: (_entryId, gatheringSlug, outcome) => {
      recordDemoInviteAnswer(gatheringSlug, outcome);
      return Promise.resolve(undefined);
    },

    readCollabInvite: () => Promise.resolve(DEMO_COLLAB_INVITE),
    respondCollabInvite: (_inviteId, decision) =>
      Promise.resolve(demoAnsweredCollabInvite(decision)),
    leaveCollab: () => Promise.resolve(),

    readCohostInvite: () => Promise.resolve(DEMO_COHOST_INVITE),

    readGuestCommunities: (slug) =>
      Promise.resolve(demoGuestCommunitiesFor(slug)),
    applyGuestCommunityChanges: (slug, changes, isStaffOf) => {
      env.queryClient.setQueryData<EventGuestCommunityView[]>(
        demoCommunityKeys.guestList(slug),
        (current) =>
          applyDemoGuestChanges(
            current ?? demoGuestCommunitiesFor(slug),
            changes,
            isStaffOf,
          ),
      );
      return Promise.resolve({ failedCount: 0, firstRejection: null });
    },
    // The demo registry holds every private community, so one the viewer is
    // outside stays out here.
    isGuestCandidateOffered: (accessTier, isViewerMember) =>
      accessTier !== "private" || isViewerMember,
  };
}
