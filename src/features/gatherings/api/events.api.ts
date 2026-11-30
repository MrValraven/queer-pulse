import {
  apiGet,
  apiGetText,
  apiPost,
  apiPatch,
  apiDelete,
} from "../../../shared/api/client";
import { toItemsPage } from "../../../shared/api/pagination";
import type { QuizshowEventDetail } from "../../../shared/contracts/quizshow";
import type { GuestPreviewRole } from "../guestPreview/guestPreview";
import type { CommunityKind } from "../../communities/api/communities.api";
import type { AccessTier } from "../../communities/membership.types";
import type { FormatDetails, GatheringFamily } from "../gatheringCatalog";
import type {
  ContentNoteKey,
  CostKind,
  GatheringThemeKey,
  RsvpCutoff,
  RsvpQuestions,
} from "../gatheringExtras";
import type { RunByListingView } from "../runByListing";
import type { EventGuestCommunityDTO } from "./eventCommunities.api";
import {
  eventApiPath,
  toHouseEventBody,
  type EventApiTarget,
} from "./eventApiTarget";

// ── Backend DTOs ───────────────────────────────────────────────────────────
// Shapes the NestJS events domain returns. Only the fields the prototype pages
// actually render are typed richly; everything else is optional and defaulted
// gracefully in the adapters.

// The catalog owns both vocabularies (see `gatheringCatalog.ts`), and the wire
// carries the same keys the backend's `GatheringFamily` enum and
// `FormatDetails` interface do. Re-exported here so an API-layer caller has
// one import site for "what the events endpoints speak".
export type { FormatDetails, GatheringFamily } from "../gatheringCatalog";
// The care vocabularies (themes, content notes, cutoff, cost kind, RSVP
// questions) live in `gatheringExtras.ts`, mirrored from the backend's
// `gathering-extras.ts`. Re-exported for the same one-import-site reason.
export type {
  ContentNoteKey,
  CostKind,
  GatheringThemeKey,
  RsvpCutoff,
  RsvpQuestions,
} from "../gatheringExtras";

// Must mirror the backend `EventVisibility` enum exactly — the create/update
// endpoints validate `@IsEnum(EventVisibility)` with `forbidNonWhitelisted`, so
// any value outside this set is a 400. (The earlier "open"|"network"|"private"
// labels matched nothing on the server and silently failed every create.)
//
// The wizard's audience-scope control offers five of these (`members` through
// `invite_only`); `public` (logged-out/anonymous) stays backend-only — the
// wizard never sets it. See docs/superpowers/specs/2026-08-13-gathering-audience-scope-design.md.
export type EventVisibility =
  | "public"
  | "members"
  | "extended_network"
  | "network"
  | "community"
  | "invite_only";
export type EventStatus = "draft" | "published" | "cancelled";
export type RsvpStatus = "going" | "maybe" | "waitlisted" | "invited";

/** The filters the Events / My-Events tabs map onto GET /events?filter=… */
export type EventFilter =
  "upcoming" | "going" | "hosting" | "waitlisted" | "past" | "saved";

// ── Recurring series (MSG-10) ───────────────────────────────────────────────
// A deliberately minimal repeat rule — no RFC5545/RRULE engine. The backend
// generates one independent, fully RSVPable/editable/cancelable `Event` row
// per occurrence up front (capped at 52) rather than lazily via a generation
// job — see `EventSeries` (backend) and `RecurrenceStep` (FE).

export type RecurrenceCadence = "weekly" | "biweekly" | "monthly";
export type RecurrenceEndType = "count" | "date";

/** The repeat rule sent on create — mirrors the backend's `RecurrenceDto`. */
export interface RecurrenceInput {
  cadence: RecurrenceCadence;
  endType: RecurrenceEndType;
  /** Required when `endType === "count"`. */
  endCount?: number;
  /** Required when `endType === "date"`. ISO 8601. */
  endUntil?: string;
}

/** One event's own position + cadence within its series — rides on every
 *  card/detail the backend returns (`EventSummary.series`, backend). */
export interface EventSeriesDTO {
  id: string;
  cadence: RecurrenceCadence;
  /** This event's own 0-based position within the series. */
  index: number;
  /** The series' TOTAL generated occurrences (not "remaining"). */
  occurrenceCount: number;
}

/** Edit/cancel/RSVP-cancel scope for a recurring occurrence — `"this"` (the
 *  default, omitted from the query string) touches only this occurrence;
 *  `"future"` also applies to every later occurrence in its series. See
 *  `SeriesScopeQuery` (backend). */
export type SeriesScope = "this" | "future";

/**
 * The community a gathering is hosted with, as the event page shows it
 * ("with Queer Runners Lisboa"). Backend `EventDetail.community`.
 *
 * Contract: for a `private` community, the server sends `null` here, and in
 * `communityId`/`communitySlug`, to any viewer who is neither on that
 * community's roster nor one of the gathering's organizers, even when the
 * gathering itself is Public. A private community's existence is withheld
 * everywhere else, and the slug alone would give it away. The page also hides a
 * private community from non-members, but only as a second line: anything in
 * the response is readable by the viewer.
 */
export interface EventCommunityDTO {
  slug: string;
  name: string;
  accessTier: AccessTier;
  /** Resolved avatar URL, null when the community has none. Absent from an
   *  older server; either way the card falls back to the community icon. */
  avatarImageUrl?: string | null;
  /** Community or book club. Absent from a server that does not send it, so
   *  `resolveEventCommunityKind` falls back to the viewer's memberships. */
  kind?: CommunityKind;
}

/** The lead community a card names ("With Queer Runners Lisboa"), carried on
 *  every summary the server returns: list, search, community lane and detail.
 *  Backend `EventSummary.hostingCommunity`. Its `id` is what the hidden event
 *  communities list keys on. */
export interface EventHostingCommunityDTO {
  id: string;
  slug: string;
  name: string;
}

export interface EventHostDTO {
  slug: string;
  firstName: string;
  lastName: string;
  avatarUrl?: string | null;
}

