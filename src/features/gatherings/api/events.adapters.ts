import {
  gatheringPath,
  orgColors,
  type CalendarEvent,
  type GatheringDetail,
  type SpotsLabel,
} from "../data";
import type { GatheringForm } from "../useGatheringForm";
import { guestCommunitiesFromDetail } from "./eventCommunities.adapters";
import { OTHER_FORMAT_KEY } from "../gatheringCatalog";
import { externalRsvpLinkPayload } from "../externalRsvpLink";
import { paymentDetailsPayload } from "../paymentDetails";
import {
  EXISTING_GATHERING_RSVP_QUESTIONS,
  isCostKind,
  isRsvpCutoff,
  normalizeRsvpQuestions,
  rsvpClosesAt as computeRsvpClosesAt,
  sanitizeContentNotes,
  sanitizeThemes,
} from "../gatheringExtras";
import { initialsFromParts } from "../../../shared/lib/initials";
import type { Formatters } from "../../../shared/i18n/format";
import type { TFunction } from "../../../shared/i18n/types";
import { normalizeAccessibilityAnswers } from "../../marketing/listBusiness/listingAccessibility.data";
import type {
  AttendeeDTO,
  CreateEventDto,
  EventCardDTO,
  EventDetailDTO,
} from "./events.api";

// Map each backend DTO onto the EXISTING mock view-model types the pages
// already render. Fields the prototype invents (colours, spot copy) are derived
// from the DTO or defaulted so nothing renders blank.
//
// i18n note: this adapter deliberately emits *catalog keys + values*, never
// composed English. Dates stay as `Date`; the pages format them through
// `useFormat()`. That keeps the live path and the demo `data.ts` registry on one
// shape, so a language switch translates both identically.

/**
 * Pick a category dot colour from the org label, matching the mock palette.
 * QueerPulse only distinguishes gatherings it hosts from everything else
 * (community-run), so anything that isn't QueerPulse maps to the community dot.
 */
function orgColorFor(org?: string): string {
  const organiser = (org ?? "").toLowerCase();
  if (organiser.includes("queerpulse")) return orgColors.queerpulse;
  return orgColors.community;
}

/**
 * The "Hosted by" name.
 *
 * `host` became nullable when erasure stopped cascading gatherings away with
 * their host, so a past gathering can outlive the member who ran it. A
 * QueerPulse-run gathering always carries an `org` AND a staff host, so no host
 * and no org means exactly one thing: the host erased their account. It used to
 * fall through to "QueerPulse", which credited the platform for a member's
 * event.
 *
 * `t` is resolved here rather than at render because `host` is a plain string
 * every consumer prints directly. The cost is that this one fallback sits in
 * the query cache in the language it was fetched in, so it trails a language
 * switch until the next refetch. Real host names, which is nearly every
 * gathering, are unaffected.
 */
function hostName(
  dto: EventCardDTO["host"] | undefined,
  org: string | undefined,
  t: TFunction,
): string {
  if (dto) return `${dto.firstName} ${dto.lastName}`.trim();
  return org ?? t("gatherings:common.hostRemoved");
}

/**
 * The "spots" line as a catalog key + its interpolation values.
 *
 * Spots left is derived from `seatsTaken`, never from the row count (LOC-07):
 * a going member who declared two guests occupies three seats, so a 20-seat
 * gathering where ten people each bring a plus-one has nothing left, however
 * many rows the attendee table holds.
 *
 * A list card or detail whose host hid the attendee count carries
 * `seatsTaken` and `goingCount` as null for a viewer who is not an organiser.
 * Null reads exactly like absent: both `typeof` checks below fail, so the
 * card says "open to all" and states no figure, and no "spots left" either,
 * which `capacity` would turn back into a headcount.
 */
function spotsLabel(dto: EventCardDTO): SpotsLabel {
  const seatsTaken = dto.seatsTaken ?? dto.goingCount;
  if (typeof dto.capacity === "number" && typeof seatsTaken === "number") {
    return {
      key: "gatherings:spots.spotsLeft",
      values: { count: Math.max(0, dto.capacity - seatsTaken) },
    };
  }
  if (typeof dto.spotsLeft === "number")
    return {
      key: "gatherings:spots.spotsLeft",
      values: { count: dto.spotsLeft },
    };
  if (typeof dto.goingCount === "number")
    return { key: "gatherings:spots.going", values: { count: dto.goingCount } };
  return { key: "gatherings:spots.openToAll" };
}

