import type { QueryClient } from "@tanstack/react-query";
import type { MemberSelectPerson } from "../../../../shared/components/ui/MemberSelectList";
import { ATTENDEE_COUNT } from "../../manageGathering.data";
import type { EventApiTarget } from "../eventApiTarget";
import {
  createEventBatch,
  type CreateEventBatchDto,
  type CreatedEventBatchDTO,
} from "../eventBatch.api";
import { eventKeysFor } from "../eventKeys";
import type { EventSourceEnv } from "../eventSource";
import {
  bookmarkEvent,
  cancelEvent,
  createCohostInvite,
  createEvent,
  deleteEvent,
  inviteToEvent,
  promoteAttendee,
  removeAttendee,
  removeCohost,
  respondCohostInvite,
  rsvpEvent,
  unbookmarkEvent,
  unrsvpEvent,
  updateEvent,
  updateRsvpDetails,
  type CreateCohostInviteDto,
  type CreateEventDto,
  type EventDetailDTO,
  type RsvpDetailsDTO,
  type RsvpStatus,
  type SeriesScope,
  type UpdateEventDto,
  type UpdateRsvpDetailsDto,
} from "../events.api";
import { DEMO_INVITE_REQUESTS } from "../inviteRequests.data";
import type {
  InviteRequestView,
  RsvpInviteView,
} from "../memberInvites.adapters";
import {
  approveInviteRequest,
  declineInviteRequest,
  sendRsvpInvites,
  withdrawEventInvite,
} from "../memberInvites.api";
import { DEMO_RSVP_INVITES } from "../rsvpInvites.data";

/** The slugs a create saved: the first occurrence's own and, when the server
 *  sends them, every occurrence's in series order. Empty in demo. */
export interface CreatedEventSlugs {
  slug?: string;
  occurrenceSlugs?: string[];
}

/** What an edit resolves to: how many people the server notified about it,
 *  or `null` when an older backend leaves that out. */
export interface UpdateEventResult {
  notifiedCount: number | null;
  /** The saved event detail, whose `slug` is new after a rename. Absent in
   *  demo, which sends nothing. */
  updatedEvent?: EventDetailDTO | null;
}

/**
 * What the member is asking for when they RSVP.
 *
 * `"waitlisted"` is a CLIENT-side intent and never a wire value: the request
 * body still says `"going"` (capacity, and therefore waitlist placement, is
 * the backend's call), but it tells `onMutate` this RSVP will NOT land in the
 * going list, so the optimistic head-count stays put and never flashes
 * "41 going" on a 40-cap gathering until the refetch snaps it back.
 */
export type RsvpIntent = "going" | "maybe" | "waitlisted";

/** What one host invite call did: how many invites went out, and how many of
 *  the picked people already held one. */
export interface InviteMembersOutcome {
  createdCount: number;
  alreadyInvitedCount: number;
}

/** What one send did, for the confirmation the RSVP panel shows. */
export interface SendRsvpInvitesOutcome {
  sentCount: number;
  alreadyInvitedCount: number;
  notInvitableCount: number;
}

/** An organiser's answer to a member's invite request. */
export type InviteRequestAnswer = "approve" | "decline";

/**
 * Every event write: the event itself (create, edit, cancel, delete, a month
 * batch), a member's RSVP and bookmark, the co-hosts, the guest list, and the
 * invites sent from an RSVP or waiting for an organiser. `apiTarget` picks
 * the member route or the music admin mirror where the live route has one.
 */
