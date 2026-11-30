import { gatheringPath, gatheringSlugFromParam } from "./gatheringPaths";
import { memberName } from "../members/data/members";
import type { Formatters } from "../../shared/i18n/format";
import type { QuizshowEventDetail } from "../../shared/contracts/quizshow";
import type { TFunction, TranslateOptions } from "../../shared/i18n/types";
import type {
  EventAccessibilityAnswers,
  EventAnnouncementDTO,
  EventCommunityDTO,
  EventHostDTO,
  EventSeriesDTO,
  EventVisibility,
  RsvpDetailsDTO,
} from "./api/events.api";
import type { GatheringGuestCommunity } from "./api/eventCommunities.api";
import type { FormatDetails, GatheringFamily } from "./gatheringCatalog";
import type {
  ContentNoteKey,
  CostKind,
  GatheringThemeKey,
  RsvpCutoff,
  RsvpQuestions,
} from "./gatheringExtras";
import type { RunByListingView } from "./runByListing";
import { demoCommunityId } from "./hiddenEventCommunities.data";
import { HOUSE_MUSIC_DEMO_DETAILS } from "./houseMusicEvents.data";

/**
 * The "spots" line on an event card — "8 seats left", "32 going", "Open to all".
 *
 * i18n note: the *phrase* is platform chrome (the live adapter composes it in
 * source code too — see `api/events.adapters.ts`), while the *number* comes
 * over the wire. So the record holds a catalog key plus its interpolation
 * values, and `spotsText()` resolves the pair at render time.
 */
export interface SpotsLabel {
  key: string;
  /** `count` drives CLDR plurals; `priceEur` is formatted via `useFormat()`. */
  values?: TranslateOptions & { priceEur?: number };
}

/**
 * Resolve a {@link SpotsLabel} against the active language. `priceEur` is run
 * through `fmt.currency` first so PT gets its `6,00 €` suffix rather than a
 * hardcoded `€6`.
 */
export function spotsText(
  spots: SpotsLabel,
  t: TFunction,
  fmt: Formatters,
): string {
  const { priceEur, ...rest } = spots.values ?? {};
  return t(
    spots.key,
    priceEur === undefined ? rest : { ...rest, price: fmt.currency(priceEur) },
  );
}

export interface GatheringDetail {
  slug: string;
  /** The gathering's FORMAT as stored: a curated catalog key ("supper-club"),
   *  or the host's own words. Never a display string. Read it through
   *  `formatLabel` (gatheringCatalog.ts) before putting it on screen. */
  type: string;
  /** The gathering's FAMILY, when it has one. What the detail page's
   *  conditional modules gate on, and what "Good to know" belongs to. */
  gatheringFamily?: GatheringFamily | null;
  /** The answers to this family's one or two questions, already stripped
   *  server-side. Absent or null when the host answered none. */
  formatDetails?: FormatDetails | null;
  date: Date;
  /** IANA zone the host scheduled this in, when the API carries one. The
   *  detail surfaces format `date` through it (see `eventZoneFormat`) and
   *  label the clock when it differs from the reader's own. Absent in the demo
   *  registry, which falls back to the reader's zone as it always did. */
  timezone?: string;
  title: string;
  hood: string;
  host: string;
  hostSlug: string;
  /** Host display fields carried from the event DTO in live mode, so the page
   *  renders the host avatar without reading the demo `memberProfiles` registry.
   *  Absent in the demo registry (demo resolves the host from `hostSlug`). */
  hostFirst?: string;
  hostLast?: string;
  hostAvatarUrl?: string | null;
  spots: SpotsLabel;
  /** Catalog key for the RSVP button — chrome, varies by event kind. */
  ctaKey: string;
  body: string;
  /** Live mode only: true when the viewer is the host or a cohost. Drives
   *  organizer-only affordances (e.g. the photo-album upload control). */
  viewerIsOrganizer?: boolean;
  /** Live mode only; demo reads `quizshowEventDemo.data.ts` through `useQuizshowEventDetail`. */
  quizshow?: QuizshowEventDetail | null;
  /** Live mode only: whether the viewer has bookmarked ("saved") this event.
   *  Seeds the detail's Save toggle; absent (undefined) in the demo registry,
   *  where the toggle starts un-saved and lives purely in local state. */
  bookmarked?: boolean;
  /** Live mode only: the event's end instant, when the organizer set one.
   *  Absent in the demo registry (every mock gathering is a single `date`
   *  with no separate end). `GatheringPerformerNudge` treats "has the
   *  gathering ended" as `endAt ?? date` in the past, so a demo gathering
   *  with a past `date` still counts as ended. */
  endAt?: Date;
  /** Live mode only: the viewer's own RSVP standing, so the in-event RSVP
   *  control shows the confirmed "you're going" / waitlist state on load (and
   *  after a reload). `null`/absent = no active RSVP. Absent in the demo
   *  registry, where it reads as `null` and the plain RSVP action shows. */
  myRsvpStatus?: "going" | "maybe" | "waitlisted" | null;
  /** Live mode only: true when the event is at capacity — the control offers
   *  "Join the waitlist" instead of "I'm going". Absent in the demo registry. */
  isFull?: boolean;
  /** Live mode only: the event's capacity, or null when unlimited. */
  capacity?: number | null;
  /** Live mode only: the viewer's place in the waitlist queue, when waitlisted. */
  waitlistPosition?: number | null;
  /** Live mode only: who can find and RSVP to this gathering — the audience-
   *  scope the host chose in the wizard (or later, in the edit modal).
   *  Absent in the demo registry, where the manage dashboard defaults it to
   *  "members" (Public), matching the wizard's own default. */
  visibility?: EventVisibility;
  /** The community this gathering is hosted with, if any. Settable at
   *  creation and changeable afterwards via the edit modal's community picker,
   *  both by the community's owners and mods only. Independent of
   *  `visibility`: a Public gathering can still be hosted with a community.
   *  The manage dashboard offers the "Community members" audience tier only
   *  while it is set. */
  communitySlug?: string;
  /** The hosting community's name and access tier, for the "with <community>"
   *  line on the event page. Withheld by the server from a viewer who may not
   *  know a private community exists (see `EventCommunityDTO`). */
  community?: EventCommunityDTO;
  /** The communities hosting with the lead, accepted ones only, for the
   *  hero's "With …" line and the sidebar's "Hosted with" card. Each is
   *  named to a viewer under the private rule `community` follows. */
  guestCommunities?: GatheringGuestCommunity[];
  /** Live mode only: the directory listing this gathering's venue is linked
   *  to, or null/absent for a free-text venue. Settable via the manage
   *  dashboard's venue picker. Absent in the demo registry (no demo
   *  gathering is linked to a real listing). */
  venueListingId?: string | null;
  /** Live mode only: the linked listing's display name + public slug, when
   *  `venueListingId` is set. Absent/null otherwise. `latitude`/`longitude`
   *  are the listing's own public point, null when it has none, which is what
   *  the Where panel pins (see `gatheringLocation.ts`). `address` is the
   *  listing's public directory street address, shown to every reader since
   *  its directory page already shows it. It is unrelated to the
   *  attendee-only `address` below. */
  venueListing?: {
    slug: string;
    name: string;
    latitude?: number | null;
    longitude?: number | null;
    address?: string | null;
  } | null;
  /** The business that runs this gathering, apart from its venue: its name
   *  links to the listing on the page. Null or absent for none. */
  runByListing?: RunByListingView | null;
  /** Live mode only: the gathering's accepted co-hosts, so the manage
   *  dashboard's Settings tab can show who's co-hosting without a second
   *  request. Absent in the demo registry, where `CohostManager` keeps its
   *  own seeded mock roster. */
  cohosts?: EventHostDTO[];
  /** Live mode only: the viewer's own RSVP details ("Anything we should
   *  know?"), or `null` with no active RSVP. Seeds `RsvpDetailsModal` on
   *  open. Absent in the demo registry, where the modal keeps its own local
   *  starting state. */
  myRsvpDetails?: RsvpDetailsDTO | null;
  /** Live mode only: the manage dashboard's "Options" toggles' real current
   *  values (`SettingsTab`). Absent in the demo registry, where the tab
   *  keeps its own local-only starting state (`GATHERING_SETTINGS.on`). */
  showAttendeeCount?: boolean;
  allowWaitlist?: boolean;
  /** Live mode only (MSG-10): the recurring series this gathering belongs
   *  to, or `null`/absent for a standalone gathering. Drives the manage
   *  dashboard's this-vs-future edit/cancel prompt. Absent in the demo
   *  registry — no demo gathering is part of a series. */
  series?: EventSeriesDTO | null;
  /** Live mode only (MSG-12): a small pre-RSVP "who else is going" preview,
   *  already privacy- and block-filtered server-side — see
   *  `EventsService.buildGoingAttendeesPreview` (backend). Absent in the demo
   *  registry; `GoingAttendeesPreview` derives its own small preview from the
   *  member registry there instead, keyed off `spots.values.count`. */
  goingAttendeesPreview?: EventHostDTO[];
  /** The filtered total behind `goingAttendeesPreview` (NOT the raw
   *  `spots`/`goingCount` number) — drives the "+N more" line. */
  goingAttendeesPreviewTotal?: number;
  /** The cover the host uploaded, or null when they never set one. The detail
   *  page shows it as its hero banner and the manage dashboard's share card
   *  shows it too. Demo entries carry the same art as their board card in
   *  `calendarEvents`; absent (a coverless gathering) the detail page shows no
   *  banner and the share card keeps its tinted placeholder frame. */
  coverImageUrl?: string | null;