/** Split a `"€6–18"` / `"€10"` price string from the API into euro numbers. */
function priceRange(price?: string): { priceMin?: number; priceMax?: number } {
  if (!price) return {};
  const nums = price.match(/\d+(?:[.,]\d+)?/g);
  if (!nums?.length) return {};
  const [min, max] = nums;
  return {
    priceMin: Number(min.replace(",", ".")),
    ...(max ? { priceMax: Number(max.replace(",", ".")) } : {}),
  };
}

/**
 * GET /events card → the Events Hub / calendar `CalendarEvent` shape.
 *
 * `t` renders the one label this shape carries that is chrome rather than
 * content: the "Online" neighbourhood, which stood as a hardcoded English
 * literal here while the My Events adapter translated the identical label
 * (DES-130). Same language-trail cost as `hostName` below: the resolved string
 * sits in the query cache in the language it was fetched in.
 */
export function cardToCalendarEvent(
  dto: EventCardDTO,
  t: TFunction,
): CalendarEvent {
  // A QueerPulse-run gathering always sets `org`, so an absent one is
  // community-run whether or not its host row survived erasure. This used to
  // read a missing host as "QueerPulse" and byline the platform for a member's
  // gathering once that member erased their account.
  const org = dto.org ?? "Community";
  // Narrowed to the vocabulary alone: ruling R6 keeps a new gathering from
  // asking twice, and a theme already stored still shows.
  const themes = sanitizeThemes(dto.themes, null);
  return {
    // Create Gathering v2: the themes the host pinned and how it is paid for.
    // Absent unless present on the wire, so a demo-shaped card is unchanged.
    ...(themes.length > 0 ? { themes } : {}),
    ...(isCostKind(dto.costKind) ? { costKind: dto.costKind } : {}),
    date: new Date(dto.startAt),
    // The end instant, whenever the host set one. Without it every consumer
    // has to guess "is this still on?" from the start alone, which throws away
    // exactly the running gatherings `filter=upcoming` goes out of its way to
    // send. Absent leaves the old reading intact: the start IS the end.
    ...(dto.endAt ? { endAt: new Date(dto.endAt) } : {}),
    // Only carried when the API actually knows the host's zone — absent leaves
    // every card formatting in the reader's own zone, exactly as before.
    ...(dto.timezone ? { timezone: dto.timezone } : {}),
    org,
    orgColor: orgColorFor(org),
    title: dto.title,
    hood: onlineAwareHood(dto, t),
    to: gatheringPath(dto.slug),
    // The slug and the viewer's saved state, so a card can offer the save
    // toggle in place without fetching the detail first.
    slug: dto.slug,
    ...(dto.isBookmarked !== undefined
      ? { isBookmarked: dto.isBookmarked }
      : {}),
    kind: dto.host ? "gathering" : "event",
    // The host's profile slug, so a surface can pick out the signed-in
    // member's own gatherings (the create wizard's clash notes). Cards carry
    // no co-host list, so this names the host alone.
    ...(dto.host?.slug ? { hostSlug: dto.host.slug } : {}),
    // Discovery lists never carry a cancelled row, but the member's own
    // "going"/"saved"/"hosting" lists do, and the card knows how to render
    // the state (PRD-181). Carrying it is what stops a called-off gathering
    // from sitting in My Events looking exactly like a live one.
    ...(dto.status === "cancelled" ? { cancelled: true } : {}),
    // The gathering's format and family, when the host picked them. The card
    // renders the format through `formatLabel`, so what rides here is the
    // stored key rather than a label built at fetch time: a card cached in EN
    // has to be readable after the reader switches to PT.
    ...(dto.eventType ? { eventType: dto.eventType } : {}),
    ...(dto.gatheringFamily ? { gatheringFamily: dto.gatheringFamily } : {}),
    ...(dto.formatDetails ? { formatDetails: dto.formatDetails } : {}),
    // The business that runs it. The card names it as plain text: the
    // whole card is already one link.
    ...(dto.runByListing ? { runByName: dto.runByListing.name } : {}),
    // The lead community the card names and the card menu can hide. The
    // server sends null for a withheld private lead, which leaves it unset.
    ...(dto.hostingCommunity
      ? {
          hostingCommunity: {
            id: dto.hostingCommunity.id,
            slug: dto.hostingCommunity.slug,
            name: dto.hostingCommunity.name,
          },
        }
      : {}),
    // Set only when true, so a card with no guest community keeps its shape.
    ...(dto.isCoHosted === true ? { isCoHosted: true } : {}),
    // LOC-18 — the host's own words about what it costs, plus the server's
    // own "does this read as free" verdict. DISPLAY ONLY: there is no payment
    // anywhere behind this, so no card may offer to take one.
    ...(dto.cost ? { cost: dto.cost } : {}),
    ...(dto.isFree !== undefined ? { isFree: dto.isFree } : {}),
    ticketed: dto.ticketed,
    ...priceRange(dto.price),
    ...(dto.coverImageUrl ? { coverImageUrl: dto.coverImageUrl } : {}),
    // A hidden count arrives as null and leaves `attendeeCount` unset, so the
    // homepage's `LiveGatherings` row and every card print no going line.
    ...(typeof dto.goingCount === "number"
      ? { attendeeCount: dto.goingCount }
      : {}),
  };
}