/** A card as returned by GET /events (list) — the thin listing shape. */
export interface EventCardDTO {
  slug: string;
  title: string;
  /** ISO 8601 start timestamp. */
  startAt: string;
  endAt?: string;
  timezone?: string;
  venue?: string;
  neighbourhood?: string;
  isOnline?: boolean;
  /** The video link for an online gathering. Present on the DETAIL only, and
   *  only for an organiser or a confirmed attendee — the backend gates it on
   *  exactly the same rule as the street address (PRD-182). Never populated on
   *  a list card. */
  onlineUrl?: string;
  visibility?: EventVisibility;
  /** The gathering's lifecycle state. `"cancelled"` matters on every surface
   *  that can still show a member a gathering they had a stake in: the
   *  discovery/browse lists filter cancelled rows out server-side, but "going",
   *  "saved", "hosting" and "past" deliberately keep them so the member is told
   *  rather than left with a row that quietly disappeared (PRD-181). */
  status?: EventStatus;
  coverImageUrl?: string | null;
  /** Org / category label shown on the card ("QueerPulse", "Community", …). */
  org?: string;
  /** Legacy display label, only ever set by the demo registry. Live mode
   *  leaves it absent and resolves `eventType` through the catalog instead. */
  type?: string;
  /** The gathering's FORMAT: a curated catalog key ("supper-club"), or the
   *  host's own words when they picked "something else", or `null` when
   *  nothing was ever set. Never a display string: run it through
   *  `formatLabel` (gatheringCatalog.ts) before showing it. */
  eventType?: string | null;
  /** The gathering's FAMILY, or `null` when nobody has classified it. The
   *  browse board's primary facet, and what the detail page's conditional
   *  modules gate on. Backend `EventSummary.gatheringFamily`. */
  gatheringFamily?: GatheringFamily | null;
  /** The answers to this family's one or two questions, already stripped
   *  server-side to the keys the family allows. `null` when the host answered
   *  none. Backend `EventSummary.formatDetails`. */
  formatDetails?: FormatDetails | null;
  /** The host's free-text door price (LOC-18): "5 to 15 EUR sliding scale",
   *  "pay what you can at the door". DISPLAY ONLY. This platform takes no
   *  payment, so nothing that renders it may promise a charge or a ticket. */
  cost?: string | null;
  /** Whether `cost` reads as free (or was never set). Derived server-side by
   *  the same rule the `cost=free` browse filter uses, so a "Free" chip can
   *  never disagree with the filter that produced the card. */
  isFree?: boolean;
  /** Up to three theme keys the host pinned to the card. Typed as plain
   *  strings because the adapter narrows them against the vocabulary on the
   *  way in. Empty when the host picked none. */
  themes?: string[];
  /** How the gathering is paid for: `free`, `pay-what-you-can` or `fixed`, or
   *  `null` for a gathering written before the field existed. DISPLAY ONLY,
   *  exactly like `cost`. Narrowed by the adapter. */
  costKind?: string | null;
  /** Seats the going RSVPs actually occupy: one per going member plus every
   *  declared extra guest (LOC-07). This, never `goingCount`, is the number
   *  capacity is measured against.
   *
   *  `null` on a list card or a detail whose host turned "Show attendee
   *  count" off, for every viewer who is not an organiser (host or co-host;
   *  backend `withholdHiddenAttendeeCounts`). Read null exactly like absent:
   *  the card shows neither a "spots left" line nor any figure. */
  seatsTaken?: number | null;
  /** True when the gathering is at capacity (`seatsTaken >= capacity`).
   *  Sent even when the tallies are withheld. */
  isFull?: boolean;
  host?: EventHostDTO;
  capacity?: number;
  /** Members holding a "going" RSVP. `null` under the same rule as
   *  `seatsTaken`: the card renders no count line at all. */
  goingCount?: number | null;
  /** Members on the waitlist. The detail sends `null` under the same rule as
   *  `seatsTaken`; read it like absent. */
  waitlistCount?: number | null;
  spotsLeft?: number;
  ticketed?: boolean;
  price?: string;
  /** The viewer's own RSVP state on this event, if any. */
  myRsvp?: RsvpStatus | null;
  /** Whether the viewer has bookmarked ("saved") this event. Present on every
   *  summary/detail the backend returns (batch-computed server-side). */
  isBookmarked?: boolean;
  /** The recurring series this event belongs to, or `null`/absent for a
   *  standalone event. Rides on every summary/card (MSG-10), not just the
   *  detail view. */
  series?: EventSeriesDTO | null;
  /** The business that runs this gathering, apart from its venue. `null`
   *  when unset, or when the listing is no longer live. Absent from an
   *  older server. */
  runByListing?: RunByListingView | null;
  /** The lead community this gathering is hosted with. `null` when there is
   *  no lead community, and also when the lead is a private community the
   *  viewer may not see (neither an organiser nor on its roster): the server
   *  withholds it under the rule on `EventCommunityDTO`, and sends
   *  `communityId` as `null` too. Absent from an older server, which reads
   *  as none. */
  hostingCommunity?: EventHostingCommunityDTO | null;
  /** True when at least one accepted guest community co-hosts this
   *  gathering with the lead. Backend `EventSummary.isCoHosted`. Absent from
   *  an older server, which reads as false. */
  isCoHosted?: boolean;
}

export interface EventsPage {
  items: EventCardDTO[];
  total: number;
  page: number;
  pageSize: number;
  /** The browse board's availability counts. Sent only when the request
   *  asked for them (`withFacets`), and on the first page only. */
  facets?: EventBrowseFacetsDTO;
}

/** The date chips a `when` facet counts, every preset but "Any time". */
export type EventWhenFacetKey = "today" | "weekend" | "week" | "month";

/** Each date chip's window, the `from`/`to` that chip itself would send. */
export type EventWhenWindows = Record<
  EventWhenFacetKey,
  { from: string; to: string }
>;

/** One filter group's counts. `all` is the distinct number of events with
 *  this group lifted, which is what its "Any" option yields. The server
 *  counts it directly, since date windows overlap. */
export interface EventFacetGroupDTO<Option extends string = string> {
  options: Partial<Record<Option, number>>;
  all: number;
}

/**
 * Backend `EventBrowseFacets`: per option, how many events picking it would
 * give, counted with that option's own group lifted and every other filter
 * plus the search applied. `family` and `cost` carry every option. `hood`
 * and `type` are keyed by the LOWERCASED stored value and list only the
 * values some event carries, so a missing key there is a 0. `when` carries
 * the windows the request sent, so a missing key there was not counted.
 */
export interface EventBrowseFacetsDTO {
  family: EventFacetGroupDTO<GatheringFamily>;
  when: EventFacetGroupDTO<EventWhenFacetKey>;
  hood: EventFacetGroupDTO;
  type: EventFacetGroupDTO;
  cost: EventFacetGroupDTO<"free" | "paid">;
}

/** Full event detail from GET /events/:slug. */
/** The three answers a gathering can give to an accessibility question. The
 *  SAME vocabulary a business listing uses, deliberately: someone who uses a
 *  wheelchair should read the same six facts in the same three-valued language
 *  on a Tuesday supper club as on a bar's page, and "nobody has said" has to
 *  stay a different answer from "no". See
 *  `features/marketing/listBusiness/listingAccessibility.data.ts`. */
export type EventAccessibilityAnswer = "yes" | "no" | "unknown";

/** A complete six-question answer map, keyed by the canonical question slugs. */
export type EventAccessibilityAnswers = Record<
  string,
  EventAccessibilityAnswer
>;

/** What the wizard and the edit flow send: a partial answer map (the server
 *  fills the rest with a real `unknown`) plus the host's free-text note. */
export interface EventAccessibilityInput {
  answers?: Partial<EventAccessibilityAnswers>;
  note?: string;
}

/** One announcement a host or co-host sent to everyone coming (LOC-06).
 *  Delivered in-app and by push. This platform sends no email, so nothing
 *  rendering these may describe one. */