  // ── Where it actually is (LOC-04) ────────────────────────────────────────
  /**
   * Live mode only: the street address, or `null` when the viewer has not
   * earned it. The server discloses the exact door to organisers and to people
   * holding a confirmed "going" RSVP, and to nobody else, which is what makes
   * a house party or a pop-up listable at all.
   *
   * A `null` here is a state the page says out loud ("the exact address is
   * shared with the people who are going"), never an empty line.
   */
  address?: string | null;
  /** Live mode only: the host's arrival directions, gated exactly like
   *  `address` ("through the courtyard, second door, ring twice"). */
  arrivalNotes?: string | null;
  /** Which of the two the viewer is holding: the venue and neighbourhood, or
   *  the door itself. */
  locationPrecision?: "venue" | "exact";
  /** Live mode only: the Lisbon neighbourhood, always public. `hood` above
   *  falls back to the venue name; this is the neighbourhood itself. */
  neighbourhood?: string | null;
  /** Live mode only: the venue as the host wrote it, whether or not it is
   *  linked to a directory listing. Public, like the neighbourhood: a venue
   *  name is what makes a gathering findable, and only the exact door is
   *  held back until somebody has RSVP'd. */
  venue?: string | null;
  /** Live mode only: "PT / EN bilingual", "Portuguese only", … */
  language?: string | null;
  /** Live mode only: the six accessibility answers, always a complete map in
   *  the same three-valued vocabulary the business directory uses. */
  accessibilityAnswers?: EventAccessibilityAnswers;
  /** Live mode only: the host's free-text access note, or "". */
  accessibilityNote?: string;
  /** Live mode only (LOC-18): the host's own words about what it costs.
   *  DISPLAY ONLY. Nothing rendering this may offer to take a payment. */
  cost?: string | null;
  /** Live mode only: whether `cost` reads as free (or was never set). */
  isFree?: boolean;
  /** Live mode only (LOC-06): what the organisers have told everyone who is
   *  coming, newest first. Empty for a viewer with no stake in the gathering. */
  announcements?: EventAnnouncementDTO[];
  /** Live mode only (LOC-07): seats the going RSVPs occupy, guests included.
   *  This, never the row count, is what capacity is measured against. */
  seatsTaken?: number;
  /**
   * Live mode only: the gathering has been called off (PRD-181).
   *
   * The cancel path flips the event row and nothing else, so an attendee kept
   * seeing a live-looking page with a working RSVP button that the server
   * answered 400. This carries the fact through to every surface that renders
   * a gathering the member still has a stake in.
   *
   * Set in the demo registry only on the house jam session; every other
   * demo gathering is live, and the cancelled prototype page is its own
   * route.
   */
  cancelled?: boolean;
  /** Live mode only: the event is still a draft the host has not published.
   *  The Live game tab then offers a practice lobby only (Pulse Live item 53).
   *  Absent in the demo registry. */
  isDraft?: boolean;
  /** Live mode only: the gathering happens online rather than at a door.
   *  Derived from the DTO rather than from the `hood` string, which is a
   *  display label and gets translated (DES-130). */
  isOnline?: boolean;
  /**
   * Live mode only: the video link for an online gathering (PRD-182).
   *
   * Gated by the server on exactly the same rule as `address`: organisers and
   * confirmed attendees only. A `null`/absent value on an online gathering is
   * therefore the same kind of fact the address panel already states out loud
   * ("shared with the people who are going"), never a missing field.
   */
  onlineUrl?: string | null;
  /** Live mode only: how many members hold a "going" RSVP. Carried on the
   *  detail so the RSVP control can state the head count without a second
   *  request for the roster (which the host may have hidden anyway). */
  goingCount?: number;
  /** Live mode only: when the host last edited this gathering. Read by the
   *  manage dashboard's "last edited N days ago" line (PRD-191). */
  updatedAt?: Date;

  // ── Care and access (Create Gathering v2) ───────────────────────────────
  // Every field below is optional so the demo registry compiles untouched. A
  // live detail always carries them, already narrowed to the vocabularies in
  // `gatheringExtras.ts`, so every key that reaches a render has a label in
  // the frontend.
  /** Up to three theme keys, in the order the host picked them. */
  themes?: GatheringThemeKey[];
  /** Heads-up notes about what the gathering contains. */
  contentNotes?: ContentNoteKey[];
  /** The host's house rules, or null when they wrote none. Content, shown in
   *  the host's own words. */
  houseRules?: string | null;
  /** How it is paid for, or null for a gathering written before the field
   *  existed. DISPLAY ONLY, like `cost`: nothing rendering it may take a
   *  payment. */
  costKind?: CostKind | null;
  /** An `https:` page where guests pay the host, or null for none. Always
   *  null for a free gathering. DISPLAY ONLY: the money goes straight to the
   *  host, outside the platform. */
  paymentUrl?: string | null;
  /** The host's own words on how to pay ("MB WAY to 912 345 678 with your
   *  name"), or null for none. Plain text, line breaks kept. */
  paymentInstructions?: string | null;
  /** An `https:` page on another site where guests RSVP (Shotgun,
   *  Eventbrite), or null for none. While it is set the event has no
   *  capacity. DISPLAY ONLY: QueerPulse never learns who RSVP'd there. */
  externalRsvpUrl?: string | null;
  /** When RSVPs close relative to the start, or null when they stay open. */
  rsvpCutoff?: RsvpCutoff | null;
  /** The instant RSVPs close, computed server-side from `rsvpCutoff`, or null
   *  with no cutoff. A reader compares it with the clock to show the closed
   *  state; the server enforces it either way. */
  rsvpClosesAt?: Date | null;
  /** Which optional questions the RSVP details form asks. Always a complete
   *  map on a live detail. Access needs are asked whatever `access` says
   *  (ruling R8, the platform's accessibility baseline). */
  rsvpQuestions?: RsvpQuestions;
  /** The host's own extra question for the RSVP details form, or null. */
  customRsvpQuestion?: string | null;
}

/**
 * A local Date `dayOffset` days from today at the given clock time. The demo
 * gatherings on the Events board are dated relative to the day they load, so
 * the page always has a "Next up" and an upcoming board to show. Offsets keep
 * the order and spacing of the original fixed season, counted in days from
 * 6 June. Detail entries with no board row keep their fixed dates, because
 * their recap, photos, cancelled, manage and invite demo pages are dated too.
 */
function daysFromToday(dayOffset: number, hour: number, minute: number): Date {
  const today = new Date();
  return new Date(
    today.getFullYear(),
    today.getMonth(),
    today.getDate() + dayOffset,
    hour,
    minute,
  );
}

interface DemoStartTime {
  dayOffset: number;
  hour: number;
  minute: number;
}

/**
 * When each demo gathering on the board starts, keyed by slug. The one source
 * both `calendarEvents` and `gatheringDetails` read, so a card and the detail
 * page it opens always agree on the day and the clock time.
 */
const DEMO_START_TIMES = {
  "supper-club-12": { dayOffset: 0, hour: 19, minute: 30 },
  "trans-hub-meetup": { dayOffset: 4, hour: 18, minute: 30 },
  "skills-exchange-intro": { dayOffset: 6, hour: 18, minute: 0 },
  "portfolio-night": { dayOffset: 8, hour: 19, minute: 0 },
  "queer-history-walk": { dayOffset: 9, hour: 10, minute: 0 },
  "queer-parent-network": { dayOffset: 11, hour: 10, minute: 30 },
  "lgbtq-support-circle": { dayOffset: 12, hour: 18, minute: 30 },
  "trans-mutual-aid": { dayOffset: 14, hour: 18, minute: 0 },
  "studio-visit": { dayOffset: 15, hour: 15, minute: 0 },
  "queer-elders-social": { dayOffset: 18, hour: 17, minute: 0 },
  "queer-film-moonlight": { dayOffset: 19, hour: 20, minute: 0 },
  "wellbeing-ama": { dayOffset: 20, hour: 19, minute: 0 },
  "queer-runners-run": { dayOffset: 22, hour: 9, minute: 0 },
  "founders-breakfast": { dayOffset: 26, hour: 8, minute: 30 },
  "queer-karaoke-night": { dayOffset: 27, hour: 21, minute: 0 },
  "queer-youth-gathering": { dayOffset: 29, hour: 17, minute: 0 },
  "queer-youth-monthly": { dayOffset: 31, hour: 18, minute: 0 },
  "disability-access-talk": { dayOffset: 33, hour: 18, minute: 30 },
  "legal-clinic": { dayOffset: 35, hour: 14, minute: 0 },
  "queer-choir-rehearsal": { dayOffset: 38, hour: 19, minute: 0 },
  "resource-library-launch": { dayOffset: 40, hour: 19, minute: 0 },
  "peer-support-circle": { dayOffset: 43, hour: 18, minute: 30 },
  "micro-grants-office-hours": { dayOffset: 46, hour: 12, minute: 0 },
  "queer-of-colour-gathering": { dayOffset: 50, hour: 17, minute: 30 },
} satisfies Record<string, DemoStartTime>;

/** The one past gathering on the demo board. Its recap, manage and dashboard
 *  demo pages are all dated 21 June, so it keeps that fixed date, and it gives
 *  the create flow's "Same as last time?" strip a gathering that went ahead. */
const PRIDE_BRUNCH_JUNE_START = new Date(2026, 5, 21);

/** The start of a demo board gathering, from `DEMO_START_TIMES`. */
function demoStartOf(slug: keyof typeof DEMO_START_TIMES): Date {
  const { dayOffset, hour, minute } = DEMO_START_TIMES[slug];
  return daysFromToday(dayOffset, hour, minute);
}

/**
 * The local `YYYY-MM-DD` day a demo board gathering starts on, moved on by
 * `extraDays` (an overnight gathering's end day is `extraDays: 1`). Other demo
 * registries that point at a board slug, such as the My Events mock, date
 * their cards from this so a card and the detail page it opens agree.
 */
export function demoStartIsoDate(
  slug: keyof typeof DEMO_START_TIMES,
  extraDays = 0,
): string {
  const { dayOffset } = DEMO_START_TIMES[slug];
  const day = daysFromToday(dayOffset + extraDays, 0, 0);
  const month = String(day.getMonth() + 1).padStart(2, "0");
  const dayOfMonth = String(day.getDate()).padStart(2, "0");
  return `${day.getFullYear()}-${month}-${dayOfMonth}`;
}