/** GET /events/:slug → the GatheringPage `GatheringDetail` view-model. */
export function detailToGathering(
  dto: EventDetailDTO,
  t: TFunction,
): GatheringDetail {
  // The host turned off "Show attendee count" (`SettingsTab`) — a
  // non-organizer viewer sees the generic "open to all" copy instead of a
  // real headcount. Organizers always see the real number (their own
  // dashboard, not the public-facing card). `undefined` (an older/absent
  // field) defaults to "show", matching the backend column's own default.
  const hideCount = dto.isOrganizer !== true && dto.showAttendeeCount === false;
  // The server sends the tallies as null under that same rule. A null is a
  // withheld figure, so it never becomes a 0 on the view-model.
  const isTallyWithheld =
    hideCount || dto.goingCount === null || dto.seatsTaken === null;
  return {
    slug: dto.slug,
    // The stored format, verbatim. NOT a label: the detail page runs it
    // through `formatLabel`, which resolves a catalog key to the reader's own
    // language and leaves a host's own words alone. The old `?? "Gathering"`
    // fallback lived here and baked an English word into the view-model; the
    // catalog's `catalog.format.unset` key does that job now, translated.
    type: dto.eventType ?? dto.type ?? "",
    gatheringFamily: dto.gatheringFamily ?? null,
    formatDetails: dto.formatDetails ?? null,
    quizshow: dto.quizshow ?? null,
    date: new Date(dto.startAt),
    // The zone the host scheduled in, when the API carries one. See
    // `eventZoneFormat` — absent falls back to the reader's own zone.
    ...(dto.timezone ? { timezone: dto.timezone } : {}),
    title: dto.title,
    hood: onlineAwareHood(dto, t),
    host: hostName(dto.host, dto.org, t),
    hostSlug: dto.host?.slug ?? "",
    hostFirst: dto.host?.firstName,
    hostLast: dto.host?.lastName,
    hostAvatarUrl: dto.host?.avatarUrl ?? null,
    spots: hideCount ? { key: "gatherings:spots.openToAll" } : spotsLabel(dto),
    ctaKey: "gatherings:cta.rsvp",
    body: dto.description ?? "",
    viewerIsOrganizer: dto.isOrganizer ?? false,
    bookmarked: dto.isBookmarked ?? false,
    endAt: dto.endAt ? new Date(dto.endAt) : undefined,
    myRsvpStatus: activeRsvpStatus(dto.myRsvpStatus),
    isFull: dto.isFull ?? false,
    capacity: dto.capacity ?? null,
    waitlistPosition: dto.myWaitlistPosition ?? null,
    // Falls back to "members" (Public) — the wizard's own default — for an
    // event the API returns with no `visibility`, so the edit modal never
    // pre-populates a blank/invalid audience-scope selection.
    visibility: dto.visibility ?? "members",
    // `null` (no community) and `undefined` (field absent) both collapse to
    // undefined here, matching GatheringDetail's "unset" representation.
    communitySlug: dto.communitySlug ?? undefined,
    community: dto.community ?? undefined,
    guestCommunities: guestCommunitiesFromDetail(dto.guestCommunities),
    venueListingId: dto.listingId ?? null,
    venueListing: dto.venueListing ?? null,
    runByListing: dto.runByListing ?? null,
    cohosts: dto.cohosts,
    myRsvpDetails: dto.myRsvpDetails ?? null,
    showAttendeeCount: dto.showAttendeeCount,
    allowWaitlist: dto.allowWaitlist,
    series: dto.series ?? null,
    goingAttendeesPreview: dto.goingAttendeesPreview ?? [],
    goingAttendeesPreviewTotal: dto.goingAttendeesPreviewTotal ?? 0,
    coverImageUrl: dto.coverImageUrl ?? null,
    // ── Where it actually is (LOC-04) ────────────────────────────────────
    // `address` and `arrivalNotes` arrive as `null` for a viewer who has not
    // RSVP'd. That absence is a fact the page states plainly ("the exact
    // address is shared with the people who are going"), never an empty line.
    address: dto.address ?? null,
    arrivalNotes: dto.arrivalNotes ?? null,
    locationPrecision: dto.locationPrecision ?? "venue",
    neighbourhood: dto.neighbourhood ?? null,
    venue: dto.venue ?? null,
    language: dto.language ?? null,
    accessibilityAnswers: normalizeAccessibilityAnswers(
      dto.accessibilityAnswers,
    ),
    accessibilityNote: dto.accessibilityNote ?? "",
    // LOC-18 — display only.
    cost: dto.cost ?? null,
    isFree: dto.isFree ?? true,
    announcements: dto.announcements ?? [],
    // Both withheld under the same rule as the `spots` line above (ENG-140),
    // so no consumer of this view-model can render a head count the host has
    // chosen to keep private. The server already sends them as null to such
    // a viewer; this keeps an older payload from leaking them either.
    seatsTaken: isTallyWithheld
      ? undefined
      : (dto.seatsTaken ?? dto.goingCount ?? 0),
    goingCount: isTallyWithheld ? undefined : (dto.goingCount ?? 0),
    // The gathering has been called off (PRD-181). Without this the detail
    // page rendered a live-looking RSVP button that the server answered 400.
    ...(dto.status === "cancelled" ? { cancelled: true } : {}),
    // A draft the host has not published: the Live game tab offers a
    // practice lobby only (Pulse Live item 53).
    ...(dto.status === "draft" ? { isDraft: true } : {}),
    // ── Online gatherings (PRD-182) ──────────────────────────────────────
    // `isOnline` comes off the DTO rather than being inferred from the `hood`
    // string, which is now a translated label. `onlineUrl` is gated by the
    // server exactly like `address`, so an absent one on an online gathering
    // is the same "not yours yet" fact the Where panel already states.
    isOnline: dto.isOnline ?? false,
    onlineUrl: dto.onlineUrl ?? null,
    ...(dto.updatedAt ? { updatedAt: new Date(dto.updatedAt) } : {}),
    // ── Care and access (Create Gathering v2) ────────────────────────────
    // Every vocabulary value is narrowed here, so a key this build has no
    // label for (a newer backend, a hand-edited row) is dropped before any
    // screen could show it as a raw translation key.
    themes: sanitizeThemes(dto.themes, null),
    contentNotes: sanitizeContentNotes(dto.contentNotes),
    houseRules: dto.houseRules?.trim() ? dto.houseRules : null,
    costKind: isCostKind(dto.costKind) ? dto.costKind : null,
    // How guests pay the host, display only. Blank reads as none, so the page
    // never draws an empty "How to pay" block.
    paymentUrl: dto.paymentUrl?.trim() || null,
    paymentInstructions: dto.paymentInstructions?.trim()
      ? dto.paymentInstructions
      : null,
    // RSVPs on another site, display only. Blank reads as none.
    externalRsvpUrl: dto.externalRsvpUrl?.trim() || null,
    rsvpCutoff: isRsvpCutoff(dto.rsvpCutoff) ? dto.rsvpCutoff : null,
    rsvpClosesAt: closingInstant(dto),
    // A detail without the field predates it, and ruling R8 says such a
    // gathering keeps asking what the RSVP form always asked.
    rsvpQuestions: normalizeRsvpQuestions(
      dto.rsvpQuestions,
      EXISTING_GATHERING_RSVP_QUESTIONS,
    ),
    customRsvpQuestion: dto.customRsvpQuestion?.trim()
      ? dto.customRsvpQuestion
      : null,
  };
}