export interface EventAnnouncementDTO {
  id: string;
  body: string;
  /** ISO 8601. */
  createdAt: string;
  author: EventHostDTO | null;
  /** How many members the fan-out reached at send time. `null` on the
   *  detail's copy when the host hid the attendee count from this viewer:
   *  render no figure for it. */
  recipientCount: number | null;
}

export interface EventDetailDTO extends EventCardDTO {
  /** Both tallies arrive as `null` when the host hid the attendee count and
   *  the viewer is not an organiser (backend `EventDetail`). An organiser,
   *  co-hosts included, always gets numbers. `detailToGathering`'s
   *  `hideCount` keeps the page's copy aligned with the same flag. */
  goingCount?: number | null;
  seatsTaken?: number | null;
  description?: string;
  language?: string | null;
  guidelines?: string;
  /** The street address, or `null` when the viewer has not earned it (LOC-04).
   *  The backend discloses it only to an organiser or someone holding a
   *  confirmed "going" RSVP, so an absent value is a real state the UI must
   *  say out loud rather than render as an empty line. */
  address?: string | null;
  /** The host's arrival directions, gated exactly like `address`. */
  arrivalNotes?: string | null;
  /** Which of the two the viewer is holding: `"venue"` (name + neighbourhood
   *  only) or `"exact"` (the door). */
  locationPrecision?: "venue" | "exact";
  /** The gathering's six accessibility answers, always a complete map. */
  accessibilityAnswers?: EventAccessibilityAnswers;
  /** The host's free-text access note, or "" when they wrote none. */
  accessibilityNote?: string;
  /** Announcements the organisers have sent, newest first. Empty for a viewer
   *  with no stake in the gathering. */
  announcements?: EventAnnouncementDTO[];
  /** Sliding-scale / ticket tiers, if the event is ticketed. */
  tiers?: { name: string; desc?: string; price: string }[];
  /** True when the viewer is the host or a cohost (organizer-only actions). */
  isOrganizer?: boolean;
  /** The viewer's own RSVP standing on this event, so the in-event RSVP control
   *  can render "you're going" on load. `null` (or a `cancelled` row) means no
   *  active RSVP. Backend `EventDetail.myRsvpStatus`. */
  myRsvpStatus?: "going" | "maybe" | "waitlisted" | "cancelled" | null;
  /** The viewer's place in the waitlist queue, when they're waitlisted.
   *  Backend `EventDetail.myWaitlistPosition`. */
  myWaitlistPosition?: number | null;
  /** True when the event is at capacity — drives the "Join the waitlist"
   *  affordance. Backend `EventSummary.isFull`. */
  isFull?: boolean;
  /** The community this gathering is filed to, or `null` for none. Orthogonal
   *  to `visibility`: a `members` (Public) gathering can be filed to a
   *  community too; only the `community` tier requires one. Settable at creation
   *  and changeable afterwards via the edit modal's community picker (PATCH
   *  `/events/:slug` with `communitySlug`, see `UpdateEventDto` below) — the
   *  edit modal also uses this to decide whether the "Community members"
   *  audience-scope tier stays offered. */
  communityId?: string | null;
  /** Slug counterpart of `communityId`. */
  communitySlug?: string | null;
  /** The hosting community's display fields, for the event page. Same
   *  community as `communitySlug`, withheld under the rule on
   *  `EventCommunityDTO`. Absent from an older server, which simply shows no
   *  community on the page. */
  community?: EventCommunityDTO | null;
  /** The communities hosting with the lead, accepted rows only. A private
   *  guest is withheld per viewer under the rule `community` follows.
   *  Absent from an older server, which reads as none. */
  guestCommunities?: EventGuestCommunityDTO[];
  /** The directory listing this gathering's venue is linked to, or `null`/
   *  absent for a free-text venue. Settable via the venue picker (PATCH
   *  `/events/:slug` with `listingId`, see `UpdateEventDto` below). */
  listingId?: string | null;
  /** The linked listing's display name + public slug, when `listingId` is
   *  set and the listing is still live. `null` otherwise. The frontend builds
   *  the `/local/directory/:slug` link itself via `businessPath()`.
   *  `latitude`/`longitude` are the listing's public point, null when it has
   *  none, and absent from an older server. */
  venueListing?: {
    slug: string;
    name: string;
    latitude?: number | null;
    longitude?: number | null;
    /** The listing's public directory street address, sent to every reader.
     *  Null when the listing's public page would not show one, and absent
     *  from an older server. */
    address?: string | null;
  } | null;
  /** The event's accepted co-hosts (never pending invites — those live under
   *  `event-cohost-invites`). Rides free on `GET /events/:slug` (backend
   *  `EventDetail.cohosts`), so the manage dashboard's cohost roster never
   *  needs a second request. */
  cohosts?: EventHostDTO[];
  /** The viewer's own RSVP details ("Anything we should know?"), or `null`
   *  when they have no active RSVP. Backend `EventDetail.myRsvpDetails`. */
  myRsvpDetails?: RsvpDetailsDTO | null;
  /** Manage-dashboard "Show attendee count" toggle. Detail-only — see
   *  `detailToGathering`'s use of it to hide the numeric "spots" copy from a
   *  non-organizer viewer. */
  showAttendeeCount?: boolean;
  /** Manage-dashboard "Allow waitlist" toggle. Detail-only — read by
   *  `SettingsTab` to seed the toggle's starting state. */
  allowWaitlist?: boolean;
  /** MSG-12 — a small pre-RSVP "who else is going" preview (backend
   *  `EventDetail.goingAttendeesPreview`), earliest RSVP first, capped at 8.
   *  Empty when the host has `showAttendeeCount` off and the viewer isn't the
   *  organizer, or nobody's going yet — never a client-side-only filter, the
   *  backend already excludes blocked members in either direction. */
  goingAttendeesPreview?: EventHostDTO[];
  /** The filtered total behind `goingAttendeesPreview` — NOT `goingCount`
   *  (that's the raw, unfiltered "N going" spots number). Drives the FE's
   *  "+N more" line. Backend `EventDetail.goingAttendeesPreviewTotal`. */
  goingAttendeesPreviewTotal?: number;
  /** ISO 8601 — when the gathering was last edited. Drives the manage
   *  dashboard's "last edited N days ago" line, which used to read a mock
   *  constant on every real gathering (PRD-191). */
  updatedAt?: string;
  // ── Care and access (Create Gathering v2) ──────────────────────────────
  // Loose wire types on purpose: `detailToGathering` narrows every one of
  // these against `gatheringExtras.ts`, so an unknown key from a newer
  // backend is dropped before it can reach a render.
  /** Heads-up notes about what the gathering contains. */
  contentNotes?: string[];
  /** The host's house rules, or `null` when they wrote none. */
  houseRules?: string | null;
  /** When RSVPs close relative to the start, or `null` for no cutoff. */
  rsvpCutoff?: string | null;
  /** ISO 8601: the instant RSVPs close, or `null` with no cutoff. */
  rsvpClosesAt?: string | null;
  /** Which optional questions the RSVP details form asks. */
  rsvpQuestions?: Partial<RsvpQuestions> | null;
  /** The host's own extra RSVP question, or `null`. */
  customRsvpQuestion?: string | null;
  // ── How guests pay the host (display only) ─────────────────────────────
  // Detail only: no card or summary carries these. Both arrive as `null` for
  // a free gathering. QueerPulse takes no money, so nothing rendering them may
  // promise a charge, a refund or a ticket.
  /** An `https:` page where guests pay the host (Revolut, PayPal, Ko-fi). */
  paymentUrl?: string | null;
  /** The host's own words on how to pay, up to 500 characters. */
  paymentInstructions?: string | null;
  /** An `https:` page on another site where guests RSVP (Shotgun,
   *  Eventbrite), or `null` for none. While it is set the server stores the
   *  capacity as `null`. DISPLAY ONLY. Detail only. */
  externalRsvpUrl?: string | null;
  /** Pulse Live. `null` while the feature is off; absent from an older server. Detail only. */
  quizshow?: QuizshowEventDetail | null;
}

