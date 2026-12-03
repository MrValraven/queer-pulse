import { foldForSearch } from "../../../../shared/lib/foldForSearch";
import {
  demoGoingAttendees,
  demoGoingAttendeesPreview,
} from "../../GoingAttendeesPreview.data";
import type { GatheringDetail } from "../../data";
import {
  EXISTING_GATHERING_RSVP_QUESTIONS,
  normalizeRsvpQuestions,
  type RsvpQuestions,
} from "../../gatheringExtras";
import type { EventApiTarget } from "../eventApiTarget";
import type { EventSourceEnv } from "../eventSource";
import {
  attendeeToRow,
  closingInstant,
  type AttendeeRow,
} from "../events.adapters";
import {
  getAttendees,
  getAttendeesCsv,
  getEvent,
  type EventHostDTO,
  type RsvpDetailsDTO,
} from "../events.api";
import { DEMO_INVITE_REQUESTS } from "../inviteRequests.data";
import {
  toInviteRequestView,
  toRsvpInviteView,
  type InviteRequestView,
  type RsvpInviteView,
} from "../memberInvites.adapters";
import { getInviteRequests, getRsvpInvites } from "../memberInvites.api";
import { DEMO_RSVP_INVITES } from "../rsvpInvites.data";
import type { AttendeePage, AttendeePagesFilter } from "../useAttendeePages";
import type { AttendeesResult } from "../useAttendees";

/** One RSVP status's further roster page, for the roster's load more. */
export interface RosterPage {
  rows: AttendeeRow[];
  total: number;
}

/** Everyone a "Who's going" row can list, and the going count it measures
 *  against (people hidden from this viewer included). */
export interface GoingAttendeesList {
  attendees: EventHostDTO[];
  total: number;
}

/** The questions a gathering's RSVP details form asks, and the two facts that
 *  decide whether the caller may still add guests. */
export interface RsvpDetailsQuestionsData {
  /** Complete, with ruling R8's fallback for a detail from before the field. */
  rsvpQuestions: RsvpQuestions;
  /** The host's own question, or null when there is none. */
  customRsvpQuestion: string | null;
  /** The instant RSVPs close, read by the same rule the gathering page uses,
   *  or null when they stay open until it ends. */
  rsvpClosesAt: Date | null;
  /** True when the caller hosts or co-hosts the gathering. The server lets
   *  organisers add guests after the cutoff. */
  isOrganizer: boolean;
}

/** What one detail read gives the details forms: the caller's own answers
 *  and the questions the gathering asks. */
export interface RsvpDetailsRead extends RsvpDetailsQuestionsData {
  details: RsvpDetailsDTO | null;
}

/**
 * Who is coming to an event and what they told the hosts: the organiser's
 * roster, its paged door groups and name search, the "Who's going" list a
 * member expands, the CSV export, the caller's own RSVP details, the invites
 * they sent from their RSVP, and the organiser's invite request queue.
 * `apiTarget` picks the member route or the music admin mirror where the
 * live route has one.
 */
export interface EventAttendeesPort {
  /** The first page of going and waitlisted guests, with the door's counts. */
  readonly readAttendees: (
    slug: string,
    apiTarget: EventApiTarget,
  ) => Promise<AttendeesResult>;
  /** The next page of one RSVP status, appended by the roster's load more. */
  readonly readRosterPage: (
    slug: string,
    status: AttendeePagesFilter["status"],
    page: number,
    apiTarget: EventApiTarget,
  ) => Promise<RosterPage>;
  /** One page of a door group or of a name search over one RSVP status. */
  readonly readAttendeePage: (
    slug: string,
    filter: AttendeePagesFilter,
    page: number,
    apiTarget: EventApiTarget,
  ) => Promise<AttendeePage>;
  /** The whole "Who's going" list when the adapter holds it itself, or null
   *  when the event has no going count to list against. Undefined when only
   *  the paged attendees route can answer: that route is the privacy gate. */
  readonly goingAttendeesSnapshot: (
    gathering: GatheringDetail,
  ) => GoingAttendeesList | null | undefined;
  /** The collapsed "Who's going" row when the adapter holds it itself, or
   *  null when there is nobody to preview. Undefined when the row reads the
   *  detail's own preview, which the server already filters. */
  readonly goingPreviewSnapshot: (
    gathering: GatheringDetail,
  ) => GoingAttendeesList | null | undefined;
  /** The organiser's door list as a CSV body. */
  readonly readAttendeesCsv: (
    slug: string,
    apiTarget: EventApiTarget,
  ) => Promise<string>;
  /** Whether the caller's own RSVP details may be read for this slug. */
  readonly canReadRsvpDetails: (slug: string | undefined) => boolean;
  readonly readRsvpDetails: (
    slug: string | undefined,
  ) => Promise<RsvpDetailsRead>;
  /** The invites the caller sent from their RSVP to this event. */
  readonly readRsvpInvites: (slug: string) => Promise<RsvpInviteView[]>;
  /** The organiser's queue of member invites waiting for a host. */
  readonly readInviteRequests: (
    slug: string,
    apiTarget: EventApiTarget,
  ) => Promise<InviteRequestView[]>;
}