/**
 * When RSVPs close, as an instant.
 *
 * The server's own `rsvpClosesAt` wins whenever the detail carries the field,
 * `null` included, because the server is what enforces the cutoff. Only a
 * detail with no such field at all (an API from before it existed) has it
 * worked out here from the cutoff, by the same elapsed-hours rule.
 *
 * Exported for `useRsvpDetailsQuestions`, which reads the same detail fetch.
 */
export function closingInstant(dto: EventDetailDTO): Date | null {
  if (dto.rsvpClosesAt !== undefined) {
    if (dto.rsvpClosesAt === null) return null;
    const serverInstant = new Date(dto.rsvpClosesAt);
    return Number.isNaN(serverInstant.getTime()) ? null : serverInstant;
  }
  if (!isRsvpCutoff(dto.rsvpCutoff)) return null;
  return computeRsvpClosesAt(new Date(dto.startAt), dto.rsvpCutoff);
}

/**
 * The neighbourhood line, with "Online" translated (DES-130).
 *
 * An online gathering has no neighbourhood and usually no venue, so the label
 * IS the answer to "where is this". It used to be the English literal
 * `"Online"` on both the card and the detail while the My Events adapter
 * rendered `myevents:card.online` for the same fact, so the same gathering
 * read in two languages on two screens.
 */