/** The attendee's answer to "Who can see you're going?" (PRD-414): `everyone`
 *  (or unset) lists them to every member who can read the guest list,
 *  `connections` to their accepted connections, `justMe` to the organisers
 *  only. Organisers always see every attendee and all their notes. */
export type RsvpDetailsVisibility = "everyone" | "connections" | "justMe";

/** The self-service fields `RsvpDetailsModal` reads/writes. */
export interface RsvpDetailsDTO {
  guestCount: number;
  accessNeeds: string | null;
  dietaryNeeds: string | null;
  visibility: RsvpDetailsVisibility | null;
  /** The pronouns the attendee gave for this gathering, or `null`. Asked only
   *  when the host switched the pronouns question on. Optional so a response
   *  from before the field existed still types. */
  pronouns?: string | null;
  /** The attendee's answer to the host's own RSVP question, or `null`. */
  customAnswer?: string | null;
}

/** PATCH /events/:slug/rsvp/details: every field optional (partial edit).
 *  The two free-text answers go in as plain strings, mirroring the backend's
 *  `UpdateRsvpDetailsDto` (`pronouns` up to 60 characters, `customAnswer` up
 *  to 500). */
export type UpdateRsvpDetailsDto = Partial<
  Omit<RsvpDetailsDTO, "pronouns" | "customAnswer">
> & {
  pronouns?: string;
  customAnswer?: string;
};

export interface AttendeeDTO {
  slug: string;
  firstName: string;
  lastName: string;
  /** The pronouns the attendee gave on their RSVP. ORGANISERS ONLY. */
  pronouns?: string | null;
  avatarUrl?: string | null;
  status: RsvpStatus;
  /** ISO 8601 timestamp the RSVP / waitlist join happened. */
  rsvpAt?: string;
  /** Waitlist rank, when status is "waitlisted". */
  waitlistPosition?: number;
  /** When a host or co-host marked this attendee as arrived, or `null`
   *  (LOC-03). ORGANISERS ONLY: the backend sends `null` to every other
   *  reader of a guest list. ISO 8601. */
  checkedInAt?: string | null;
  /**
   * ── ATTENDEE PII, ORGANISERS ONLY (LOC-07) ──────────────────────────────
   * What the attendee typed into "Anything we should know?". Present only for
   * the host and co-hosts, who always receive every answer whatever the
   * attendee picked for "Who can see you're going?" (PRD-415).
   */
  guestCount?: number;
  accessNeeds?: string | null;
  dietaryNeeds?: string | null;
  /** The attendee's answer to the host's own RSVP question. Organisers only. */
  customAnswer?: string | null;
  /** The attendee's answer to "Who can see you're going?" (PRD-414), echoed so
   *  the host's UI can mark a member who asked to be listed to the organisers
   *  only. Organisers only. */
  detailsVisibility?: string | null;
  /** The member whose RSVP invite brought this attendee, or `null` when they
   *  came on their own. ORGANISERS ONLY: absent for every other reader. */
  invitedBy?: EventHostDTO | null;
}

/** GET /events/:slug/attendees?status=&page= — one RSVP status's own
 *  paginated page. `total` is that status's own count (going-count or
 *  waitlist-count, depending on `status`); `capacity` rides along so the
 *  manage dashboard's "N of capacity spots filled" bar needs no second call. */
export interface AttendeesPageDTO {
  items: AttendeeDTO[];
  total: number;
  page: number;
  pageSize: number;
  capacity?: number | null;
  /** Members holding a "going" RSVP, whichever status page was requested. */
  goingCount?: number;
  /** Seats those RSVPs occupy: going members plus their declared guests. The
   *  number to compare against `capacity` (LOC-07). */
  seatsTaken?: number;
  /** Members on the waitlist, whichever status page was requested. */
  waitlistCount?: number;
  /**
   * How many going members have been checked in at the door (LOC-03).
   *
   * `null` means NO LONGER RECORDED: the platform clears a gathering's
   * per-person check-in records 30 days after it ends, so past that window a
   * count cannot be stated. `0` keeps its literal meaning of nobody arrived.
   * Telling those two apart is the whole point of the nullable type, so never
   * coalesce the null to a number.
   *
   * Always `0` for a viewer who is not an organiser: they never see check-in
   * state, and "no longer recorded" would be the wrong explanation for someone
   * who was never entitled to the number.
   */
  checkedInCount?: number | null;
}

// ── Create / update payloads ────────────────────────────────────────────────