/** A stable non-negative number per slug, so a guest keeps the same avatar
 *  tint however the rows around them shift between refreshes. */
export function tintIndexForSlug(slug: string): number {
  let hash = 0;
  for (let position = 0; position < slug.length; position += 1) {
    hash = (hash * 31 + slug.charCodeAt(position)) >>> 0;
  }
  return hash;
}

/**
 * A door group or name search worked out on the client from a whole roster:
 * the arrival filter, the folded name match, and the order each group keeps
 * (latest arrival first, still to arrive by name).
 */
export function filterRosterRows(
  roster: AttendeeRow[],
  filter: AttendeePagesFilter,
): AttendeeRow[] {
  const needle = foldForSearch(filter.q ?? "");
  const matching = roster.filter((attendee) => {
    const hasArrived = attendee.checkedInAt != null;
    if (filter.arrival === "arrived" && !hasArrived) return false;
    if (filter.arrival === "expected" && hasArrived) return false;
    return !needle || foldForSearch(attendee.name).includes(needle);
  });
  if (filter.arrival === "arrived") {
    return matching.sort(
      (left, right) =>
        (right.checkedInAt?.getTime() ?? 0) -
        (left.checkedInAt?.getTime() ?? 0),
    );
  }
  if (filter.arrival === "expected") {
    return matching.sort((left, right) => left.name.localeCompare(right.name));
  }
  return matching;
}

/** The answer for a read with no slug: nothing saved, and the questions the
 *  form always asked. */
const NO_RSVP_DETAILS: RsvpDetailsRead = {
  details: null,
  rsvpQuestions: EXISTING_GATHERING_RSVP_QUESTIONS,
  customRsvpQuestion: null,
  rsvpClosesAt: null,
  isOrganizer: false,
};

/**
 * Live: the paged attendees route per RSVP status, the CSV route, the event
 * detail for the caller's own RSVP details, and the member invite routes.
 * Rows map through `attendeeToRow` exactly as the roster always did, so photo
 * visibility and persona links stay what the server sent. `ApiError` passes
 * through untouched.
 */
export function httpEventAttendees(_env: EventSourceEnv): EventAttendeesPort {
  return {
    readAttendees: async (slug, apiTarget) => {
      // The live endpoint is paginated per status, so fetch the "going" and
      // "waitlisted" first pages in parallel and assemble the dashboard shape.
      const [goingPage, waitlistPage] = await Promise.all([
        getAttendees(slug, "going", 1, {}, apiTarget),
        getAttendees(slug, "waitlisted", 1, {}, apiTarget),
      ]);
      return {
        going: goingPage.items.map(attendeeToRow),
        waitlist: waitlistPage.items.map(attendeeToRow),
        goingCount: goingPage.goingCount ?? goingPage.total,
        waitlistCount: waitlistPage.waitlistCount ?? waitlistPage.total,
        capacity: goingPage.capacity ?? undefined,
        // Falls back to the head count only when an older server sends no
        // seat tally, so it reads exactly as this did before LOC-07 and never
        // reports a silent zero seats taken.
        seatsTaken: goingPage.seatsTaken ?? goingPage.total,
        // Passed through untouched. A `?? 0` here would turn "no longer
        // recorded" back into "nobody came", which is precisely the reading
        // an organiser opening a year-old gathering must not be given.
        checkedInCount: goingPage.checkedInCount ?? null,
        goingPage: 1,
        hasMoreGoing: goingPage.items.length < goingPage.total,
        waitlistPage: 1,
        hasMoreWaitlist: waitlistPage.items.length < waitlistPage.total,
      };
    },
    readRosterPage: async (slug, status, page, apiTarget) => {
      const response = await getAttendees(slug, status, page, {}, apiTarget);
      return {
        rows: response.items.map(attendeeToRow),
        total: response.total,
      };
    },
    readAttendeePage: async (slug, filter, page, apiTarget) => {
      const response = await getAttendees(
        slug,
        filter.status,
        page,
        {
          arrival: filter.arrival,
          q: filter.q || undefined,
        },
        apiTarget,
      );
      return {
        rows: response.items.map((item) =>
          attendeeToRow(item, tintIndexForSlug(item.slug)),
        ),
        total: response.total,
        page: response.page,
        pageSize: response.pageSize,
      };
    },
    // The paged attendees route applies blocks, each attendee's own "Who can
    // see you're going?" answer and the host's count toggle, so live always
    // lists through it.
    goingAttendeesSnapshot: () => undefined,
    // The detail carries the server's own filtered preview
    // (`goingAttendeesPreview`), so live reads it there.
    goingPreviewSnapshot: () => undefined,
    readAttendeesCsv: (slug, apiTarget) => getAttendeesCsv(slug, apiTarget),
    canReadRsvpDetails: (slug) => Boolean(slug),
    readRsvpDetails: async (slug) => {
      if (!slug) return NO_RSVP_DETAILS;
      const dto = await getEvent(slug);
      return {
        details: dto.myRsvpDetails ?? null,
        rsvpQuestions: normalizeRsvpQuestions(
          dto.rsvpQuestions,
          EXISTING_GATHERING_RSVP_QUESTIONS,
        ),
        customRsvpQuestion: dto.customRsvpQuestion?.trim()
          ? dto.customRsvpQuestion
          : null,
        // The same fetch, read the way `detailToGathering` reads it: the
        // server's own instant wins, and a cutoff alone is worked out here.
        rsvpClosesAt: closingInstant(dto),
        isOrganizer: dto.isOrganizer === true,
      };
    },
    // A read with no slug has nobody to ask, so it lists nobody.
    readRsvpInvites: async (slug) => {
      if (!slug) return [];
      const dtos = await getRsvpInvites(slug);
      return dtos.map(toRsvpInviteView);
    },
    readInviteRequests: async (slug, apiTarget) => {
      if (!slug) return [];
      const dtos = await getInviteRequests(slug, apiTarget);
      return dtos.map(toInviteRequestView);
    },
  };
}