function onlineAwareHood(dto: EventCardDTO, t: TFunction): string {
  if (dto.neighbourhood) return dto.neighbourhood;
  if (dto.isOnline) return t("gatherings:common.online");
  return dto.venue ?? "";
}

/**
 * Normalize the DTO's RSVP status onto the three "active" states the in-event
 * RSVP control cares about. A `cancelled` row (or an absent status) reads as
 * `null` — "no active RSVP" — so a member who cancelled sees the plain RSVP
 * action again rather than a stale confirmed state.
 */
function activeRsvpStatus(
  status: EventDetailDTO["myRsvpStatus"],
): "going" | "maybe" | "waitlisted" | null {
  if (status === "going" || status === "maybe" || status === "waitlisted") {
    return status;
  }
  return null;
}

// ── Attendee view-model (manage / dashboard rows) ───────────────────────────

// The plum wash reads `--line-rgb` and its initials `--text-strong`: both equal
// plum in light mode and flip in dark mode, so the chip stays visible on the
// dark plum surfaces.
const AV_TINTS = [
  { background: "rgba(var(--jade-rgb), .12)", color: "var(--jade)" },
  { background: "rgba(var(--accent-rgb), .12)", color: "var(--accent-ink)" },
  { background: "rgba(var(--line-rgb), .1)", color: "var(--text-strong)" },
];

export interface AttendeeRow {
  id: string;
  slug: string;
  initials: string;
  background: string;
  color: string;
  name: string;
  /** Their own first name, for surfaces that show only that (the event
   *  page's "Who's going" chips). Absent on demo mock rows. */
  firstName?: string;
  /** Their profile photo, when their photo visibility lets this viewer see
   *  it. Absent means the initials stand in. */
  avatarUrl?: string;
  /** The person's own pronouns — content, never translated. */
  pronouns?: string;
  /** When they RSVP'd. Formatted at render via `useFormat()`. */
  rsvpAt?: Date;
  /** When they joined the waitlist, and their place in the queue. */
  waitlistedAt?: Date;
  waitlistPosition?: number;
  /** When a host or co-host marked them as arrived, or `null` (LOC-03).
   *  Organiser-only server-side; every other reader gets `null`. */
  checkedInAt?: Date | null;
  /** ── The attendee's own answers, organisers only (LOC-07) ─────────────
   *  `undefined` = the viewer is not an organiser and was never sent these.
   *  A `null` free text = the attendee wrote nothing. The host always
   *  receives every answer the attendee gave (PRD-415). */
  guestCount?: number;
  accessNeeds?: string | null;
  dietaryNeeds?: string | null;
  /** Their answer to the host's own RSVP question, organisers only, sent on
   *  the same terms as the needs above. */
  customAnswer?: string | null;
  /** Their answer to "Who can see you're going?". `justMe` marks an attendee
   *  who asked to be listed to the hosts only, so the host's list can say so
   *  (`AttendeeNeeds`). */
  detailsVisibility?: string | null;
  /** The full name of the member whose RSVP invite brought them, organisers
   *  only. Absent when they came on their own or the viewer is no organiser. */
  invitedByName?: string;
}