export const gatheringDetails: Record<string, GatheringDetail> = {
  "supper-club-12": {
    slug: "supper-club-12",
    type: "supper-club",
    gatheringFamily: "eat",
    date: demoStartOf("supper-club-12"),
    title: "Queer Supper Club №12",
    hood: "Mouraria",
    host: memberName("tomas"),
    hostSlug: "tomas",
    spots: { key: "gatherings:spots.seatsLeft", values: { count: 8 } },
    ctaKey: "gatherings:cta.reserveSeat",
    body: "Twelve seats, no menu, whatever came in that week. Tomás cooks with whatever is seasonal and beautiful, and the bread comes from b/cafe-mouraria-velha round the corner. Guests bring wine. @rita is drawing the place cards this time. The conversation takes care of itself. Doors open at 7:30pm, dinner at 8. The address is shared on the morning of the event.",
    coverImageUrl:
      "https://images.unsplash.com/photo-1531058020387-3be344556be6?q=80&w=1200&auto=format&fit=crop",
    // A demo event with both payment details: a link and the host's words.
    costKind: "pay-what-you-can",
    cost: "6 to 18 EUR sliding scale",
    paymentUrl: "https://revolut.me/tomascozinha",
    paymentInstructions:
      "MB WAY to 912 345 678 with your name and Supper Club\nor cash on the night, whatever you can spare is perfect",
  },
  "portfolio-night": {
    slug: "portfolio-night",
    type: "mixer",
    gatheringFamily: "meet",
    date: demoStartOf("portfolio-night"),
    title: "Portfolio Night: Designers & Photographers",
    hood: "Príncipe Real",
    host: "QueerPulse",
    hostSlug: "",
    communitySlug: "rainbow-arts",
    community: {
      slug: "rainbow-arts",
      name: "Rainbow Arts Collective",
      accessTier: "public",
    },
    // The demo collab invite (`collabInvite.data.ts`) asks Queer Runners
    // Lisboa to host this with Rainbow Arts, so accepting it opens a page
    // that already names the runners beside the lead.
    guestCommunities: [
      {
        id: "collab-portfolio-night",
        slug: "queer-runners",
        name: "Queer Runners Lisboa",
        accessTier: "public",
        viewerManages: true,
        avatarImageUrl: null,
      },
    ],
    spots: { key: "gatherings:spots.going", values: { count: 32 } },
    ctaKey: "gatherings:cta.illBeThere",
    body: "Bring a portfolio, a laptop, a phone, whatever your work lives on. This is an informal evening for designers and photographers in the network to share work-in-progress and meet each other without an agenda. Drinks from 7pm at a borrowed space in Príncipe Real.",
    coverImageUrl:
      "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?q=80&w=1200&auto=format&fit=crop",
  },
  "studio-visit": {
    slug: "studio-visit",
    type: "studio-visit",
    gatheringFamily: "make",
    date: demoStartOf("studio-visit"),
    title: "Inside Beatriz's Ceramics Studio",
    hood: "Graça",
    host: memberName("beatriz"),
    hostSlug: "beatriz",
    spots: { key: "gatherings:spots.spotsLeft", values: { count: 3 } },
    ctaKey: "gatherings:cta.requestSpot",
    body: "A slow Sunday afternoon in Beatriz's studio in Graça. She'll talk through her practice, show the kiln, and there will be clay to touch. Limited to 10 people. Tea provided. The studio is at the top of a steep hill and worth every step.",
    coverImageUrl:
      "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?q=80&w=1200&auto=format&fit=crop",
    // A demo event with a payment link and no instructions.
    costKind: "fixed",
    cost: "10 EUR, clay and tea included",
    paymentUrl: "https://ko-fi.com/beatrizbarro",
    paymentInstructions: null,
  },
  "queer-history-walk": {
    slug: "queer-history-walk",
    type: "walk-or-hike",
    gatheringFamily: "move",
    date: demoStartOf("queer-history-walk"),
    title: "Queer history walk: Mouraria",
    hood: "Mouraria",
    host: memberName("ines"),
    hostSlug: "ines",
    spots: { key: "gatherings:spots.spotsLeft", values: { count: 6 } },
    ctaKey: "gatherings:cta.rsvp",
    body: "Two hours on foot through Mouraria with Inês: the fado houses, the old bathhouse, the corner where the first Pride march gathered. We meet at Largo da Severa and walk slowly, with stops to sit. Bring water and comfortable shoes.",
    runByListing: {
      ref: "QPL-DEMO-0101",
      slug: "lisboa-arco-iris-walks",
      name: "Lisboa Arco-Íris Walks",
    },
    // A demo event with payment instructions and no link.
    costKind: "fixed",
    cost: "5 EUR per person",
    paymentUrl: null,
    paymentInstructions:
      "MB WAY to 913 482 207 with your name before the walk\nor 5 euros cash when we meet at Largo da Severa",
  },
  "founders-breakfast": {
    slug: "founders-breakfast",
    type: "brunch",
    gatheringFamily: "eat",
    date: demoStartOf("founders-breakfast"),
    title: "Founders & Builders Breakfast",
    hood: "Marvila",
    host: "QueerPulse",
    hostSlug: "",
    spots: { key: "gatherings:spots.casual" },
    ctaKey: "gatherings:cta.rsvp",
    body: "An early-morning event for people building things: companies, studios, projects, community organisations. No pitching. No networking. Just good coffee, bread from a bakery in Mouraria, and honest conversation about what it's actually like to build something.",
    coverImageUrl:
      "https://images.unsplash.com/photo-1533089860892-a7c6f0a88666?q=80&w=1200&auto=format&fit=crop",
  },
  "trans-hub-meetup": {
    slug: "trans-hub-meetup",
    type: "meetup",
    gatheringFamily: "meet",
    date: demoStartOf("trans-hub-meetup"),
    title: "Trans & NB Hub: Monthly Meetup",
    hood: "Arroios",
    host: "Trans & NB Hub",
    hostSlug: "",
    spots: { key: "gatherings:spots.openToAll" },
    ctaKey: "gatherings:cta.rsvp",
    body: "A relaxed monthly evening for trans and non-binary folks to land, breathe, and be among people who get it. No agenda beyond company: tea, snacks, and whatever the room wants to talk about. New faces are always welcome; you can sit quietly until you feel like talking.",
    coverImageUrl:
      "https://images.unsplash.com/photo-1517457373958-b7bdd4587205?q=80&w=1200&auto=format&fit=crop",
  },
  "skills-exchange-intro": {
    slug: "skills-exchange-intro",
    type: "workshop",
    gatheringFamily: "learn",
    date: demoStartOf("skills-exchange-intro"),
    title: "Skills Exchange: Intro Session",
    hood: "Príncipe Real",
    host: "QueerPulse",
    hostSlug: "",
    spots: { key: "gatherings:spots.spotsLeft", values: { count: 12 } },
    ctaKey: "gatherings:cta.reserveSpot",
    body: "An introduction to the QueerPulse skills barter: how to offer what you know, ask for what you need, and trade without money changing hands. We'll walk through real examples from the network and help you post your first offer by the end of the hour.",
    coverImageUrl:
      "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?q=80&w=1200&auto=format&fit=crop",
  },
  "queer-parent-network": {
    slug: "queer-parent-network",
    type: "meetup",
    gatheringFamily: "meet",
    date: demoStartOf("queer-parent-network"),
    title: "Queer Parent Network: First Meetup",
    hood: "Estrela",
    host: "QueerPulse",
    hostSlug: "",
    spots: { key: "gatherings:spots.familyFriendly" },
    ctaKey: "gatherings:cta.rsvp",
    body: "The first event of the Queer Parent Network: for LGBTQ+ parents, carers, and those thinking about it. Kids welcome; there's a corner of the park with shade and space to run. Come swap notes on schools, doctors, and the small daily logistics of raising a family here.",
    coverImageUrl:
      "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?q=80&w=1200&auto=format&fit=crop",
  },
  "trans-mutual-aid": {
    slug: "trans-mutual-aid",
    type: "mutual-aid",
    gatheringFamily: "care",
    date: demoStartOf("trans-mutual-aid"),
    title: "Trans Mutual Aid: Open Meeting",
    hood: "Mouraria",
    host: "Trans Mutual Aid Lisboa",
    hostSlug: "",
    spots: { key: "gatherings:spots.openToAll" },
    ctaKey: "gatherings:cta.rsvp",
    body: "An open organising meeting for the trans mutual aid fund: where requests are reviewed, money is pooled, and the next month's priorities get set together. Everyone has a voice. If you need support or want to give it, this is the room where both happen.",
    coverImageUrl:
      "https://images.unsplash.com/photo-1524230572899-a752b3835840?q=80&w=1200&auto=format&fit=crop",
  },
  "queer-elders-social": {
    slug: "queer-elders-social",
    type: "mixer",
    gatheringFamily: "meet",
    date: demoStartOf("queer-elders-social"),
    title: "Queer Elders: Monthly Social",
    hood: "Chiado",
    host: "Queer Elders Lisboa",
    hostSlug: "",
    spots: { key: "gatherings:spots.openToAll" },
    ctaKey: "gatherings:cta.rsvp",
    body: "An unhurried afternoon for queer elders and the friends who love them: coffee, cake, and the kind of stories that don't get told often enough. Intergenerational guests welcome. Step-free venue with seating throughout.",
    coverImageUrl:
      "https://images.unsplash.com/photo-1543269865-cbf427effbad?q=80&w=1200&auto=format&fit=crop",
  },
  "wellbeing-ama": {
    slug: "wellbeing-ama",
    type: "talk-or-panel",
    gatheringFamily: "learn",
    date: demoStartOf("wellbeing-ama"),
    title: "Wellbeing Q&A: Therapist AMA",
    hood: "Online",
    host: "QueerPulse",
    hostSlug: "",
    spots: { key: "gatherings:spots.online" },
    ctaKey: "gatherings:cta.joinOnline",
    body: "A live, anonymous Q&A with a queer-affirming therapist from the QueerPulse wellbeing network. Bring your questions about burnout, anxiety, identity, relationships, or just listen. Submit questions ahead of time or in the chat; nothing is named or recorded.",
    coverImageUrl:
      "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?q=80&w=1200&auto=format&fit=crop",
  },
  "queer-runners-run": {
    slug: "queer-runners-run",
    type: "run-club",
    gatheringFamily: "move",
    date: demoStartOf("queer-runners-run"),
    title: "Queer Runners: End-of-Month Run",
    hood: "Tejo path",
    host: "Queer Runners",
    hostSlug: "",
    communitySlug: "queer-runners",
    community: {
      slug: "queer-runners",
      name: "Queer Runners Lisboa",
      accessTier: "public",
    },
    // Hosted together with the Hub, which the demo viewer moderates, so the
    // sidebar offers "Remove our community" in demo.
    guestCommunities: [
      {
        id: "demo-collab-trans-hub-run",
        slug: "trans-hub",
        name: "Trans & Non-Binary Hub",
        accessTier: "public",
        viewerManages: true,
        avatarImageUrl: null,
      },
    ],
    spots: { key: "gatherings:spots.allPaces" },
    ctaKey: "gatherings:cta.rsvp",
    body: "A flat, friendly 5K along the river to close out the month: all paces, walkers included, no one left behind. We meet by the water, run loose, and finish with coffee. First-timers, say hi when you arrive and we'll pair you up.",
    coverImageUrl:
      "https://images.unsplash.com/photo-1528605248644-14dd04022da1?q=80&w=1200&auto=format&fit=crop",
  },
  "queer-youth-gathering": {
    slug: "queer-youth-gathering",
    type: "meetup",
    gatheringFamily: "meet",
    date: demoStartOf("queer-youth-gathering"),
    title: "Queer Youth Network: First Event",
    hood: "Arroios",
    host: "Queer Youth Network",
    hostSlug: "",
    spots: { key: "gatherings:spots.ages1625" },
    ctaKey: "gatherings:cta.rsvp",
    body: "The opening event of the Queer Youth Network, for LGBTQ+ people aged 16–25. A safe, low-key space to meet others, share what you're into, and shape what the group becomes. Facilitated by trained volunteers. Snacks provided.",
    coverImageUrl:
      "https://images.unsplash.com/photo-1531482615713-2afd69097998?q=80&w=1200&auto=format&fit=crop",
  },
  "disability-access-talk": {
    slug: "disability-access-talk",
    type: "discussion",
    gatheringFamily: "learn",
    date: demoStartOf("disability-access-talk"),
    title: "Disability & Access: Open Conversation",
    hood: "Online",
    host: "QueerPulse",
    hostSlug: "",
    spots: { key: "gatherings:spots.online" },
    ctaKey: "gatherings:cta.joinOnline",
    body: "An open conversation about disability, access, and chronic illness in queer community: what works, what doesn't, and what we want QueerPulse to do better. Live captions provided. Your input shapes the network's access commitments for the year.",
    coverImageUrl:
      "https://images.unsplash.com/photo-1560439514-4e9645039924?q=80&w=1200&auto=format&fit=crop",
  },
  "legal-clinic": {
    slug: "legal-clinic",
    type: "clinic",
    gatheringFamily: "care",
    date: demoStartOf("legal-clinic"),
    title: "Free Legal Clinic",
    hood: "Intendente",
    host: "Community legal volunteers",
    hostSlug: "",
    spots: { key: "gatherings:spots.byAppointment" },
    ctaKey: "gatherings:cta.bookSlot",
    body: "Free, confidential one-to-one sessions with volunteer lawyers from the queer community: name changes, residency, discrimination, housing, and more. Twenty-minute slots, booked in advance. Bring any relevant paperwork; everything discussed stays private.",
    coverImageUrl:
      "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?q=80&w=1200&auto=format&fit=crop",
  },
  "queer-choir-rehearsal": {
    slug: "queer-choir-rehearsal",
    type: "open-rehearsal",
    gatheringFamily: "watch",
    date: demoStartOf("queer-choir-rehearsal"),
    title: "Queer Choir: Monthly Rehearsal",
    hood: "Príncipe Real",
    host: "Lisbon Queer Choir",
    hostSlug: "",
    spots: { key: "gatherings:spots.noAudition" },
    ctaKey: "gatherings:cta.rsvp",
    body: "Monthly rehearsal of the Lisbon Queer Choir: no audition, no sheet-music required, every voice welcome. We warm up together, learn by ear, and build toward the season's performances. Come for one song or stay for all of them.",
    coverImageUrl:
      "https://images.unsplash.com/photo-1478147427282-58a87a120781?q=80&w=1200&auto=format&fit=crop",
  },
  "resource-library-launch": {
    slug: "resource-library-launch",
    type: "launch",
    gatheringFamily: "organise",
    date: demoStartOf("resource-library-launch"),
    title: "Resource Library Launch: Live Q&A",
    hood: "Online",
    host: "QueerPulse",
    hostSlug: "",
    spots: { key: "gatherings:spots.online" },
    ctaKey: "gatherings:cta.joinOnline",
    body: "A live walkthrough of the new QueerPulse Resource Library (health, legal, housing, and community guides gathered in one place) followed by an open Q&A. Tell us what's missing; the first round of additions comes straight from this call.",
    coverImageUrl:
      "https://images.unsplash.com/photo-1487956382158-bb926046304a?q=80&w=1200&auto=format&fit=crop",
  },
  "micro-grants-office-hours": {
    slug: "micro-grants-office-hours",
    type: "office-hours",
    gatheringFamily: "care",
    date: demoStartOf("micro-grants-office-hours"),
    title: "Micro-Grants: Q3 Open Office Hours",
    hood: "Online",
    host: "QueerPulse",
    hostSlug: "",
    spots: { key: "gatherings:spots.dropIn" },
    ctaKey: "gatherings:cta.joinOnline",
    body: "Drop-in office hours for the Q3 micro-grants round. Bring a half-formed idea or a nearly-finished application and we'll help you shape it. No project is too small. The grants fund community projects up to €500, no strings, quick turnaround.",
    coverImageUrl:
      "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?q=80&w=1200&auto=format&fit=crop",
  },
  "queer-of-colour-gathering": {
    slug: "queer-of-colour-gathering",
    type: "meetup",
    gatheringFamily: "meet",
    date: demoStartOf("queer-of-colour-gathering"),
    title: "Queer & of Colour: Monthly Event",
    hood: "Intendente",
    host: "Queer & of Colour Collective",
    hostSlug: "",
    spots: { key: "gatherings:spots.openToAll" },
    ctaKey: "gatherings:cta.rsvp",
    // RSVPs on another site, so demo mode shows the external RSVP buttons.
    // Open to all with no capacity, the shape such an event takes here.
    externalRsvpUrl:
      "https://shotgun.live/events/queer-and-of-colour-monthly-event",
    body: "A monthly event centring QTIBIPOC experiences: food, music, and conversation in a space made by and for queer and trans people of colour. Allies who are invited by a member are welcome. Come as you are; this is a place to exhale.",
    coverImageUrl:
      "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?q=80&w=1200&auto=format&fit=crop",
  },
  "queer-night-swim": {
    slug: "queer-night-swim",
    type: "swim",
    gatheringFamily: "move",
    formatDetails: { terrain: "flat", isBeginnerFriendly: true },
    date: new Date(2026, 5, 22),
    title: "Queer Night Swim",
    hood: "Piscina Municipal, Anjos",
    host: "Queer Swimmers Lisboa",
    hostSlug: "",
    spots: { key: "gatherings:spots.going", values: { count: 12 } },
    ctaKey: "gatherings:cta.illBeThere",
    body: "A laid-back evening swim for the queer community: lengths if you want them, floating and chatting if you don't. The lifeguarded municipal pool is ours for the hour after closing. Bring a suit and a towel; everything else is optional. New swimmers and nervous ones especially welcome.",
  },
  "queer-book-club": {
    slug: "queer-book-club",
    type: "book-club",
    gatheringFamily: "learn",
    date: new Date(2026, 6, 19),
    title: "Queer Book Club: July",
    hood: "LX Factory, Alcântara",
    host: "QueerPulse",
    hostSlug: "",
    spots: { key: "gatherings:spots.going", values: { count: 12 } },
    ctaKey: "gatherings:cta.rsvp",
    body: "This month we're reading a queer classic and meeting in the courtyard at LX Factory to talk it over. You don't need to have finished the book, or even started it, to come along. Wine, snacks, and an easy conversation from 6pm. The next read gets picked together at the end.",
  },
  // ── Community calendar gatherings that had no detail page ──
  // These four calendar cards used to link at the retired standalone `/event`
  // prototype. They now open their own detail, so no two cards in the demo
  // calendar resolve to the same gathering. `peer-support-circle` is also the
  // target of the peer-support story in `topics.data.tsx`.
  "lgbtq-support-circle": {
    slug: "lgbtq-support-circle",
    type: "support-circle",
    gatheringFamily: "care",
    date: demoStartOf("lgbtq-support-circle"),
    title: "LGBTQ+ Support Circle",
    hood: "Intendente",
    host: "Lisbon Queer Support",
    hostSlug: "",
    spots: { key: "gatherings:spots.openToAll" },
    ctaKey: "gatherings:cta.rsvp",
    body: "A facilitated evening circle for whatever you are carrying: coming out, family, work, dysphoria, or nothing you can name yet. Two trained facilitators hold the room and read the safer-space norms at the start. Nobody has to speak. Tea from 6:15pm, circle at 6:30, finished by 8.",
    coverImageUrl:
      "https://images.unsplash.com/photo-1591115765373-5207764f72e7?q=80&w=1200&auto=format&fit=crop",
  },
  "queer-film-moonlight": {
    slug: "queer-film-moonlight",
    type: "screening",
    gatheringFamily: "watch",
    date: demoStartOf("queer-film-moonlight"),
    title: "Queer Film Screening: “Moonlight”",
    hood: "Príncipe Real",
    host: "QueerPulse Cinema",
    hostSlug: "",
    spots: {
      key: "gatherings:spots.goingWithPrice",
      values: { count: 55, priceEur: 8 },
    },
    ctaKey: "gatherings:cta.reserveSeat",
    body: "Barry Jenkins' “Moonlight” on a proper screen, followed by a slow conversation in the bar for anyone who wants to stay. Content note: childhood neglect and a scene of homophobic violence. Doors at 7:30, film at 8. Tickets are €8 in advance or on the door; no one is turned away for lack of funds.",
    coverImageUrl:
      "https://images.unsplash.com/photo-1478720568477-152d9b164e26?q=80&w=1080&h=1350&auto=format&fit=crop",
  },
  "queer-youth-monthly": {
    slug: "queer-youth-monthly",
    type: "meetup",
    gatheringFamily: "meet",
    date: demoStartOf("queer-youth-monthly"),
    title: "Queer Youth: Monthly Event",
    hood: "Lisbon",
    host: "Queer Youth Network",
    hostSlug: "",
    spots: { key: "gatherings:spots.ages1625" },
    ctaKey: "gatherings:cta.rsvp",
    body: "The Queer Youth Network's regular monthly meet, picking up where the opening event left off. For LGBTQ+ people aged 16-25: a check-in, games, and whatever the group chose to do this month. Facilitated by trained volunteers. Snacks provided, and the venue goes out to members a week ahead.",
    coverImageUrl:
      "https://images.unsplash.com/photo-1543007630-9710e4a00a20?q=80&w=1200&auto=format&fit=crop",
  },
  "peer-support-circle": {
    slug: "peer-support-circle",
    type: "support-circle",
    gatheringFamily: "care",
    date: demoStartOf("peer-support-circle"),
    title: "Peer Support Circle: Open Session",
    hood: "Estrela",
    host: "Lisbon Queer Support",
    hostSlug: "",
    spots: { key: "gatherings:spots.dropIn" },
    ctaKey: "gatherings:cta.rsvp",
    body: "The open-door session of a circle that has run every week for over a year. Confidential, facilitated, and yours to use as you need it: come once, come every week, or sit quietly at the back. No referral and no commitment. Doors from 6:15pm, circle at 6:30. Step-free venue.",
    coverImageUrl:
      "https://images.unsplash.com/photo-1571260899304-425eee4c7efc?q=80&w=1200&auto=format&fit=crop",
  },
  // ── Subjects for stories and lifecycle demos that link a gathering ──
  // The first four back the "event" posts in `topics.data.tsx`; the last two
  // are the subjects `DEMO_GATHERING_SLUGS` puts in the URL for the recap,
  // manage, cancelled, photos and co-host-invite demos. Those pages render
  // their own static data, so they never showed a wrong gathering, but the
  // slug still reaches `resolveGathering` through `useEvent`, and the detail
  // page reads it if anyone opens one of those URLs directly.
  "coop-info-night": {
    slug: "coop-info-night",
    type: "info-night",
    gatheringFamily: "learn",
    date: new Date(2026, 5, 17),
    title: "Co-op Info Night: Buying a Building Together",
    hood: "Arroios",
    host: "Rainbow Roots Co-op",
    hostSlug: "",
    spots: { key: "gatherings:spots.spotsLeft", values: { count: 5 } },
    ctaKey: "gatherings:cta.rsvp",
    body: "Nine households have committed to a shared-ownership co-op, and the second round is opening. This is the evening where the numbers get shown in full: the deposit per household, what the bank actually said, and what happens if someone needs to leave. Bring your questions and your scepticism. Nobody signs anything on the night.",
  },
  "name-change-clinic": {
    slug: "name-change-clinic",
    type: "clinic",
    gatheringFamily: "care",
    date: new Date(2026, 5, 21),
    title: "Name-Change Clinic",
    hood: "Arroios",
    host: "Trans Hub",
    hostSlug: "",
    spots: { key: "gatherings:spots.spotsLeft", values: { count: 9 } },
    ctaKey: "gatherings:cta.bookSlot",
    body: "One-to-one sessions with volunteers who have been through the Portuguese name-change process themselves. You leave with your own route mapped: which office, which form, which order, and what each step costs. Free and trans-led, running monthly since 2024. Bring whatever paperwork you already have. No records are kept.",
  },
  "open-clinic-night": {
    slug: "open-clinic-night",
    type: "clinic",
    gatheringFamily: "care",
    date: new Date(2026, 5, 12),
    title: "Open Clinic Night",
    hood: "Arroios",
    host: "Trans Hub",
    hostSlug: "",
    spots: { key: "gatherings:spots.spotsLeft", values: { count: 14 } },
    ctaKey: "gatherings:cta.rsvp",
    body: "Dr. Inês Pereira and a pharmacist from Farmácia do Carmo take over the community café's back room for two hours of free consultation. Prescriptions, interactions, and monitoring are the questions that come up most. Twenty-two slots, RSVP required so the queue stays short. No records are kept. Bring a list; nothing is too small to ask.",
  },
  "trans-djs-warehouse": {
    slug: "trans-djs-warehouse",
    type: "club-night",
    gatheringFamily: "music",
    formatDetails: { isAdultsOnly: true, isSoberFriendly: true },
    date: new Date(2026, 5, 26),
    title: "Warehouse Party: Trans DJs Only",
    hood: "Marvila",
    host: "Trans DJs Lisboa",
    hostSlug: "",
    communitySlug: "trans-hub",
    community: {
      slug: "trans-hub",
      name: "Trans & Non-Binary Hub",
      accessTier: "request",
    },
    spots: { key: "gatherings:spots.going", values: { count: 62 } },
    ctaKey: "gatherings:cta.illBeThere",
    body: "A night in a Marvila warehouse with a trans-only booth and a door policy that is actually enforced. Trained welfare staff are on site until the end, there is a quiet room upstairs whenever you need it, and water stays free all night. The address goes out to confirmed guests on the day. Bring your people and look after each other.",
  },
  "pride-brunch-jun": {
    slug: "pride-brunch-jun",
    type: "brunch",
    gatheringFamily: "eat",
    date: PRIDE_BRUNCH_JUNE_START,
    title: "Pride Brunch: June Edition",
    hood: "Príncipe Real",
    host: "Sofia Rodrigues",
    hostSlug: "",
    // Led by a community the demo viewer moderates, so the demo Manage page
    // (`DEMO_GATHERING_SLUGS.manage`) opens its guest field unlocked over the
    // rows in `eventGuestCommunities.data.ts`. Only the accepted guest shows
    // here.
    communitySlug: "queer-runners",
    community: {
      slug: "queer-runners",
      name: "Queer Runners Lisboa",
      accessTier: "public",
    },
    guestCommunities: [
      {
        id: "demo-collab-trans-hub",
        slug: "trans-hub",
        name: "Trans & Non-Binary Hub",
        accessTier: "public",
        viewerManages: true,
        avatarImageUrl: null,
      },
    ],
    spots: { key: "gatherings:spots.going", values: { count: 38 } },
    ctaKey: "gatherings:cta.rsvp",
    body: "Three hours on the terrace at A Cevicheria: one long table, food that keeps arriving, and the easy work of introducing people who have so far only seen each other's profiles. Thirty-eight came in June. Come on your own if you like; you will not be on your own for long.",
  },
  "atelier-pulso-jul": {
    slug: "atelier-pulso-jul",
    type: "studio-visit",
    gatheringFamily: "make",
    date: new Date(2026, 6, 19),
    title: "Atelier Pulso: July Open Hours",
    hood: "Largo do Carmo",
    host: "Marta Reis",
    hostSlug: "",
    spots: { key: "gatherings:spots.spotsLeft", values: { count: 6 } },
    ctaKey: "gatherings:cta.requestSpot",
    body: "The rescheduled open hours at Atelier Pulso, after a chest cold took June out. Marta walks through the presses, the paper stock, and what riso actually costs to run, with the new press installed in time. Small group, five euros on the door, and every cent of it goes back into ink.",
  },
  // ── Detail pages for the member's own "My Events" dashboard ──
  // Each card in /account/events links here via its `slug`.
  "stone-butch-blues": {
    slug: "stone-butch-blues",
    type: "book-club",
    gatheringFamily: "learn",
    date: new Date(2026, 5, 29),
    title: "Queer Book Club: “Stone Butch Blues”",
    hood: "Mouraria",
    host: "Lisbon Queer Reads",
    hostSlug: "",
    spots: { key: "gatherings:spots.going", values: { count: 11 } },
    ctaKey: "gatherings:cta.rsvp",
    body: "We're sitting with Leslie Feinberg's “Stone Butch Blues” this month: chapter ten through the end. Come whether you've finished or fallen behind; the conversation makes room for both. Tea from 6:45pm, discussion at 7. Room 2 on the first floor, step-free and sober throughout.",
  },
  "trans-joy-picnic": {
    slug: "trans-joy-picnic",
    type: "picnic",
    gatheringFamily: "eat",
    formatDetails: {
      bring: "A blanket, and something to share if you can spare it.",
    },
    date: new Date(2026, 5, 30),
    title: "Trans Joy Picnic",
    hood: "Jardim da Estrela",
    host: "Trans Lisbon",
    hostSlug: "",
    spots: {
      key: "gatherings:spots.goingWithWaitlist",
      values: { count: 18, waitlist: 4 },
    },
    ctaKey: "gatherings:cta.rsvp",
    body: "A slow afternoon in the shade at Jardim da Estrela: blankets, snacks to share, and the easy company of trans and non-binary folks and the people who love them. There's a quiet corner away from the crowd if you need it. Step-free paths throughout. Bring what you can; there's always plenty to go round.",
  },
  "sober-queers-supper": {
    slug: "sober-queers-supper",
    type: "supper-club",
    gatheringFamily: "eat",
    date: new Date(2026, 6, 5),
    title: "Sober Queers Supper Club",
    hood: "Príncipe Real",
    host: "Sober Queers",
    hostSlug: "",
    spots: { key: "gatherings:spots.waitlistOpen" },
    ctaKey: "gatherings:cta.joinWaitlist",
    body: "A shared dinner for sober and sober-curious queers: no pressure, no explaining yourself, just a good table and people who get it. Content note: open talk about recovery and addiction. The room is full this month, but the waitlist moves; we'll be in touch the moment a seat opens.",
  },
  "queer-karaoke-night": {
    slug: "queer-karaoke-night",
    type: "karaoke",
    gatheringFamily: "music",
    date: demoStartOf("queer-karaoke-night"),
    title: "Queer Karaoke Night",
    hood: "Bairro Alto",
    host: "QueerPulse Nightlife",
    hostSlug: "",
    spots: { key: "gatherings:spots.going", values: { count: 28 } },
    ctaKey: "gatherings:cta.rsvp",
    body: "Bring a power ballad, a guilty pleasure, or just your loudest cheering voice. A warm, no-judgement night of queer karaoke at Purex in Bairro Alto: every voice welcome, every key forgiven. Songbook opens at 9. Stay for one number or close the place down.",
    coverImageUrl:
      "https://images.unsplash.com/photo-1516280440614-37939bbacd81?q=80&w=1200&auto=format&fit=crop",
  },
  "queer-film-tangerine": {
    slug: "queer-film-tangerine",
    type: "screening",
    gatheringFamily: "watch",
    formatDetails: { runtimeMinutes: 88 },
    date: new Date(2026, 6, 2),
    title: "Queer Film Night: “Tangerine”",
    hood: "Avenida da Liberdade",
    host: "QueerPulse Cinema",
    hostSlug: "",
    spots: {
      key: "gatherings:spots.goingWithPrice",
      values: { count: 24, priceEur: 6 },
    },
    ctaKey: "gatherings:cta.reserveSeat",
    body: "A big-screen evening with Sean Baker's “Tangerine” at Cinema São Jorge, followed by an unhurried conversation in the foyer. Content note: brief scenes of transphobic violence. Doors at 7:30, film at 8. Tickets are €6 on the door or in advance; no one turned away for lack of funds.",
  },
  "drag-brunch-tia-maria": {
    slug: "drag-brunch-tia-maria",
    type: "brunch",
    gatheringFamily: "eat",
    date: new Date(2026, 6, 4),
    title: "Drag Brunch with Tia Maria",
    hood: "Santa Apolónia",
    host: "QueerPulse Nightlife",
    hostSlug: "",
    spots: {
      key: "gatherings:spots.goingPayWhatYouCan",
      values: { count: 32 },
    },
    ctaKey: "gatherings:cta.rsvp",
    body: "Bottomless eggs, a riverside view, and Tia Maria holding court from noon. A loud, loving daytime drag brunch at Lux Frágil: pay what you can, tip if you're flush, dance if the spirit moves you. Step-free access and a safer-space policy in place.",
  },
  "queer-craft-market": {
    slug: "queer-craft-market",
    type: "market",
    gatheringFamily: "organise",
    date: new Date(2026, 6, 4),
    title: "Queer Craft Market",
    hood: "Alcântara",
    host: "QueerPulse Makers",
    hostSlug: "",
    spots: { key: "gatherings:spots.going", values: { count: 40 } },
    ctaKey: "gatherings:cta.rsvp",
    body: "Forty makers, one sunny courtyard at LX Factory: ceramics, zines, prints, jewellery, and a fair amount of impulse buying. Come meet the queer artists behind the work, swap notes, and find something made by hand. Step-free throughout; bring cash and a tote.",
  },
  "mutual-aid-groceries": {
    slug: "mutual-aid-groceries",
    type: "mutual-aid",
    gatheringFamily: "care",
    date: new Date(2026, 6, 11),
    title: "Mutual Aid Circle: groceries run",
    hood: "Anjos",
    host: "Mutual Aid Lisbon",
    hostSlug: "",
    spots: { key: "gatherings:spots.going", values: { count: 9 } },
    ctaKey: "gatherings:cta.rsvp",
    body: "We pool what we have and sort it into bags for neighbours who asked this month: a couple of hours of easy, practical solidarity at Casa do Comum. No experience needed; we'll show you the ropes. Step-free venue, masks encouraged. Many hands make it quick.",
  },
  "poly-open-discussion": {
    slug: "poly-open-discussion",
    type: "discussion",
    gatheringFamily: "learn",
    date: new Date(2026, 6, 18),
    title: "Poly & Open Relationships Discussion Circle",
    hood: "Online",
    host: "Sober Queers",
    hostSlug: "",
    spots: { key: "gatherings:spots.goingOnline", values: { count: 7 } },
    ctaKey: "gatherings:cta.rsvp",
    body: "A facilitated, gentle conversation about polyamory, open relationships, and everything that doesn't fit a tidy script. Co-hosted on Zoom, cameras optional, safer-space norms read at the top. Bring a question or just listen. The join link arrives the morning of.",
  },
  "newcomers-mixer-july": {
    slug: "newcomers-mixer-july",
    type: "mixer",
    gatheringFamily: "meet",
    date: new Date(2026, 6, 20),
    title: "Newcomers Mixer: July",
    hood: "Mouraria",
    host: "Newcomers",
    hostSlug: "",
    spots: { key: "gatherings:spots.goingSoFar", values: { count: 5 } },
    ctaKey: "gatherings:cta.rsvp",
    body: "New to the city, new to the network, or just ready to meet some people. This one's for you. A low-key evening at A Tasca in Mouraria with a host who'll actually introduce you around. Step-free and sober-friendly. Arrive whenever; we'll be the warm table in the corner.",
  },
  // Last, so the house music events never lead the registry or its rails.
  ...HOUSE_MUSIC_DEMO_DETAILS,
};