export interface CreateEventDto {
  title: string;
  description: string;
  /** ISO 8601. */
  startAt: string;
  endAt?: string;
  timezone: string;
  venue?: string;
  isOnline?: boolean;
  onlineUrl?: string;
  capacity?: number;
  visibility?: EventVisibility;
  status?: EventStatus;
  coverImageUrl?: string;
  /** Attach the gathering to one of the organiser's communities. Omitted (or
   *  undefined) keeps it a public/global gathering, as before. */
  communitySlug?: string;
  /** Link the venue to a real directory listing (its uuid). Omitted keeps a
   *  plain free-text `venue`, as before. */
  listingId?: string;
  /** "Run by one of your businesses": a listing uuid the host owns or
   *  co-manages. Omitted means none. */
  runByListingId?: string;
  /** Manage-dashboard "Options" toggles (`SettingsTab`). Omitted keeps the
   *  backend default (`true` — unlimited waitlist, counts shown). */
  allowWaitlist?: boolean;
  showAttendeeCount?: boolean;
  // ── Where it actually is, and what kind it is (LOC-04) ───────────────────
  // The wizard has always asked for these. Until the columns existed they were
  // collected and dropped, which meant a host pledged that their accessibility
  // answers were accurate about data the platform deleted a second later.
  /** The street address. The server discloses it only to organisers and
   *  confirmed attendees, so a house party can be listed at all. */
  address?: string | null;
  /** Arrival directions: "through the courtyard, second door, ring twice". */
  arrivalNotes?: string | null;
  /** The Lisbon neighbourhood the host picked. Public: it is what makes a
   *  gathering findable, and what the browse filter narrows on. */
  neighbourhood?: string | null;
  /** "PT / EN bilingual", "Portuguese only", … */
  language?: string | null;
  /** The gathering's format: a curated catalog key ("supper-club"), or the
   *  host's own words (1 to 80 characters) when they picked "something else". */
  eventType?: string | null;
  /** The gathering's family. `null` on PATCH un-classifies it; absent leaves
   *  it alone. */
  gatheringFamily?: GatheringFamily | null;
  /** The answers to this family's one or two questions. Omitted when the host
   *  answered none, so an untouched wizard sends no key at all. The server
   *  strips whatever the effective family does not allow. */
  formatDetails?: FormatDetails | null;
  /** The six accessibility answers plus the host's note. */
  accessibility?: EventAccessibilityInput;
  /** Free-text door price (LOC-18). DISPLAY ONLY: there is no payment
   *  integration, so nothing about this field may promise a charge. */
  cost?: string | null;
  // ── Care and access (Create Gathering v2) ──────────────────────────────
  // Validated server-side against `gathering-extras.ts`. On create every one
  // of these is written onto every occurrence of a series; on PATCH the two
  // arrays replace wholesale and `rsvpQuestions` merges key by key.
  /** Up to three unique theme keys. */
  themes?: GatheringThemeKey[];
  /** Unique content-note keys. */
  contentNotes?: ContentNoteKey[];
  /** Up to 160 characters. Blank is stored as `null`. */
  houseRules?: string | null;
  /** `"free"` makes the server store `cost` as `null`. */
  costKind?: CostKind | null;
  /** How guests pay the host, DISPLAY ONLY. An `https:` URL up to 500
   *  characters. On PATCH, absent leaves it alone and `null` clears it. Sent
   *  as `null` for a free gathering. */
  paymentUrl?: string | null;
  /** The host's own payment instructions, up to 500 characters. Same
   *  absent/`null` rule as `paymentUrl`. */
  paymentInstructions?: string | null;
  /** Where guests RSVP on another site, DISPLAY ONLY. An `https:` URL up to
   *  500 characters. On PATCH, absent leaves it alone and `null` clears it.
   *  While the stored link is set, the server stores the capacity as `null`. */
  externalRsvpUrl?: string | null;
  rsvpCutoff?: RsvpCutoff | null;
  /** Any subset; a missing key is `false` on create and unchanged on PATCH. */
  rsvpQuestions?: Partial<RsvpQuestions>;
  /** Up to 120 characters. Blank is stored as `null`. */
  customRsvpQuestion?: string | null;
  /** Optional repeat rule (MSG-10) — see `RecurrenceInput`'s doc. CREATE-only:
   *  `UpdateEventDto` never carries this (converting an existing standalone
   *  gathering into a series after the fact is out of scope). */
  recurrence?: RecurrenceInput;
}

/** PATCH /events/:slug — every field optional. `communitySlug`/`listingId`
 *  additionally accept `null` (on top of `CreateEventDto`'s
 *  string-or-omitted), so the edit modal can explicitly CLEAR a gathering's
 *  community / unlink its venue from a listing — create-time has no such
 *  concept; omitting the field there just means "none". */
export type UpdateEventDto = Partial<
  Omit<
    CreateEventDto,
    | "communitySlug"
    | "listingId"
    | "runByListingId"
    | "recurrence"
    | "endAt"
    | "capacity"
  >
> & {
  communitySlug?: string | null;
  listingId?: string | null;
  /** Absent leaves the link as it is; `null` clears it. */
  runByListingId?: string | null;
  /** `null` explicitly CLEARS a gathering's stated end, the way the edit
   *  modal's end field does when a host empties it (`buildEditPatch`). The
   *  backend reads `dto.endAt !== undefined` as "change it" and stores `null`
   *  for a falsy value; `@IsOptional()` on its own DTO lets the null through
   *  untouched. Create-time has no such concept, so `CreateEventDto.endAt` is
   *  string-or-omitted. */
  endAt?: string | null;
  /** `null` explicitly LIFTS a gathering's limit, the way the edit modal's
   *  capacity stepper does when a host empties it (`buildEditPatch`). The
   *  backend stores `dto.capacity ?? null` whenever the key is present, and
   *  promotes the waitlist when a published gathering's capacity grows.
   *  Create-time omits the key for no limit, so `CreateEventDto.capacity` is
   *  number-or-omitted. */
  capacity?: number | null;
};

// ── Raw calls (one per endpoint) ────────────────────────────────────────────

/**
 * The discovery axes `GET /events` narrows on in SQL (LOC-17).
 *
 * Every one of these used to be a client-side pass over whatever pages had
 * already loaded, so "what is on this Friday near Arroios" under-reported
 * until the member had scrolled the entire feed. Applied server-side they
 * survive pagination and the counts are honest.
 *
 * Lisbon is the only city this product serves, so `hood` is a neighbourhood.
 */
export interface EventBrowseFilters {
  /** Inclusive lower bound on the start, ISO 8601. */
  from?: string;
  /** Inclusive upper bound on the start, ISO 8601. */
  to?: string;
  /** A Lisbon neighbourhood, matched case-insensitively. */
  hood?: string;
  /** A gathering family: the board's primary facet. Exact match, since this
   *  is a closed vocabulary the client sends verbatim. */
  family?: GatheringFamily;
  /** A gathering format key ("supper-club"), matched case-insensitively. */
  type?: string;
  /** Free text over title, venue, neighbourhood and description. */
  q?: string;
  /** `free` or `paid` — three-state by omission, because "the host has not
   *  said" is a real answer and must not be sorted into either bucket. */
  cost?: "free" | "paid";
}

export async function getEvents(
  params: {
    filter?: EventFilter;
    page?: number;
    /** Narrows `filter: "upcoming"` to one host's other gatherings —
     *  `GatheringRecapPage`'s "more from this host" CTA. Ignored by every
     *  other filter (see `ListEventsQuery`, backend). */
    hostSlug?: string;
    /** Pairs with `hostSlug` — drops one event out of its own results. */
    excludeSlug?: string;
    /** Keeps events from the viewer's hidden communities in the results.
     *  Honoured on `filter: "upcoming"` only; the mention picker and the
     *  create wizard's clash notes send it so every event stays nameable. */
    includeHidden?: boolean;
    /** The browse board's counts: asks `filter: "upcoming"` for its page
     *  envelope with `facets`, each date chip counted over the window given
     *  here. Every other caller leaves it off and reads the bare list. */
    withFacets?: { whenWindows: EventWhenWindows };
  } & EventBrowseFilters = {},
): Promise<EventsPage> {
  const q = new URLSearchParams();
  if (params.filter) q.set("filter", params.filter);
  if (params.page) q.set("page", String(params.page));
  if (params.hostSlug) q.set("hostSlug", params.hostSlug);
  if (params.excludeSlug) q.set("excludeSlug", params.excludeSlug);
  if (params.from) q.set("from", params.from);
  if (params.to) q.set("to", params.to);
  if (params.hood) q.set("hood", params.hood);
  if (params.family) q.set("family", params.family);
  if (params.type) q.set("type", params.type);
  if (params.q) q.set("q", params.q);
  if (params.cost) q.set("cost", params.cost);
  if (params.includeHidden) q.set("includeHidden", "true");
  if (params.withFacets) {
    q.set("facets", "true");
    for (const [key, window] of Object.entries(params.withFacets.whenWindows)) {
      q.append("whenWindow", `${key},${window.from},${window.to}`);
    }
  }
  const qs = q.toString();
  const res = await apiGet<EventCardDTO[] | EventsPage>(
    `/events${qs ? `?${qs}` : ""}`,
  );
  // `toItemsPage` keeps the four envelope fields only, so the counts are
  // carried past it. A bare array (an older server) has none.
  const facets = Array.isArray(res) ? undefined : res?.facets;
  return { ...toItemsPage(res), ...(facets ? { facets } : {}) };
}