/**
 * Compose an attendee's meta line — "she/her · RSVP'd 2 Jun".
 *
 * The pronouns are the person's own words and pass through untouched; the
 * "RSVP'd"/"On waitlist since" phrasing is chrome and the date is locale
 * formatted, so both go through `t` / `fmt` here rather than being baked into
 * the row. One composition point keeps every list rendering it identically.
 */
export function attendeeMeta(
  row: AttendeeRow,
  t: TFunction,
  fmt: Formatters,
): string {
  const shortDate = (d: Date) =>
    fmt.date(d, { day: "numeric", month: "short" });
  return [
    row.pronouns,
    row.rsvpAt &&
      t("gatherings:attendee.rsvpdOn", { date: shortDate(row.rsvpAt) }),
    row.waitlistedAt &&
      t("gatherings:attendee.waitlistedSince", {
        date: shortDate(row.waitlistedAt),
      }),
    row.waitlistPosition !== undefined &&
      t("gatherings:attendee.waitlistPosition", {
        position: row.waitlistPosition,
      }),
  ]
    .filter(Boolean)
    .join(" · ");
}

/** DTO → the row shape ManageGatheringTabs / dashboard lists render. */
export function attendeeToRow(dto: AttendeeDTO, index: number): AttendeeRow {
  const tint = AV_TINTS[index % AV_TINTS.length]!;
  return {
    id: `att-${dto.slug}`,
    slug: dto.slug,
    initials: initialsFromParts(dto.firstName, dto.lastName),
    background: tint.background,
    color: tint.color,
    name: `${dto.firstName} ${dto.lastName}`.trim(),
    firstName: dto.firstName,
    // `null` when their photo visibility hides it from this viewer.
    avatarUrl: dto.avatarUrl ?? undefined,
    // The pronouns the attendee gave on their RSVP (Create Gathering v2).
    // Organisers only, and `null` when the attendee gave none, which reads here
    // as "none to show" so the meta line prints only the slots it has.
    pronouns: dto.pronouns ?? undefined,
    ...(dto.rsvpAt ? { rsvpAt: new Date(dto.rsvpAt) } : {}),
    ...(typeof dto.waitlistPosition === "number"
      ? { waitlistPosition: dto.waitlistPosition }
      : {}),
    checkedInAt: dto.checkedInAt ? new Date(dto.checkedInAt) : null,
    // Organiser-only fields (LOC-07). `undefined` here means "the viewer is
    // not an organiser", which is a different fact from a `null` free-text
    // answer ("the attendee wrote nothing"). The host always receives every
    // answer (PRD-415), and `detailsVisibility` marks who asked to be listed
    // to the hosts only.
    guestCount: dto.guestCount,
    accessNeeds: dto.accessNeeds,
    dietaryNeeds: dto.dietaryNeeds,
    customAnswer: dto.customAnswer,
    detailsVisibility: dto.detailsVisibility ?? null,
    ...(dto.invitedBy
      ? {
          invitedByName:
            `${dto.invitedBy.firstName} ${dto.invitedBy.lastName}`.trim(),
        }
      : {}),
  };
}

// ── Create-gathering wizard → CreateEventDto ────────────────────────────────

/** Combine a `YYYY-MM-DD` date + `HH:MM` time into an ISO timestamp.
 *  Empty inputs fall back so the payload stays well-formed. */
function combineDateTime(date: string, time: string): string {
  if (!date) return new Date().toISOString();
  const iso = new Date(`${date}T${time || "19:00"}`);
  return Number.isNaN(iso.getTime())
    ? new Date().toISOString()
    : iso.toISOString();
}