export const defaultGatheringSlug = "supper-club-12";

// Gathering path builders live in `gatheringPaths.ts` (no mocks attached);
// re-exported here so existing importers keep working.
export {
  gatheringShortId,
  gatheringSlugFromParam,
  gatheringPath,
  CREATE_GATHERING_COMMUNITY_PARAM,
  createGatheringPath,
  DUPLICATE_GATHERING_PARAM,
  duplicateGatheringPath,
  gatheringRecapPath,
  gatheringCancelledPath,
  manageGatheringPath,
  gatheringPhotosPath,
  coHostInvitePath,
  gatheringShareUrl,
  gatheringShareDisplayUrl,
} from "./gatheringPaths";

/**
 * The concrete gathering each lifecycle page renders in demo mode. The pages
 * keep static data, so links to them build a real subject slug from here rather
 * than resolving the URL param (they don't read it yet).
 */
export const DEMO_GATHERING_SLUGS = {
  manage: "pride-brunch-jun",
  dashboard: "pride-brunch-jun",
  recap: "pride-brunch-jun",
  cancelled: "atelier-pulso-jul",
  photos: "open-clinic-night",
  coHostInvite: "open-clinic-night",
} as const;

/** Slugs already reported by `warnIfUnresolvedGathering`, so a re-render or a
 *  second visit to the same bad link warns once rather than every time. */