export const getEvent = (
  slug: string,
  viewAs?: GuestPreviewRole,
  target: EventApiTarget = "member",
) =>
  apiGet<EventDetailDTO>(
    eventApiPath(target, slug, viewAs ? `?viewAs=${viewAs}` : ""),
  );

/** The create answers with the first occurrence's detail plus
 *  `occurrenceSlugs`: every saved occurrence's slug in series order, and
 *  `[slug]` for a single gathering. Optional, so a response from an older
 *  backend still reads. */
export const createEvent = (
  dto: CreateEventDto,
  target: EventApiTarget = "member",
) =>
  apiPost<EventDetailDTO & { occurrenceSlugs?: string[] }>(
    target === "member" ? "/events" : "/admin/music-events",
    target === "member"
      ? dto
      : { ...toHouseEventBody(dto), gatheringFamily: "music" },
  );

/** The edit answers with the detail plus `notifiedCount`: how many distinct
 *  people this edit notified. Optional, so an older backend still reads. */
export type UpdatedEventDetailDTO = EventDetailDTO & { notifiedCount?: number };

/** `scope` (MSG-10) — `"future"` also applies to every later occurrence in
 *  this event's series (never its own `startAt`/`endAt`); omitted (or
 *  `"this"`) touches only this occurrence. See `SeriesScope`'s doc. */
export const updateEvent = (
  slug: string,
  dto: UpdateEventDto,
  scope?: SeriesScope,
  target: EventApiTarget = "member",
) =>
  apiPatch<UpdatedEventDetailDTO>(
    eventApiPath(target, slug, scope ? `?scope=${scope}` : ""),
    target === "member" ? dto : toHouseEventBody(dto),
  );

/** `scope` (MSG-10) — `"future"` also cancels every later, not-yet-cancelled
 *  occurrence in this event's series; omitted (or `"this"`) cancels only
 *  this occurrence. See `SeriesScope`'s doc. */
export const cancelEvent = (
  slug: string,
  scope?: SeriesScope,
  target: EventApiTarget = "member",
) =>
  apiPost<{ ok: true }>(
    eventApiPath(target, slug, `/cancel${scope ? `?scope=${scope}` : ""}`),
  );

/**
 * A HARD delete: the event row goes, and with it every RSVP, photo and
 * announcement hanging off it, and nobody is told.
 *
 * `cancelEvent` above is the other trade and the one to reach for first. It
 * keeps the gathering on the board marked cancelled and notifies everyone
 * holding a seat or an invite, so the evening leaves people's plans with an
 * explanation attached. The server enforces that ordering: 409 while a still
 * published event has live RSVPs or pending invites, and the fix is to cancel
 * and then delete. It answers 403 to a co-host, who may cancel a gathering and
 * may not delete one, and 404 to an unknown slug.
 *
 * No `SeriesScope`: a delete only ever takes this one occurrence.
 */
export const deleteEvent = (slug: string) =>
  apiDelete<{ ok: true }>(`/events/${slug}`);

export type AttendeeArrival = "arrived" | "expected";

export const getAttendees = (
  slug: string,
  status: "going" | "waitlisted",
  page?: number,
  filters: { arrival?: AttendeeArrival; q?: string } = {},
  target: EventApiTarget = "member",
) => {
  const q = new URLSearchParams({ status });
  if (page) q.set("page", String(page));
  if (filters.arrival) q.set("arrival", filters.arrival);
  if (filters.q) q.set("q", filters.q);
  return apiGet<AttendeesPageDTO>(
    eventApiPath(target, slug, `/attendees?${q.toString()}`),
  );
};

/**
 * The organiser's door list as a CSV body (PRD-190).
 *
 * NOT paginated, unlike `getAttendees` above: a door list missing its second
 * half is not a door list. The server caps it and formula-guards every cell
 * (attendee free text lands in a spreadsheet), so the client's only job is to
 * hand the body to the browser as a file.
 *
 * `apiGetText`, not `apiGet` — the body is `text/csv`, and the JSON client
 * would reject it as a malformed response.
 */
export const getAttendeesCsv = (
  slug: string,
  target: EventApiTarget = "member",
) => apiGetText(eventApiPath(target, slug, "/attendees.csv"));

export const rsvpEvent = (slug: string, status: "going" | "maybe") =>
  apiPost<{ status: RsvpStatus }>(`/events/${slug}/rsvp`, { status });

/** `scope` (MSG-10) — `"future"` also cancels the caller's own RSVP on every
 *  later occurrence in this event's series; omitted (or `"this"`) cancels
 *  only this occurrence's RSVP. See `SeriesScope`'s doc. */
export const unrsvpEvent = (slug: string, scope?: SeriesScope) =>
  apiDelete<{ ok: true }>(
    `/events/${slug}/rsvp${scope ? `?scope=${scope}` : ""}`,
  );

/** PATCH /events/:slug/rsvp/details — the caller's own RSVP ("Anything we
 *  should know?"). 404s when the caller has no active RSVP to the event. */
export const updateRsvpDetails = (slug: string, dto: UpdateRsvpDetailsDto) =>
  apiPatch<RsvpDetailsDTO>(`/events/${slug}/rsvp/details`, dto);

/** POST /events/:slug/bookmark — save the event (idempotent). */
export const bookmarkEvent = (slug: string) =>
  apiPost<{ bookmarked: true }>(`/events/${slug}/bookmark`);

/** DELETE /events/:slug/bookmark — remove the bookmark (idempotent). */
export const unbookmarkEvent = (slug: string) =>
  apiDelete<{ bookmarked: false }>(`/events/${slug}/bookmark`);

export const removeCohost = (
  slug: string,
  cohostSlug: string,
  target: EventApiTarget = "member",
) =>
  apiDelete<{ ok: true }>(eventApiPath(target, slug, `/cohosts/${cohostSlug}`));

/** DELETE /events/:slug/attendees/:memberSlug — host/co-host removes a
 *  going/maybe/waitlisted attendee. Idempotent. */
export const removeAttendee = (
  slug: string,
  memberSlug: string,
  target: EventApiTarget = "member",
) =>
  apiDelete<{ ok: true }>(
    eventApiPath(target, slug, `/attendees/${memberSlug}`),
  );