/** Shape the mock manage-page attendee arrays into the shared AttendeeRow.
 *  The mock registry is loaded lazily so live-mode bundles never pull it in. */
async function demoRoster(): Promise<AttendeesResult> {
  const { GOING_ATTENDEES, WAITLIST_ATTENDEES } =
    await import("../../manageGathering.data");
  const going: AttendeeRow[] = GOING_ATTENDEES.map((attendee) => ({
    ...attendee,
    slug: attendee.id,
  }));
  const waitlist: AttendeeRow[] = WAITLIST_ATTENDEES.map((attendee) => ({
    ...attendee,
    slug: attendee.id,
  }));
  return {
    going,
    waitlist,
    goingCount: going.length,
    waitlistCount: waitlist.length,
    capacity: 20,
    // The demo roster declares no guests and nobody has walked through a
    // demo door, so seats equal rows and the door count starts at zero. The
    // zero is on purpose: a demo gathering is inside its retention window and
    // genuinely had no arrivals.
    seatsTaken: going.length,
    checkedInCount: 0,
    goingPage: 1,
    hasMoreGoing: false,
    waitlistPage: 1,
    hasMoreWaitlist: false,
  };
}

async function demoRosterRows(
  status: AttendeePagesFilter["status"],
): Promise<AttendeeRow[]> {
  const roster = await demoRoster();
  return status === "going" ? roster.going : roster.waitlist;
}

/**
 * Demo: the manage page's own mock rosters, the "Who's going" list derived
 * from the member registry, the seeded RSVP invites and invite requests. The
 * roster is one whole answer (see `isRosterServerKept`), so its pages and door
 * groups are cut from it on the client. Nothing reads the caller's RSVP
 * details, which have no server to hold them.
 */
export function demoEventAttendees(_env: EventSourceEnv): EventAttendeesPort {
  return {
    readAttendees: () => demoRoster(),
    readRosterPage: async (_slug, status) => {
      const rows = await demoRosterRows(status);
      return { rows, total: rows.length };
    },
    readAttendeePage: async (_slug, filter) => {
      const rows = filterRosterRows(
        await demoRosterRows(filter.status),
        filter,
      );
      return { rows, total: rows.length, page: 1, pageSize: rows.length };
    },
    goingAttendeesSnapshot: (gathering) => demoGoingAttendees(gathering),
    goingPreviewSnapshot: (gathering) => demoGoingAttendeesPreview(gathering),
    // The sample roster stays off the host's disk: the export hook checks
    // `isRosterServerKept` first, so this file is never handed over.
    readAttendeesCsv: () => Promise.resolve(""),
    canReadRsvpDetails: () => false,
    readRsvpDetails: () => Promise.resolve(NO_RSVP_DETAILS),
    readRsvpInvites: () => Promise.resolve(DEMO_RSVP_INVITES),
    readInviteRequests: () => Promise.resolve(DEMO_INVITE_REQUESTS),
  };
}