const warnedGatheringSlugs = new Set<string>();

/**
 * The demo registry answers every slug, because a visitor must never meet an
 * error page in a prototype. That safety net also hides a mistyped or
 * never-written slug: the link works, and quietly opens the wrong gathering.
 * In dev, say so, so a bad `gatheringPath("...")` surfaces while it is being
 * written instead of at review. Silent in production, by design.
 */
function warnIfUnresolvedGathering(param: string): void {
  if (!import.meta.env.DEV || warnedGatheringSlugs.has(param)) return;
  warnedGatheringSlugs.add(param);
  console.warn(
    `[gatherings] "${param}" matches no key of gatheringDetails; the demo ` +
      `falls back to "${defaultGatheringSlug}", so this link opens the wrong ` +
      `gathering. Add the entry, or point the link at a real slug.`,
  );
}

/**
 * Resolve a `:slug` route param (`<slug>-<shortId>`) back to a gathering.
 *
 * The final `return` is a deliberate fallback, and it MASKS A BAD SLUG: any
 * param that matches nothing still renders the default gathering. Callers must
 * verify their own slug is a key of `gatheringDetails` (a dev-only warning
 * fires when it is not).
 */
export function resolveGathering(param: string | undefined): GatheringDetail {
  if (param) {
    const slug = gatheringSlugFromParam(param);
    if (gatheringDetails[slug]) return gatheringDetails[slug];
    warnIfUnresolvedGathering(param);
  }
  return gatheringDetails[defaultGatheringSlug]!;
}