/** POST /events/:slug/waitlist/:memberSlug/promote — host/co-host manually
 *  promotes one waitlisted member to going, out of FIFO order. */
export const promoteAttendee = (
  slug: string,
  memberSlug: string,
  target: EventApiTarget = "member",
) =>
  apiPost<{ ok: true }>(
    eventApiPath(target, slug, `/waitlist/${memberSlug}/promote`),
  );

/** Host invites members to an event. `slugs` is capped at 100 by the backend.
 *  `alreadyInvited` lists the slugs that already held an invite. */
export const inviteToEvent = (
  slug: string,
  slugs: string[],
  target: EventApiTarget = "member",
) =>
  apiPost<{ created: number; alreadyInvited: string[] }>(
    eventApiPath(target, slug, "/invites"),
    { slugs: slugs.slice(0, 100) },
  );

/** The details an invitee gives when they accept, the same answers the RSVP
 *  details form asks for. */
export interface AcceptInviteDetailsDto {
  visibility: RsvpDetailsVisibility;
  accessNeeds?: string;
  dietaryNeeds?: string;
  pronouns?: string;
  customAnswer?: string;
}

/** PATCH /event-invites/:id result. `rsvp` is the RSVP an accept wrote, or
 *  `null` after a decline. */
export interface RespondInviteResultDTO {
  id: string;
  status: EventInviteStatus;
  rsvp: {
    status: "going" | "maybe" | "waitlisted";
    waitlistPosition: number | null;
  } | null;
}

export const respondInvite = (
  id: string,
  action: "accept" | "decline",
  details?: AcceptInviteDetailsDto,
) =>
  apiPatch<RespondInviteResultDTO>(`/event-invites/${id}`, {
    action,
    ...(details ? { details } : {}),
  });

/** `awaiting_host` is a member invite on an invite-only event the host has not
 *  approved yet, `withdrawn` means the inviter took it back (or cancelled their
 *  RSVP), and `host_declined` means the host refused the request. */
export type EventInviteStatus =
  | "pending"
  | "accepted"
  | "declined"
  | "awaiting_host"
  | "withdrawn"
  | "host_declined";

/** The lean event summary GET /event-invites nests per row — the invitee
 *  decides accept/decline from this, then opens GET /events/:slug to see more. */
export interface InvitedEventDTO {
  slug: string;
  title: string;
  startAt: string;
  endAt?: string | null;
  timezone?: string;
  venue?: string | null;
  isOnline?: boolean;
  coverImageUrl?: string | null;
}

/** One row of GET /event-invites — matches the backend's `PendingEventInviteView`. */
export interface EventInviteDTO {
  id: string;
  status: EventInviteStatus;
  /** ISO 8601 — when the invite was sent. */
  createdAt: string;
  event: InvitedEventDTO | null;
  inviter: EventHostDTO | null;
}

/** GET /event-invites — the caller's own pending event invitations. */
export const getEventInvites = () => apiGet<EventInviteDTO[]>("/event-invites");

// ── Event photos (gathering album) ──────────────────────────────────────────
// Backend `EventPhotoView`. `url` is a short-lived presigned GET the browser
// renders directly; `uploader` reuses the member-ref shape (`EventHostDTO`).

/** One photo from GET /events/:slug/photos. */
export interface EventPhotoDTO {
  id: string;
  url: string;
  uploader: EventHostDTO | null;
  caption: string | null;
  /** ISO 8601 — when the photo was attached. */
  createdAt: string;
}

/**
 * GET /events/:slug/photos: participants only (host/cohosts/going). Any photo a
 * moderator has taken down under the `event_photo` report subject is already
 * absent from this list for every viewer, organizers included, so the client
 * never has to filter and a count taken off `photos.length` is honest.
 */
export const getEventPhotos = (slug: string) =>
  apiGet<{ photos: EventPhotoDTO[] }>(`/events/${slug}/photos`);

/** POST /events/:slug/photos — organizers only. `key` is a presigned-upload key. */
export const attachEventPhoto = (
  slug: string,
  body: { key: string; caption?: string },
) => apiPost<EventPhotoDTO>(`/events/${slug}/photos`, body);

/**
 * DELETE /events/:slug/photos/:photoId: the take-down path for one album
 * photo. The backend (`EventPhotosService.remove`) allows the photo's own
 * uploader or an organizer of the gathering (host or co-host), and answers 404
 * for a photo that is already gone, so a repeat delete is NOT a silent 200.
 */
export const removeEventPhoto = (slug: string, photoId: string) =>
  apiDelete<{ ok: true }>(`/events/${slug}/photos/${photoId}`);

// ── Event lineup ("who performed") ──────────────────────────────────────────
// Backend `EventLineupService` (lineup invites, 2026-10-06). An organizer
// invites; the member accepts or declines; only accepted rows are public.

export type LineupEntryStatus = "pending" | "accepted" | "declined";

/** One row of an event's lineup. Organizers receive every status; everyone
 *  else receives accepted rows only. */
export interface EventLineupEntryDTO {
  id: string;
  slug: string;
  name: string;
  avatarUrl: string | null;
  /** Craft label the organizer picked. The FE only writes one of
   *  `LINEUP_ROLES` (`eventLineup.data.ts`). */
  role: string;
  status: LineupEntryStatus;
}

/** `GET /events/:slug/lineup` and the organizer writes. `viewerEntry` is the
 *  caller's own row in any status, or `null`. */
export interface EventLineupDTO {
  entries: EventLineupEntryDTO[];
  viewerEntry: EventLineupEntryDTO | null;
}

/** `GET /event-lineup-invites/:id`, the invited member only. Event and
 *  inviter reuse the co-host invite shapes; counts are always null. */
export interface LineupInviteDTO {
  id: string;
  status: LineupEntryStatus;
  role: string;
  createdAt: string;
  event: CohostInviteEventSummaryDTO;
  inviter: CohostInviteInviterDTO | null;
}

export const getEventLineup = (
  slug: string,
  viewAs?: GuestPreviewRole,
  target: EventApiTarget = "member",
) =>
  apiGet<EventLineupDTO>(
    eventApiPath(target, slug, `/lineup${viewAs ? `?viewAs=${viewAs}` : ""}`),
  );

export const inviteToLineup = (
  slug: string,
  body: { memberSlug: string; role: string },
  target: EventApiTarget = "member",
) => apiPost<EventLineupDTO>(eventApiPath(target, slug, "/lineup"), body);

export const changeLineupRole = (
  slug: string,
  memberSlug: string,
  role: string,
  target: EventApiTarget = "member",
) =>
  apiPatch<EventLineupDTO>(
    eventApiPath(target, slug, `/lineup/${encodeURIComponent(memberSlug)}`),
    { role },
  );

export const removeFromLineup = (
  slug: string,
  memberSlug: string,
  target: EventApiTarget = "member",
) =>
  apiDelete<EventLineupDTO>(
    eventApiPath(target, slug, `/lineup/${encodeURIComponent(memberSlug)}`),
  );

