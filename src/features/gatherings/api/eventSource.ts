import type { QueryClient } from "@tanstack/react-query";
import type { SourceScope } from "../../../shared/api/sourceScope";
import type { TFunction } from "../../../shared/i18n/types";
import type { EventCommandsPort } from "./source/commands";
import type { EventAttendeesPort } from "./source/attendees";
import type { EventContentPort } from "./source/content";
import type { EventDetailPort } from "./source/detail";
import type { EventDoorPort } from "./source/door";
import type { EventHiddenPort } from "./source/hidden";
import type { EventInvitesPort } from "./source/invites";
import type { EventListPort } from "./source/list";
import type { EventManagePort } from "./source/manage";
import type { EventPagesPort } from "./source/pages";

/**
 * What an events adapter needs at runtime. `useEventSource` builds it from
 * hooks, so adapters stay plain functions with no React inside. Later areas
 * add fields here as they need them.
 */
export interface EventSourceEnv {
  /** Translates catalog keys while live DTOs are mapped to view models. */
  readonly t: TFunction;
  readonly queryClient: QueryClient;
}

/**
 * What the adapter behind the port can do, named after the UI each flag
 * enables. Pages read these to decide what to show.
 */
export interface EventSourceCapabilities {
  /** A host can read their own event as a guest would (`?viewAs=`). */
  readonly hasGuestPreview: boolean;
  /** The "Meet the table" seat list on an event of the eat family. */
  readonly hasMeetTheTable: boolean;
  /**
   * Announcements, the full where panel and the accessibility answers below
   * the description. Without them the page shows the standalone payment
   * panel alone.
   */
  readonly hasDetailPanels: boolean;
  /**
   * A host can bar a member from the event, and the manage page lists the
   * bars to lift them. Without it the Bar action and the barred list stay
   * hidden: the barred list is a real safety record, and a sample one would
   * be a lie in the one place it matters.
   */
  readonly hasEventBars: boolean;
  /**
   * The header's "Share my plans" button: a member going to the event sends
   * where they will be to a connection as a direct message. Without it the
   * header keeps the prototype's icons alone.
   */
  readonly hasSharePlans: boolean;
  /**
   * Each album photo is a server record a moderator can act on, so it
   * carries its own report control. Without it the album is a static fixture
   * whose ids name no record, so nothing offers a report.
   */
  readonly hasReportablePhotos: boolean;
  /**
   * The member's hidden communities list is kept by the server: it goes
   * stale and refetches. Without it the list lives in this session's query
   * cache alone, so it never refetches (that would resolve the empty seed and
   * undo a hide) and is never collected.
   */
  readonly isHiddenListServerKept: boolean;
  /**
   * Writes land on a server that reconciles them: after a mutation the hook
   * refetches what it touched, and the follow-ups that need a saved event
   * (the RSVP details write, a quiz copy, switching Go together on) run.
   * Without it nothing persists: an optimistic patch is the only record, so
   * the hook keeps it and skips the refetch (that would resolve the static
   * mock and undo the patch), and the follow-ups are skipped.
   */
  readonly isServerReconciled: boolean;
  /**
   * The guest roster lives on a server: it pages each RSVP status and door
   * group there, may change between reads (so a door polls it), loads further
   * pages on demand, and exports as a CSV. Without it the roster is one whole
   * local answer: door groups are cut from it on the client, nothing polls or
   * pages, and the export keeps the sample list off the host's disk.
   */
  readonly isRosterServerKept: boolean;
  /**
   * An event's own dates gate its RSVP: once it has ended, or its RSVP
   * cutoff has passed, the controls close (the server refuses them too).
   * Without it the dates are hand-set samples that drift into the past, so
   * the RSVP flow keeps working on them.
   */
  readonly isRsvpTimingEnforced: boolean;
  /**
   * The door can read a member's card: the server knows whose card a token
   * is. Without it a scanned card is refused as unreadable.
   */
  readonly hasMemberCardRegistry: boolean;
}

/**
 * The events feature's one data port. `useEventSource` picks the adapter
 * once; every hook reads through it and never asks which one it got.
 */
export type EventSource = {
  readonly scope: SourceScope;
  readonly capabilities: EventSourceCapabilities;
} & EventDetailPort &
  EventContentPort &
  EventInvitesPort &
  EventAttendeesPort &
  EventDoorPort &
  EventCommandsPort &
  EventListPort &
  EventHiddenPort &
  EventPagesPort &
  EventManagePort;
