import type { EventApiTarget } from "../eventApiTarget";
import type { EventSourceEnv } from "../eventSource";
import {
  banFromEvent,
  checkInAttendee,
  getEventBans,
  liftEventBan,
  undoCheckIn,
  type CheckInResultDTO,
  type EventBanDTO,
} from "../events.api";

/** What the door is asking for: a name the host tapped, or a card they read. */
export type CheckInInput = { memberSlug: string } | { cardToken: string };

/**
 * The host's door: checking a guest in by name or card, undoing a check-in,
 * and the list of members barred from the event (LOC-08). `apiTarget` picks
 * the member route or the music admin mirror.
 */
export interface EventDoorPort {
  /** Answers the attendee's row and the door's four counts as the server
   *  computed them, or undefined when no server answers. */
  readonly checkIn: (
    slug: string,
    input: CheckInInput,
    apiTarget: EventApiTarget,
  ) => Promise<CheckInResultDTO | undefined>;
  readonly undoCheckIn: (
    slug: string,
    memberSlug: string,
    apiTarget: EventApiTarget,
  ) => Promise<CheckInResultDTO | undefined>;
  /** Whether the barred list may be read for this slug at all. */
  readonly canReadBans: (slug: string | undefined) => boolean;
  readonly readBans: (
    slug: string,
    apiTarget: EventApiTarget,
  ) => Promise<EventBanDTO[]>;
  /** Bars a member, cancelling any RSVP they hold. Answers the saved bar, or
   *  undefined when nothing was written. */
  readonly banMember: (
    slug: string,
    memberSlug: string,
    reason: string | undefined,
    apiTarget: EventApiTarget,
  ) => Promise<EventBanDTO | undefined>;
  readonly liftBan: (
    slug: string,
    memberSlug: string,
    apiTarget: EventApiTarget,
  ) => Promise<void>;
}

/**
 * Live: the check-in and bans routes. `ApiError` passes through untouched, so
 * the door still names why a check-in was refused (a closed attendance
 * window included).
 */
export function httpEventDoor(_env: EventSourceEnv): EventDoorPort {
  return {
    checkIn: (slug, input, apiTarget) =>
      checkInAttendee(slug, input, apiTarget),
    undoCheckIn: (slug, memberSlug, apiTarget) =>
      undoCheckIn(slug, memberSlug, apiTarget),
    canReadBans: (slug) => Boolean(slug),
    readBans: (slug, apiTarget) => getEventBans(slug, apiTarget),
    banMember: (slug, memberSlug, reason, apiTarget) =>
      banFromEvent(slug, memberSlug, reason, apiTarget),
    liftBan: async (slug, memberSlug, apiTarget) => {
      await liftEventBan(slug, memberSlug, apiTarget);
    },
  };
}

/**
 * Demo: the door never reaches a network. A check-in resolves with nothing,
 * so the demo dashboard keeps its own local guest state as the prototype
 * always did. The barred list is never read and never written: it is a real
 * safety record, and a mock one would be a lie in the one place it matters.
 */
export function demoEventDoor(_env: EventSourceEnv): EventDoorPort {
  return {
    checkIn: () => Promise.resolve(undefined),
    undoCheckIn: () => Promise.resolve(undefined),
    canReadBans: () => false,
    readBans: () => Promise.resolve([]),
    banMember: () => Promise.resolve(undefined),
    liftBan: () => Promise.resolve(),
  };
}