export const leaveLineup = (slug: string) =>
  apiPost<{ ok: true }>(`/events/${slug}/lineup/leave`);

export const getLineupInvite = (entryId: string) =>
  apiGet<LineupInviteDTO>(`/event-lineup-invites/${entryId}`);

export const acceptLineupInvite = (entryId: string) =>
  apiPost<{ id: string; status: LineupEntryStatus }>(
    `/event-lineup-invites/${entryId}/accept`,
  );

export const declineLineupInvite = (entryId: string) =>
  apiPost<{ id: string; status: LineupEntryStatus }>(
    `/event-lineup-invites/${entryId}/decline`,
  );

// ── Cohost invites (real invite → accept/decline lifecycle) ────────────────
// Backend `CohostInviteDetailView` / `EventCohostInvitesService`.

export type CohostInviteStatus = "pending" | "accepted" | "declined";

export interface CohostInviteEventSummaryDTO {
  slug: string;
  title: string;
  startAt: string;
  endAt: string | null;
  timezone: string;
  venue: string | null;
  isOnline: boolean;
  /** Both null when the host hid the attendee count and the viewer is not an
   *  organiser yet (an invitee before accepting). Render nothing for null. */
  goingCount: number | null;
  waitlistCount: number | null;
}

export interface CohostInviteInviterDTO {
  slug: string;
  firstName: string;
  lastName: string;
  avatarUrl: string | null;
  hostedEventsCount: number;
  mutualConnectionsCount: number;
}

/** GET /event-cohost-invites/:id response. */
export interface CohostInviteDetailDTO {
  id: string;
  status: CohostInviteStatus;
  role: string;
  commitment: string;
  message: string | null;
  replyByDate: string | null;
  createdAt: string;
  event: CohostInviteEventSummaryDTO;
  inviter: CohostInviteInviterDTO;
}

export const getCohostInvite = (id: string) =>
  apiGet<CohostInviteDetailDTO>(`/event-cohost-invites/${id}`);

export interface CreateCohostInviteDto {
  inviteeSlug: string;
  role: string;
  commitment: string;
  message?: string;
  replyByDate?: string;
}

/** POST /events/:slug/cohost-invites — host/co-host sends a cohost invite. */
export const createCohostInvite = (slug: string, dto: CreateCohostInviteDto) =>
  apiPost<{ id: string; status: CohostInviteStatus }>(
    `/events/${slug}/cohost-invites`,
    dto,
  );

/** PATCH /event-cohost-invites/:id — the invitee accepts or declines. */
export const respondCohostInvite = (id: string, action: "accept" | "decline") =>
  apiPatch<{ id: string; status: CohostInviteStatus }>(
    `/event-cohost-invites/${id}`,
    { action },
  );

// ── Host announcements (LOC-06) ────────────────────────────────────────────
// A host's way to say "we moved to the back room" or "the door code is 4471".
// Delivered as an in-app notification plus a push, and stored on the gathering
// so an attendee can find it again at the door. QueerPulse sends no email, so
// no copy on either side of this may describe one.

/** Longest one announcement may be — mirrors the backend's
 *  `MAX_EVENT_ANNOUNCEMENT_LENGTH` so the composer's counter matches the
 *  server's ceiling instead of guessing at it. */
export const MAX_EVENT_ANNOUNCEMENT_LENGTH = 1000;

/** GET /events/:slug/announcements — organisers, plus anyone holding a live
 *  RSVP or a standing invite. Everyone else gets 403. */
export const getEventAnnouncements = (
  slug: string,
  target: EventApiTarget = "member",
) =>
  apiGet<EventAnnouncementDTO[]>(eventApiPath(target, slug, "/announcements"));

/** POST /events/:slug/announcements — host and co-host only, rate-limited
 *  server-side at ten a minute. */
export const createEventAnnouncement = (
  slug: string,
  body: string,
  target: EventApiTarget = "member",
) =>
  apiPost<EventAnnouncementDTO>(eventApiPath(target, slug, "/announcements"), {
    body,
  });

// ── The host's own door (LOC-08) ───────────────────────────────────────────

/** One member barred from a gathering. ORGANISERS ONLY: `reason` is the
 *  organisers' private note and is never sent to the person it is about. */
export interface EventBanDTO {
  slug: string;
  firstName: string;
  lastName: string;
  avatarUrl: string | null;
  reason: string | null;
  /** ISO 8601. */
  createdAt: string;
}

/** GET /events/:slug/bans — host and co-host only. */
export const getEventBans = (slug: string, target: EventApiTarget = "member") =>
  apiGet<EventBanDTO[]>(eventApiPath(target, slug, "/bans"));

/** POST /events/:slug/bans — bar a member. Cancels any RSVP they hold and
 *  stops them RSVPing again. They are not notified. */
export const banFromEvent = (
  slug: string,
  memberSlug: string,
  reason?: string,
  target: EventApiTarget = "member",
) =>
  apiPost<EventBanDTO>(eventApiPath(target, slug, "/bans"), {
    memberSlug,
    ...(reason?.trim() ? { reason: reason.trim() } : {}),
  });

/** DELETE /events/:slug/bans/:memberSlug — lift a bar. Idempotent. Lifting
 *  does not re-add them: they choose whether to come back. */
export const liftEventBan = (
  slug: string,
  memberSlug: string,
  target: EventApiTarget = "member",
) => apiDelete<{ ok: true }>(eventApiPath(target, slug, `/bans/${memberSlug}`));

// ── Day-of check-in (LOC-03) ───────────────────────────────────────────────

/** What a check-in (or an undo) reports back: the attendee's row as the
 *  organiser now sees it, plus the four numbers the door desk watches. */
export interface CheckInResultDTO {
  attendee: AttendeeDTO;
  goingCount: number;
  seatsTaken: number;
  waitlistCount: number;
  /** `null` once the gathering is past the attendance retention window and its
   *  check-in records have been cleared. A door desk is inside that window by
   *  definition, so this is a real number on the live check-in path. */
  checkedInCount: number | null;
}

/**
 * POST /events/:slug/check-ins — host and co-host only.
 *
 * Exactly ONE identifier: `memberSlug` (the host tapped a name) or `cardToken`
 * (the host read the QR on the member's membership card, the same permanent
 * code `GET /cards/verify/:token` resolves). Idempotent: a second check-in
 * keeps the first arrival time.
 */
export const checkInAttendee = (
  slug: string,
  input: { memberSlug: string } | { cardToken: string },
  target: EventApiTarget = "member",
) => apiPost<CheckInResultDTO>(eventApiPath(target, slug, "/check-ins"), input);

/** DELETE /events/:slug/check-ins/:memberSlug — undo, for the tap that landed
 *  on the wrong name. Idempotent. */
export const undoCheckIn = (
  slug: string,
  memberSlug: string,
  target: EventApiTarget = "member",
) =>
  apiDelete<CheckInResultDTO>(
    eventApiPath(target, slug, `/check-ins/${memberSlug}`),
  );