/**
 * The gathering's end instant.
 *
 * `endAt` used to be built from the START's date unconditionally, so a
 * gathering from 22:00 to 01:00 (an ordinary night out, and the wizard's
 * whole reason for offering an end time) was sent with an end timestamp
 * BEFORE its start. A roll-forward was added here to guess that wrap from the
 * two clock times.
 *
 * The wizard now asks for the end DATE outright (`endDate` in
 * `useGatheringForm`), so the host's own answer is what reaches the wire and a
 * three-day festival is expressible rather than inferred. The roll-forward
 * survives as the fallback for a form that has supplied no end date at all (a
 * seeded duplicate, or a host who cleared the field), so such a payload stays
 * well-formed instead of earning a 400. In that fallback an end equal to the
 * start is treated the same way `durationMinutes` treats it: a full day, so
 * the gathering always has a length.
 *
 * THAT FALLBACK IS DUPLICATED, AND THE TWO MUST STAY IDENTICAL. Its twin is
 * `scheduleInstants` in ../steps/schedulePair.ts, which the wizard's gate
 * (`evaluateSchedule`), the preview card and the "Runs" line all read. If
 * this one rolls forward where that one does not, the gate refuses a schedule
 * this function would have built correctly, and the host is stranded on step
 * 2 with nothing to act on.
 */
function combineEndDateTime(
  date: string,
  startTime: string,
  endDate: string,
  endTime: string,
): string {
  if (endDate) return combineDateTime(endDate, endTime);
  const endAt = new Date(combineDateTime(date, endTime));
  const startAt = new Date(combineDateTime(date, startTime));
  if (endAt.getTime() <= startAt.getTime()) endAt.setDate(endAt.getDate() + 1);
  return endAt.toISOString();
}

/**
 * Map the create-gathering wizard form state onto the CreateEventDto.
 *
 * Everything the wizard asks for is sent (LOC-04/LOC-18). It used to send the
 * title, description, schedule, venue and capacity and silently drop the
 * street address, arrival directions, neighbourhood, language, gathering type
 * and every accessibility answer — while still making the host tick "the
 * accessibility information I have given is accurate" before publishing. The
 * platform was extracting a truthfulness pledge about data it deleted.
 */