export interface EventCommandsPort {
  readonly createEvent: (
    dto: CreateEventDto,
    apiTarget: EventApiTarget,
  ) => Promise<CreatedEventSlugs>;
  readonly updateEvent: (
    slug: string,
    dto: UpdateEventDto,
    seriesScope: SeriesScope | undefined,
    apiTarget: EventApiTarget,
  ) => Promise<UpdateEventResult>;
  readonly cancelEvent: (
    slug: string,
    seriesScope: SeriesScope | undefined,
    apiTarget: EventApiTarget,
  ) => Promise<void>;
  readonly deleteEvent: (slug: string) => Promise<void>;
  /** Publishes a month of events in one all-or-nothing request. */
  readonly createEventBatch: (
    dto: CreateEventBatchDto,
  ) => Promise<CreatedEventBatchDTO>;
  /** Answers the standing the server gave (a full event answers "going" with
   *  "waitlisted"), or null when no server answers. */
  readonly rsvp: (
    slug: string,
    intent: RsvpIntent,
  ) => Promise<RsvpStatus | null>;
  readonly unrsvp: (slug: string) => Promise<void>;
  /** Answers the saved details, or undefined when nothing was written. */
  readonly updateRsvpDetails: (
    slug: string,
    dto: UpdateRsvpDetailsDto,
  ) => Promise<RsvpDetailsDTO | undefined>;
  readonly setBookmarked: (
    slug: string,
    isBookmarked: boolean,
  ) => Promise<void>;
  readonly removeCohost: (
    slug: string,
    cohostSlug: string,
    apiTarget: EventApiTarget,
  ) => Promise<void>;
  readonly sendCohostInvite: (
    slug: string,
    dto: CreateCohostInviteDto,
  ) => Promise<void>;
  readonly respondCohostInvite: (
    inviteId: string,
    action: "accept" | "decline",
  ) => Promise<void>;
  readonly inviteMembers: (
    slug: string,
    memberSlugs: string[],
    apiTarget: EventApiTarget,
  ) => Promise<InviteMembersOutcome>;
  readonly removeAttendee: (
    slug: string,
    memberSlug: string,
    apiTarget: EventApiTarget,
  ) => Promise<void>;
  readonly promoteAttendee: (
    slug: string,
    memberSlug: string,
    apiTarget: EventApiTarget,
  ) => Promise<void>;
  /** Invites picked connections from the member's own RSVP. */
  readonly sendRsvpInvites: (
    slug: string,
    people: MemberSelectPerson[],
  ) => Promise<SendRsvpInvitesOutcome>;
  /** Takes back an open invite the member sent from their RSVP. */
  readonly withdrawRsvpInvite: (
    slug: string,
    inviteId: string,
  ) => Promise<void>;
  /** An organiser lets a member's invite request through or refuses it. */
  readonly answerInviteRequest: (
    slug: string,
    requestId: string,
    answer: InviteRequestAnswer,
    apiTarget: EventApiTarget,
  ) => Promise<void>;
}

/**
 * Live: every write calls the API. `ApiError` passes through untouched, so
 * each caller still names the reason a write was refused.
 */
export function httpEventCommands(_env: EventSourceEnv): EventCommandsPort {
  return {
    createEvent: async (dto, apiTarget) => {
      const response = await createEvent(dto, apiTarget);
      // Every saved occurrence's slug in series order, when the server sends
      // them. `slug` stays the first occurrence's own.
      return {
        slug: response.slug,
        ...(response.occurrenceSlugs
          ? { occurrenceSlugs: response.occurrenceSlugs }
          : {}),
      };
    },
    updateEvent: async (slug, dto, seriesScope, apiTarget) => {
      const response = await updateEvent(slug, dto, seriesScope, apiTarget);
      return {
        notifiedCount: response.notifiedCount ?? null,
        updatedEvent: response,
      };
    },
    cancelEvent: async (slug, seriesScope, apiTarget) => {
      await cancelEvent(slug, seriesScope, apiTarget);
    },
    deleteEvent: async (slug) => {
      await deleteEvent(slug);
    },
    createEventBatch: (dto) => createEventBatch(dto),
    rsvp: async (slug, intent) => {
      // A bodiless answer (a stubbed client, an old server) reads as an
      // unknown standing.
      const response: { status: RsvpStatus } | undefined = await rsvpEvent(
        slug,
        intent === "waitlisted" ? "going" : intent,
      );
      return response?.status ?? null;
    },
    unrsvp: async (slug) => {
      await unrsvpEvent(slug);
    },
    updateRsvpDetails: (slug, dto) => updateRsvpDetails(slug, dto),
    setBookmarked: async (slug, isBookmarked) => {
      if (isBookmarked) await bookmarkEvent(slug);
      else await unbookmarkEvent(slug);
    },
    removeCohost: async (slug, cohostSlug, apiTarget) => {
      await removeCohost(slug, cohostSlug, apiTarget);
    },
    sendCohostInvite: async (slug, dto) => {
      await createCohostInvite(slug, dto);
    },
    respondCohostInvite: async (inviteId, action) => {
      await respondCohostInvite(inviteId, action);
    },
    inviteMembers: async (slug, memberSlugs, apiTarget) => {
      const result = await inviteToEvent(slug, memberSlugs, apiTarget);
      return {
        createdCount: result.created,
        alreadyInvitedCount: result.alreadyInvited.length,
      };
    },
    removeAttendee: async (slug, memberSlug, apiTarget) => {
      await removeAttendee(slug, memberSlug, apiTarget);
    },
    promoteAttendee: async (slug, memberSlug, apiTarget) => {
      await promoteAttendee(slug, memberSlug, apiTarget);
    },
    sendRsvpInvites: async (slug, people) => {
      const result = await sendRsvpInvites(
        slug,
        people.map((person) => person.slug),
      );
      return {
        sentCount: result.invites.length,
        alreadyInvitedCount: result.refused.filter(
          (refusal) => refusal.reason === "already_invited",
        ).length,
        notInvitableCount: result.refused.filter(
          (refusal) => refusal.reason === "not_invitable",
        ).length,
      };
    },
    withdrawRsvpInvite: async (_slug, inviteId) => {
      await withdrawEventInvite(inviteId);
    },
    // The music admin target answers on the event's own route, so the answer
    // carries the slug.
    answerInviteRequest: async (slug, requestId, answer, apiTarget) => {
      const answerRequest =
        answer === "approve" ? approveInviteRequest : declineInviteRequest;
      await answerRequest(requestId, apiTarget, slug);
    },
  };
}