/** Official QueerPulse event vs member/community-created gathering. */
export function gatheringKind(g: GatheringDetail): "event" | "gathering" {
  return g.host === "QueerPulse" ? "event" : "gathering";
}

/**
 * The two instants any "is this on?" question needs: when a gathering starts,
 * and when it ends if the host said so. `GatheringDetail` and `CalendarEvent`
 * both satisfy this, so one set of schedule predicates serves the detail page,
 * the hub board, the calendar grid and the feed sidebar alike.
 */
export interface GatheringSpan {
  date: Date;
  endAt?: Date;
}

/** When a gathering is over. One with no stated end is treated as ending at
 *  its start, which is what every demo mock carries and what the backend's own
 *  `hasEnded` assumes. No default duration is invented here. */
export function gatheringEndInstant(span: GatheringSpan): Date {
  return span.endAt ?? span.date;
}

/** Has this gathering ended? Prefers the real end instant when the live API
 *  provided one, falling back to the start `date`: every demo mock only has a
 *  `date`, so a past-dated demo gathering still counts as ended. Backs
 *  `GatheringPerformerNudge` (Personas Phase 5, Moment 5) and every "still
 *  upcoming" filter on the hub, the calendar and the feed sidebar. */
export function gatheringHasEnded(
  span: GatheringSpan,
  now: Date = new Date(),
): boolean {
  return gatheringEndInstant(span).getTime() < now.getTime();
}