export function formToCreateEventDto(form: GatheringForm): CreateEventDto {
  const isOnline = form.hood === "Online";
  const capacity = Number.parseInt(form.cap, 10);
  const externalRsvpUrl = form.isExternalRsvp
    ? externalRsvpLinkPayload(form.externalRsvpUrl)
    : null;
  // "Something else" stores the host's sentence in the same column a curated
  // key would occupy, so the two cases resolve to one string here.
  const submittedFormat =
    form.format === OTHER_FORMAT_KEY ? form.otherText.trim() : form.format;
  // Narrowed against the family once more on the way out (ruling R6). The form
  // already drops a hidden theme when the family is picked, and this keeps a
  // restored or seeded one from riding along on a chip the host cannot see.
  const submittedThemes = sanitizeThemes(form.themes, form.family || null);
  return {
    title: form.title.trim(),
    description: form.description.trim(),
    startAt: combineDateTime(form.date, form.time),
    endAt: form.endTime
      ? combineEndDateTime(form.date, form.time, form.endDate, form.endTime)
      : undefined,
    timezone:
      typeof Intl !== "undefined"
        ? Intl.DateTimeFormat().resolvedOptions().timeZone
        : "Europe/Lisbon",
    venue: isOnline ? undefined : form.venue.trim() || form.hood || undefined,
    // The join link, for an online gathering only (PRD-182). The column, the
    // URL validation and the DTO field all already existed server-side and
    // nothing ever sent one, so a host had no way to give attendees the video
    // link through the platform at all. Sent only when the gathering IS
    // online: a physical gathering has a door, not a link.
    ...(isOnline && form.onlineUrl.trim()
      ? { onlineUrl: form.onlineUrl.trim() }
      : {}),
    // Only carried when the organiser actually picked a directory listing
    // (never for an online gathering, which has no physical venue at all).
    ...(!isOnline && form.venueListingId
      ? { listingId: form.venueListingId }
      : {}),
    // "Run by one of your businesses", only when the host picked one.
    ...(form.runByListingId ? { runByListingId: form.runByListingId } : {}),
    isOnline,
    // Where it actually is. An online gathering has no door, so neither the
    // address nor the arrival notes are sent for one.
    ...(!isOnline && form.address.trim()
      ? { address: form.address.trim() }
      : {}),
    ...(!isOnline && form.directions.trim()
      ? { arrivalNotes: form.directions.trim() }
      : {}),
    ...(!isOnline && form.hood ? { neighbourhood: form.hood } : {}),
    ...(form.lang ? { language: form.lang } : {}),
    // The format the host picked: a curated catalog key, or their own words
    // trimmed when they chose "Something else". Sending the literal key
    // "other" would put the word on every card, which is exactly the failure
    // the old free-string "Other" was.
    ...(submittedFormat ? { eventType: submittedFormat } : {}),
    // The family, which is what actually drives anything downstream.
    ...(form.family ? { gatheringFamily: form.family } : {}),
    // Already stripped to the family's own questions by the form, and null
    // when the host answered none, so an untouched wizard sends no key at all
    // rather than an empty object the server would have to interpret.
    ...(form.submittedFormatDetails
      ? { formatDetails: form.submittedFormatDetails }
      : {}),
    // The six three-valued answers plus the host's note. Sent on every create,
    // including one where the host answered nothing: a complete map of
    // `unknown` is the honest starting state, and it is what the accuracy
    // pledge on the review step is now a pledge about.
    accessibility: {
      answers: form.accessibilityAnswers,
      ...(form.accessNotes.trim() ? { note: form.accessNotes.trim() } : {}),
    },
    // LOC-18, free text, display only. Nothing here takes a payment. A free
    // gathering sends no price at all, so a line typed before the host set
    // the cost kind back to free stays off the card.
    ...(form.costKind !== "free" && form.cost.trim()
      ? { cost: form.cost.trim() }
      : {}),
    costKind: form.costKind,
    // How guests pay the host, display only. Trimmed, with a bare domain
    // completed to `https://`, and `null` when blank or free: the server
    // validates the link before trimming it.
    ...paymentDetailsPayload(
      form.costKind,
      form.paymentUrl,
      form.paymentInstructions,
    ),
    // RSVPs on another site, completed to `https://`. Sent only while the
    // switch is on and a link is set; the server then stores no capacity.
    ...(externalRsvpUrl ? { externalRsvpUrl } : {}),
    // ── Care and access (Create Gathering v2) ──────────────────────────────
    // The lists and the free text only when the host filled them in. The
    // cutoff, the questions and the waitlist go on every create, because each
    // has a real answer the server should store as the host gave it. A cutoff
    // of null ("When it ends") goes out as an explicit null, which the
    // server stores as RSVPs staying open until the gathering ends.
    ...(submittedThemes.length > 0 ? { themes: submittedThemes } : {}),
    ...(form.contentNotes.length > 0
      ? { contentNotes: [...form.contentNotes] }
      : {}),
    ...(form.houseRules.trim() ? { houseRules: form.houseRules.trim() } : {}),
    rsvpCutoff: form.rsvpCutoff,
    // Access needs are asked on every RSVP (ruling R8) and the wizard shows
    // that row locked on, so the stored map says so too.
    rsvpQuestions: { ...form.rsvpQuestions, access: true },
    ...(form.customRsvpQuestion.trim()
      ? { customRsvpQuestion: form.customRsvpQuestion.trim() }
      : {}),
    allowWaitlist: form.allowWaitlist,
    // The storage key from the `event-cover` upload. `coverPreviewUrl` is a
    // local preview and stays in the browser.
    ...(form.coverImageUrl.trim()
      ? { coverImageUrl: form.coverImageUrl.trim() }
      : {}),
    // No limit while guests RSVP on another site: the hidden stepper's
    // number stays off the wire.
    capacity:
      !externalRsvpUrl && Number.isFinite(capacity) ? capacity : undefined,
    // The family's own default, or the host's override. Sent on every create
    // so a care gathering is never published counting its room out loud
    // merely because the field's create-time default is `true` server-side.
    showAttendeeCount: form.showAttendeeCount,
    // The host's audience-scope pick from the wizard (default "members" —
    // Public). See docs/superpowers/specs/2026-08-13-gathering-audience-scope-design.md.
    visibility: form.audienceScope,
    status: "published",
    // Only sent when the organiser picked one of their communities — omitted
    // keeps the gathering public, exactly as before this field existed.
    ...(form.communitySlug ? { communitySlug: form.communitySlug } : {}),
    // MSG-10 — only sent when the host actually switched "repeats" on; a
    // normal one-off gathering (the common case) omits it entirely, exactly
    // as before this field existed.
    ...(form.repeats
      ? {
          recurrence: {
            cadence: form.cadence,
            endType: form.endType,
            ...(form.endType === "count"
              ? { endCount: Number.parseInt(form.endCount, 10) }
              : { endUntil: combineDateTime(form.endUntil, "23:59") }),
          },
        }
      : {}),
  };
}