const demoKeys = eventKeysFor("demo");

/** A demo invite row for one picked person, waiting for their answer. */
function demoInvitedRow(person: MemberSelectPerson): RsvpInviteView {
  return {
    id: `demo-rsvp-invite-${person.slug}`,
    slug: person.slug,
    name: person.name,
    ...(person.avatarUrl ? { avatarUrl: person.avatarUrl } : {}),
    status: "invited",
    canWithdraw: true,
  };
}

/** Demo send: append `invited` rows to the cached list, skipping anyone the
 *  list already holds, and report the skips as already invited. */
function sendDemoInvites(
  queryClient: QueryClient,
  slug: string,
  people: MemberSelectPerson[],
): SendRsvpInvitesOutcome {
  const queryKey = demoKeys.rsvpInvites(slug);
  const existing =
    queryClient.getQueryData<RsvpInviteView[]>(queryKey) ?? DEMO_RSVP_INVITES;
  const invitedSlugs = new Set(existing.map((invite) => invite.slug));
  const freshPeople = people.filter((person) => !invitedSlugs.has(person.slug));
  queryClient.setQueryData<RsvpInviteView[]>(queryKey, [
    ...existing,
    ...freshPeople.map(demoInvitedRow),
  ]);
  return {
    sentCount: freshPeople.length,
    alreadyInvitedCount: people.length - freshPeople.length,
    notInvitableCount: 0,
  };
}

/** Demo withdraw: the invite leaves the cached list. */
function withdrawDemoInvite(
  queryClient: QueryClient,
  slug: string,
  inviteId: string,
) {
  queryClient.setQueryData<RsvpInviteView[]>(
    demoKeys.rsvpInvites(slug),
    (current) =>
      (current ?? DEMO_RSVP_INVITES).filter((invite) => invite.id !== inviteId),
  );
}

/** Demo approve or decline: the request leaves the cached queue. */
function removeDemoRequest(
  queryClient: QueryClient,
  slug: string,
  requestId: string,
  apiTarget: EventApiTarget,
) {
  queryClient.setQueryData<InviteRequestView[]>(
    demoKeys.inviteRequests(slug, apiTarget),
    (current) =>
      (current ?? DEMO_INVITE_REQUESTS).filter(
        (request) => request.id !== requestId,
      ),
  );
}

/**
 * Demo: nothing goes over the network. Most writes resolve with the canned
 * value the prototype always showed and leave the change to the caller's
 * optimistic state. The RSVP invite list and the organiser's request queue
 * live in this session's query cache, so their writes patch it there.
 */
export function demoEventCommands(env: EventSourceEnv): EventCommandsPort {
  return {
    createEvent: () => Promise.resolve({}),
    // The dashboard's sample attendee count.
    updateEvent: () => Promise.resolve({ notifiedCount: ATTENDEE_COUNT }),
    cancelEvent: () => Promise.resolve(),
    deleteEvent: () => Promise.resolve(),
    // The stand-in loads on first use, so the live bundle never carries it.
    createEventBatch: async (dto) => {
      const { createDemoEventBatch } =
        await import("../../addMonth/eventBatchDemo");
      return createDemoEventBatch(dto, new Date());
    },
    rsvp: () => Promise.resolve(null),
    unrsvp: () => Promise.resolve(),
    updateRsvpDetails: () => Promise.resolve(undefined),
    setBookmarked: () => Promise.resolve(),
    removeCohost: () => Promise.resolve(),
    sendCohostInvite: () => Promise.resolve(),
    respondCohostInvite: () => Promise.resolve(),
    // Every pick reads as a fresh invite.
    inviteMembers: (_slug, memberSlugs) =>
      Promise.resolve({
        createdCount: memberSlugs.length,
        alreadyInvitedCount: 0,
      }),
    removeAttendee: () => Promise.resolve(),
    promoteAttendee: () => Promise.resolve(),
    sendRsvpInvites: (slug, people) =>
      Promise.resolve(sendDemoInvites(env.queryClient, slug, people)),
    withdrawRsvpInvite: (slug, inviteId) => {
      withdrawDemoInvite(env.queryClient, slug, inviteId);
      return Promise.resolve();
    },
    answerInviteRequest: (slug, requestId, _answer, apiTarget) => {
      removeDemoRequest(env.queryClient, slug, requestId, apiTarget);
      return Promise.resolve();
    },
  };
}