/**
 * Is this gathering under way right now: started, and not yet over?
 *
 * A gathering with no stated end is never under way, so an overnight party
 * carrying a real `endAt` earns the state while every mock without one behaves
 * exactly as it did before this existed.
 */
export function gatheringIsUnderWay(
  span: GatheringSpan,
  now: Date = new Date(),
): boolean {
  return (
    span.date.getTime() <= now.getTime() &&
    gatheringEndInstant(span).getTime() > now.getTime()
  );
}

// ── Community calendar events (month is 0-indexed) ──
export interface CalendarEvent {
  /** Start instant, including the clock time — rendered via `useFormat()`. */
  date: Date;
  /** End instant, when the host set one. Live only: the demo registry models a
   *  single `date` per gathering. This is what lets a board, a calendar cell or
   *  a sidebar row know a gathering is STILL RUNNING rather than guessing from
   *  its start, so an overnight party stays under "upcoming" until 04:00 and a
   *  three-day festival occupies all three of its days. */
  endAt?: Date;
  /** IANA zone the host scheduled this in, when the API carries one. Cards
   *  format `date` through it (see `eventZoneFormat`) so a gathering abroad
   *  reads in its own clock. Absent in the demo registry, where every mock
   *  gathering is already in the reader's own zone. */
  timezone?: string;
  org: string;
  orgColor: string;
  title: string;
  hood: string;
  to: string;
  /** Official QueerPulse event vs member/community-created gathering. */
  kind: "event" | "gathering";
  /** The host's profile slug, when the card names a host. Live only. Cards
   *  carry no co-host list, so this identifies the host alone. */
  hostSlug?: string;
  /** The gathering's FORMAT as stored: a curated catalog key, or the host's
   *  own words. Cards render it through `formatLabel`, so this is never a
   *  display string. */
  eventType?: string;
  /** The gathering's FAMILY, when it has one. */
  gatheringFamily?: GatheringFamily;
  /** The answers to this family's questions, when the card needs them. */
  formatDetails?: FormatDetails;
  /**
   * The host's own words about what it costs (LOC-18): "5 to 15 EUR sliding
   * scale", "pay what you can at the door". DISPLAY ONLY. This platform takes
   * no payment, so no card rendering this may offer to take one.
   */
  cost?: string;
  /** Whether `cost` reads as free (or was never set) — computed server-side by
   *  the same rule the "free" browse filter uses, so a chip can never
   *  disagree with the filter that produced the card. */
  isFree?: boolean;
  /** Paid events surface a sliding-scale / price pill. */
  ticketed?: boolean;
  /** Sliding-scale floor, in euros. Formatted at render, never baked. */
  priceMin?: number;
  /** Sliding-scale ceiling. Absent = a single fixed `priceMin`. */
  priceMax?: number;
  /** Cover artwork; when absent the card shows a tinted placeholder. */
  coverImageUrl?: string;
  /** Going/RSVP count, used only to weight highlight curation. */
  attendeeCount?: number;
  /** The gathering has been called off (PRD-181). Discovery lists never carry
   *  a cancelled row (the server filters them), but "going", "saved",
   *  "hosting" and "past" deliberately do, so the member is told rather than
   *  left with a row that quietly vanished. */
  cancelled?: boolean;
  /** Up to three theme keys the host pinned to the card, already narrowed to
   *  the vocabulary by the adapter. Live only: the demo registry carries none. */
  themes?: GatheringThemeKey[];
  /** How the gathering is paid for. DISPLAY ONLY, exactly like `cost`. Absent
   *  for a gathering written before the field existed. */
  costKind?: CostKind;
  /** The gathering's own slug, the one `to` was built from. What a card needs
   *  to act on the gathering in place (the hero's save toggle). */
  slug?: string;
  /** Whether the viewer has saved (bookmarked) this gathering. Absent reads
   *  as unsaved. */
  isBookmarked?: boolean;
  /** The name of the business that runs this gathering, for the card's
   *  "Run by" line. Absent for none. */
  runByName?: string;
  /** The lead community the card names ("With Queer Runners Lisboa"), and the
   *  one its menu can hide events from. Absent when the gathering has no lead
   *  community, or when the server withheld a private one from this viewer. */
  hostingCommunity?: { id: string; slug: string; name: string };
  /** True when at least one accepted guest community co-hosts the gathering
   *  with the lead. Set only when true: absent reads as false. */
  isCoHosted?: boolean;
}

const ACCENT = "var(--accent)";
const COMMUNITY = "var(--violet)";

/**
 * Org category colours shared between the calendar and the events list.
 * QueerPulse shows two kinds of things: gatherings we host, and gatherings
 * run by people in the community. Nothing here implies a formal partnership
 * with an outside organisation.
 */
export const orgColors = {
  queerpulse: ACCENT,
  community: COMMUNITY,
};

export const calendarEvents: CalendarEvent[] = [
  {
    date: PRIDE_BRUNCH_JUNE_START,
    org: "Community",
    orgColor: COMMUNITY,
    title: "Pride Brunch: June Edition",
    hood: "Príncipe Real",
    slug: "pride-brunch-jun",
    to: gatheringPath("pride-brunch-jun"),
    kind: "gathering",
    eventType: "brunch",
    gatheringFamily: "eat",
    attendeeCount: 38,
  },
  {
    date: demoStartOf("supper-club-12"),
    org: "QueerPulse",
    orgColor: ACCENT,
    title: "Queer Supper Club №12",
    hood: "Mouraria",
    slug: "supper-club-12",
    to: gatheringPath("supper-club-12"),
    kind: "gathering",
    eventType: "supper-club",
    gatheringFamily: "eat",
    ticketed: true,
    priceMin: 6,
    priceMax: 18,
    coverImageUrl:
      "https://images.unsplash.com/photo-1531058020387-3be344556be6?q=80&w=1200&auto=format&fit=crop",
    attendeeCount: 42,
  },
  {
    date: demoStartOf("trans-hub-meetup"),
    org: "Community",
    orgColor: COMMUNITY,
    title: "Trans & NB Hub: Monthly Meetup",
    hood: "Arroios",
    slug: "trans-hub-meetup",
    to: gatheringPath("trans-hub-meetup"),
    hostingCommunity: {
      id: demoCommunityId("trans-hub"),
      slug: "trans-hub",
      name: "Trans & Non-Binary Hub",
    },
    kind: "gathering",
    eventType: "meetup",
    gatheringFamily: "meet",
    coverImageUrl:
      "https://images.unsplash.com/photo-1517457373958-b7bdd4587205?q=80&w=1200&auto=format&fit=crop",
    attendeeCount: 28,
  },
  {
    date: demoStartOf("skills-exchange-intro"),
    org: "QueerPulse",
    orgColor: ACCENT,
    title: "Skills Exchange: Intro Session",
    hood: "Príncipe Real",
    slug: "skills-exchange-intro",
    to: gatheringPath("skills-exchange-intro"),
    kind: "event",
    eventType: "workshop",
    gatheringFamily: "learn",
    coverImageUrl:
      "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?q=80&w=1200&auto=format&fit=crop",
    attendeeCount: 19,
  },
  {
    date: demoStartOf("portfolio-night"),
    org: "QueerPulse",
    orgColor: ACCENT,
    title: "Portfolio Night: Designers & Photogs",
    hood: "Príncipe Real",
    slug: "portfolio-night",
    to: gatheringPath("portfolio-night"),
    hostingCommunity: {
      id: demoCommunityId("rainbow-arts"),
      slug: "rainbow-arts",
      name: "Rainbow Arts Collective",
    },
    isCoHosted: true,
    kind: "event",
    eventType: "mixer",
    gatheringFamily: "meet",
    ticketed: true,
    priceMin: 10,
    coverImageUrl:
      "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?q=80&w=1200&auto=format&fit=crop",
    attendeeCount: 61,
  },
  {
    date: demoStartOf("queer-history-walk"),
    org: "Community",
    orgColor: COMMUNITY,
    title: "Queer history walk: Mouraria",
    hood: "Mouraria",
    slug: "queer-history-walk",
    to: gatheringPath("queer-history-walk"),
    hostingCommunity: {
      id: demoCommunityId("queer-barreiro"),
      slug: "queer-barreiro",
      name: "Queer Barreiro",
    },
    kind: "gathering",
    eventType: "walk-or-hike",
    gatheringFamily: "move",
    attendeeCount: 9,
    runByName: "Lisboa Arco-Íris Walks",
  },
  {
    date: demoStartOf("queer-parent-network"),
    org: "QueerPulse",
    orgColor: ACCENT,
    title: "Queer Parent Network: First Meetup",
    hood: "Estrela",
    slug: "queer-parent-network",
    to: gatheringPath("queer-parent-network"),
    kind: "event",
    eventType: "meetup",
    gatheringFamily: "meet",
    coverImageUrl:
      "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?q=80&w=1200&auto=format&fit=crop",
    attendeeCount: 15,
  },
  {
    date: demoStartOf("lgbtq-support-circle"),
    org: "Community",
    orgColor: COMMUNITY,
    title: "LGBTQ+ Support Circle",
    hood: "Intendente",
    slug: "lgbtq-support-circle",
    to: gatheringPath("lgbtq-support-circle"),
    kind: "gathering",
    eventType: "support-circle",
    gatheringFamily: "care",
    coverImageUrl:
      "https://images.unsplash.com/photo-1591115765373-5207764f72e7?q=80&w=1200&auto=format&fit=crop",
  },
  {
    date: demoStartOf("trans-mutual-aid"),
    org: "Community",
    orgColor: COMMUNITY,
    title: "Trans Mutual Aid Open Meeting",
    hood: "Mouraria",
    slug: "trans-mutual-aid",
    to: gatheringPath("trans-mutual-aid"),
    kind: "gathering",
    eventType: "mutual-aid",
    gatheringFamily: "care",
    coverImageUrl:
      "https://images.unsplash.com/photo-1524230572899-a752b3835840?q=80&w=1200&auto=format&fit=crop",
    attendeeCount: 24,
  },
  {
    date: demoStartOf("studio-visit"),
    org: "QueerPulse",
    orgColor: ACCENT,
    title: "Inside Beatriz's Ceramics Studio",
    hood: "Graça",
    slug: "studio-visit",
    to: gatheringPath("studio-visit"),
    kind: "gathering",
    eventType: "studio-visit",
    gatheringFamily: "make",
    coverImageUrl:
      "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?q=80&w=1200&auto=format&fit=crop",
    attendeeCount: 12,
  },
  {
    date: demoStartOf("queer-elders-social"),
    org: "Community",
    orgColor: COMMUNITY,
    title: "Queer Elders: Monthly Social",
    hood: "Chiado",
    slug: "queer-elders-social",
    to: gatheringPath("queer-elders-social"),
    hostingCommunity: {
      id: demoCommunityId("queer-elders"),
      slug: "queer-elders",
      name: "Queer Elders",
    },
    kind: "gathering",
    eventType: "mixer",
    gatheringFamily: "meet",
    coverImageUrl:
      "https://images.unsplash.com/photo-1543269865-cbf427effbad?q=80&w=1200&auto=format&fit=crop",
    attendeeCount: 20,
  },
  {
    date: demoStartOf("queer-film-moonlight"),
    org: "Community",
    orgColor: COMMUNITY,
    title: "Queer Film Screening: Moonlight",
    hood: "Príncipe Real",
    slug: "queer-film-moonlight",
    to: gatheringPath("queer-film-moonlight"),
    kind: "gathering",
    eventType: "screening",
    gatheringFamily: "watch",
    ticketed: true,
    priceMin: 8,
    coverImageUrl:
      "https://images.unsplash.com/photo-1478720568477-152d9b164e26?q=80&w=1080&h=1350&auto=format&fit=crop",
    attendeeCount: 55,
  },
  {
    date: demoStartOf("wellbeing-ama"),
    org: "QueerPulse",
    orgColor: ACCENT,
    title: "Wellbeing Q&A: Therapist AMA",
    hood: "Online",
    slug: "wellbeing-ama",
    to: gatheringPath("wellbeing-ama"),
    kind: "event",
    eventType: "talk-or-panel",
    gatheringFamily: "learn",
    coverImageUrl:
      "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?q=80&w=1200&auto=format&fit=crop",
  },
  {
    date: demoStartOf("queer-runners-run"),
    org: "Community",
    orgColor: COMMUNITY,
    title: "Queer Runners: End-of-Month Run",
    hood: "Tejo path",
    slug: "queer-runners-run",
    to: gatheringPath("queer-runners-run"),
    hostingCommunity: {
      id: demoCommunityId("queer-runners"),
      slug: "queer-runners",
      name: "Queer Runners Lisboa",
    },
    isCoHosted: true,
    kind: "gathering",
    eventType: "run-club",
    gatheringFamily: "move",
    coverImageUrl:
      "https://images.unsplash.com/photo-1528605248644-14dd04022da1?q=80&w=1200&auto=format&fit=crop",
    attendeeCount: 33,
  },
  {
    date: demoStartOf("founders-breakfast"),
    org: "QueerPulse",
    orgColor: ACCENT,
    title: "Founders & Builders Breakfast",
    hood: "Marvila",
    slug: "founders-breakfast",
    to: gatheringPath("founders-breakfast"),
    kind: "event",
    eventType: "brunch",
    gatheringFamily: "eat",
    ticketed: true,
    priceMin: 15,
    coverImageUrl:
      "https://images.unsplash.com/photo-1533089860892-a7c6f0a88666?q=80&w=1200&auto=format&fit=crop",
    attendeeCount: 38,
  },
  {
    date: demoStartOf("queer-karaoke-night"),
    org: "Community",
    orgColor: COMMUNITY,
    title: "Queer Karaoke Night",
    hood: "Bairro Alto",
    slug: "queer-karaoke-night",
    to: gatheringPath("queer-karaoke-night"),
    hostingCommunity: {
      id: demoCommunityId("queer-barreiro"),
      slug: "queer-barreiro",
      name: "Queer Barreiro",
    },
    kind: "gathering",
    eventType: "karaoke",
    gatheringFamily: "music",
    coverImageUrl:
      "https://images.unsplash.com/photo-1516280440614-37939bbacd81?q=80&w=1200&auto=format&fit=crop",
    attendeeCount: 28,
  },
  {
    date: demoStartOf("queer-youth-gathering"),
    org: "Community",
    orgColor: COMMUNITY,
    title: "Queer Youth Network: First Event",
    hood: "Arroios",
    slug: "queer-youth-gathering",
    to: gatheringPath("queer-youth-gathering"),
    kind: "gathering",
    eventType: "meetup",
    gatheringFamily: "meet",
    coverImageUrl:
      "https://images.unsplash.com/photo-1531482615713-2afd69097998?q=80&w=1200&auto=format&fit=crop",
    attendeeCount: 26,
  },
  {
    date: demoStartOf("queer-youth-monthly"),
    org: "Community",
    orgColor: COMMUNITY,
    title: "Queer Youth: Monthly Event",
    hood: "Lisbon",
    slug: "queer-youth-monthly",
    to: gatheringPath("queer-youth-monthly"),
    kind: "gathering",
    eventType: "meetup",
    gatheringFamily: "meet",
    coverImageUrl:
      "https://images.unsplash.com/photo-1543007630-9710e4a00a20?q=80&w=1200&auto=format&fit=crop",
  },
  {
    date: demoStartOf("disability-access-talk"),
    org: "QueerPulse",
    orgColor: ACCENT,
    title: "Disability & Access: Open Conversation",
    hood: "Online",
    slug: "disability-access-talk",
    to: gatheringPath("disability-access-talk"),
    kind: "event",
    eventType: "discussion",
    gatheringFamily: "learn",
    coverImageUrl:
      "https://images.unsplash.com/photo-1560439514-4e9645039924?q=80&w=1200&auto=format&fit=crop",
  },
  {
    date: demoStartOf("legal-clinic"),
    org: "Community",
    orgColor: COMMUNITY,
    title: "Free Legal Clinic",
    hood: "Intendente",
    slug: "legal-clinic",
    to: gatheringPath("legal-clinic"),
    kind: "gathering",
    eventType: "clinic",
    gatheringFamily: "care",
    coverImageUrl:
      "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?q=80&w=1200&auto=format&fit=crop",
  },
  {
    date: demoStartOf("queer-choir-rehearsal"),
    org: "Community",
    orgColor: COMMUNITY,
    title: "Queer Choir Monthly Rehearsal",
    hood: "Príncipe Real",
    slug: "queer-choir-rehearsal",
    to: gatheringPath("queer-choir-rehearsal"),
    kind: "gathering",
    eventType: "open-rehearsal",
    gatheringFamily: "watch",
    coverImageUrl:
      "https://images.unsplash.com/photo-1478147427282-58a87a120781?q=80&w=1200&auto=format&fit=crop",
    attendeeCount: 22,
  },
  {
    date: demoStartOf("resource-library-launch"),
    org: "QueerPulse",
    orgColor: ACCENT,
    title: "Resource Library Launch: Live Q&A",
    hood: "Online",
    slug: "resource-library-launch",
    to: gatheringPath("resource-library-launch"),
    kind: "event",
    eventType: "launch",
    gatheringFamily: "organise",
    coverImageUrl:
      "https://images.unsplash.com/photo-1487956382158-bb926046304a?q=80&w=1200&auto=format&fit=crop",
  },
  {
    date: demoStartOf("peer-support-circle"),
    org: "Community",
    orgColor: COMMUNITY,
    title: "Peer Support Circle: Open Session",
    hood: "Estrela",
    slug: "peer-support-circle",
    to: gatheringPath("peer-support-circle"),
    kind: "gathering",
    eventType: "support-circle",
    gatheringFamily: "care",
    coverImageUrl:
      "https://images.unsplash.com/photo-1571260899304-425eee4c7efc?q=80&w=1200&auto=format&fit=crop",
  },
  {
    date: demoStartOf("micro-grants-office-hours"),
    org: "QueerPulse",
    orgColor: ACCENT,
    title: "Micro-Grants: Q3 Open Office Hours",
    hood: "Online",
    slug: "micro-grants-office-hours",
    to: gatheringPath("micro-grants-office-hours"),
    kind: "event",
    eventType: "office-hours",
    gatheringFamily: "care",
    coverImageUrl:
      "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?q=80&w=1200&auto=format&fit=crop",
  },
  {
    date: demoStartOf("queer-of-colour-gathering"),
    org: "Community",
    orgColor: COMMUNITY,
    title: "Queer & of Colour: Monthly Event",
    hood: "Intendente",
    slug: "queer-of-colour-gathering",
    to: gatheringPath("queer-of-colour-gathering"),
    kind: "gathering",
    eventType: "meetup",
    gatheringFamily: "meet",
    coverImageUrl:
      "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?q=80&w=1200&auto=format&fit=crop",
    attendeeCount: 31,
  },
];

export const calendarLegend = [
  { labelKey: "gatherings:calendar.legend.queerpulse", color: ACCENT },
  { labelKey: "gatherings:calendar.legend.community", color: COMMUNITY },
];
