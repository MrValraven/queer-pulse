import {
  apiGet,
  apiPost,
  apiPatch,
  apiPut,
  apiDelete,
} from "../../../shared/api/client";
import type { PoemBlock, PoemVersion } from "../poem/poemModel";
import type {
  TattooBookingRoute,
  TattooBooksStatus,
  TattooColour,
  TattooComfortOption,
  TattooConsultation,
  TattooCoverUpType,
  TattooFlashAvailability,
  TattooGuestSpotType,
  TattooHygienePractice,
  TattooScarWorkType,
  TattooShopProductType,
  TattooSkinTone,
  TattooWhatToSend,
} from "../skins/tattoo/tattooVocab.data";
import type { CropRect } from "../../../shared/components/ui/cropGeometry";
import type { StudioHeroChoice } from "../../studio/studioHeroChoice";
import type { ListingWorksAtDTO } from "../../marketing/listBusiness/api/listingTeam.types";
import type { CommunityKind } from "../../communities/api/communities.api";

// ── Wire DTOs (contract C3) ──────────────────────────────────────────────────
// These types are IDENTICAL to the backend `subprofile-response.ts` views. Keep
// them verbatim so the API, the public view, and the owner editor never drift.

export type Visibility = "open" | "network" | "private";
export type LinkVisibility = "linked" | "unlinked";
export type SubprofileStatus = "draft" | "published";

/** Phase 1b Shared Contract: why a public read is unreachable for THIS
 *  viewer, distinct from a genuine 404. Carried on a 403 response body as
 *  `{ restrictedState }` — see `usePublicSubprofile`'s `PublicSubprofileResult`
 *  and the demo mirror `resolvePublicAccessDemo` (`data/subprofiles.data.ts`).
 *  Declared here (the wire-contract file) rather than in either consumer, so
 *  the live hook and the demo resolver both import ONE definition instead of
 *  drifting apart. */
export type RestrictedState = "private" | "members_only" | "removed";

export type AccentKey = "plum" | "coral" | "jade" | "amber" | "violet";
export type AvailabilityKey = "open_to_collabs" | "booking" | "not_available";

export interface SocialLinkDTO {
  platform: string;
  urlOrHandle: string;
}

/** One resolved persona→entity link ("Part of"). Dropped server-side (on read)
 *  when the target no longer resolves or is block-filtered against the viewer. */
export interface AffiliationDTO {
  targetType: "event" | "community";
  targetSlug: string;
  role: string;
  name: string;
  imageUrl: string | null;
  /** A community target's kind. Absent from an older backend, which reads as a
   *  community. */
  kind?: CommunityKind;
}

/** Owner-authored input for `PUT /subprofiles/:id/affiliations` (replace-all). */
export interface AffiliationInputDTO {
  targetType: "event" | "community";
  targetSlug: string;
  role: string;
}

/** One target a persona may link, from `GET /subprofiles/:id/affiliation-options`:
 *  a community the signed-in owner is a member of, or an event they are going
 *  to (RSVP going, host, co-host, or on the lineup). Communities come first,
 *  alphabetical, then upcoming events soonest first, then past events newest
 *  first. */
export interface AffiliationOptionDTO {
  targetType: "event" | "community";
  targetSlug: string;
  name: string;
  imageUrl: string | null;
  /** ISO start instant for events; `null` for communities. */
  startsAt: string | null;
  /** Set on a community option: a community or a book club. Absent on events
   *  and from an older backend; read it with `readCommunityKind`. */
  kind?: CommunityKind;
}

/** One member's endorsement of a persona (returned by the endorsers list). */
export interface EndorserDTO {
  slug: string;
  name: string;
  avatarUrl: string | null;
  note: string | null;
}

/** One follower of a persona (returned by the OWNER-only followers list — see
 *  `getFollowers`). Deliberately note-less: following is a one-tap, contextless
 *  signal, unlike an endorsement. */
export interface FollowerDTO {
  slug: string;
  name: string;
  avatarUrl: string | null;
}

/** One resolved collaboration credit on an item ("with @handle"). Resolved
 *  server-side from the persisted handle — dropped on read if the handle no
 *  longer resolves or is block-filtered against the viewer. */
export interface CollaboratorDTO {
  handle: string;
  type: "member" | "persona";
  name: string;
  avatarUrl: string | null;
  slug: string | null; // member profile slug for /members/:slug; null for personas
}

export type SubprofileKind =
  | "developer"
  | "writer"
  | "musician"
  | "visual_artist"
  | "filmmaker"
  | "designer"
  | "maker"
  | "drag"
  | "dj"
  | "dancer"
  | "performer"
  | "photographer"
  | "videomaker"
  | "video_creator"
  | "short_form_creator"
  | "chef"
  | "mixologist"
  | "therapist"
  | "astrologer"
  | "generic"
  // Personas expansion — stage (new kinds)
  | "comedian"
  | "vocalist"
  | "burlesque"
  | "circus"
  | "spoken_word"
  | "host"
  | "voguer"
  // studio (new kinds)
  | "illustrator"
  | "tattoo_artist"
  | "animator"
  | "comic_artist"
  | "game_designer"
  | "artist_3d"
  | "printmaker"
  | "architect"
  // page (new kinds)
  | "journalist"
  | "poet"
  | "editor"
  | "screenwriter"
  | "translator"
  | "zinester"
  | "academic"
  // workshop (new kinds)
  | "ceramicist"
  | "jeweler"
  | "textile_artist"
  | "woodworker"
  | "florist"
  | "data_scientist"
  // practice (new kinds)
  | "coach"
  | "bodyworker"
  | "yoga_teacher"
  | "nutritionist"
  | "doula"
  | "personal_trainer"
  | "sex_educator"
  | "peer_support"
  // table (new kinds)
  | "baker"
  | "barista"
  | "brewer"
  | "sommelier"
  | "caterer"
  // chair (new family)
  | "hair_stylist"
  | "barber"
  | "makeup_artist"
  | "nail_artist"
  | "esthetician"
  | "piercer"
  // runway (new family)
  | "fashion_designer"
  | "stylist"
  | "model"
  | "costume_designer"
  // gallery (new family)
  | "curator"
  | "gallerist"
  | "art_dealer"
  | "archivist"
  | "conservator"
  | "registrar"
  | "exhibition_designer"
  | "art_critic"
  | "docent"
  | "preparator"
  // history (new family — display name "Record")
  | "historian"
  | "art_historian"
  | "oral_historian"
  | "genealogist"
  | "heritage"
  | "archival_researcher"
  | "memory_keeper"
  // collective (new family — display name "Poster")
  | "organizer"
  | "activist"
  | "event_producer"
  | "promoter"
  // classroom (new family)
  | "teacher"
  | "facilitator"
  | "tutor"
  | "lecturer"
  | "pole_dancer"
  // Quest personas (+20)
  | "game_master"
  | "ttrpg_designer"
  | "board_game_reviewer"
  | "game_night_host"
  | "larp_organizer"
  | "miniature_painter"
  | "cartographer"
  | "dice_maker"
  | "tournament_organizer"
  | "actual_play"
  | "streamer"
  | "speedrunner"
  | "modder"
  | "cosplayer"
  | "prop_maker"
  | "puzzle_designer"
  | "podcaster"
  | "podcast_producer"
  | "radio_host"
  | "voice_actor"
  | "fanfic_writer"
  | "game_critic";

export type SubprofileSection =
  | "projects"
  | "open_source" // developer
  | "publications"
  | "readings" // writer
  | "discography"
  | "gigs" // musician + dj
  | "portfolio"
  | "exhibitions" // visual_artist + photographer
  | "filmography"
  | "screenings" // filmmaker + videomaker
  | "selected_work"
  | "clients" // designer
  | "collections"
  | "workshops" // maker
  | "shows"
  | "looks" // drag
  | "mixes" // dj
  | "performances"
  | "reel" // dancer + performer
  | "appearances" // performer
  | "series" // photographer
  | "videos" // videomaker
  | "menus" // chef
  | "residencies" // chef + mixologist
  | "cocktails" // mixologist
  | "specialisms"
  | "credentials" // therapist
  | "charts"
  | "sky" // astrologer
  | "showcase" // generic
  | "gallery" // every kind
  | "links" // every kind
  // Personas expansion — new content sections (shared ids listed once)
  | "sets"
  | "tour"
  | "recordings"
  | "acts"
  | "pieces"
  | "hosted"
  | "balls"
  | "flash"
  | "healed"
  | "books"
  | "strips"
  | "games"
  | "jams"
  | "models"
  | "editions"
  | "reporting"
  | "bylines"
  | "poems"
  | "edited"
  | "scripts"
  | "productions"
  | "translations"
  | "languages"
  | "zines"
  | "distros"
  | "papers"
  | "teaching"
  | "wares"
  | "firings"
  | "commissions"
  | "builds"
  | "arrangements"
  | "events"
  | "analyses"
  | "programmes"
  | "treatments"
  | "classes"
  | "trainings"
  | "support"
  | "training"
  | "resources"
  | "groups"
  | "bakes"
  | "markets"
  | "brews"
  | "releases"
  | "taprooms"
  | "lists"
  | "pairings"
  | "services"
  | "cuts"
  | "nail_sets"
  | "aftercare"
  | "piercings"
  | "editorials"
  | "book"
  | "campaigns"
  | "sketches"
  | "texts"
  | "programme"
  | "artists"
  | "available"
  | "advisory"
  | "finding_aids"
  | "loans"
  | "installations"
  | "reviews"
  | "tours"
  | "talks"
  | "installs"
  | "research"
  | "lectures"
  | "testimonies"
  | "findings"
  | "sites"
  | "actions"
  | "writing"
  | "nights"
  | "roster"
  | "courses"
  | "subjects"
  // Quest personas (+16; `campaigns` above is shared with the game master)
  | "sessions"
  | "playthroughs"
  | "library"
  | "larps"
  | "minis"
  | "maps"
  | "dice"
  | "results"
  | "streams"
  | "runs"
  | "mods"
  | "cons"
  | "puzzles"
  | "episodes"
  | "roles"
  | "works"
  // Tattoo artist (+7)
  | "cover_ups"
  | "scar_work"
  | "in_progress"
  | "wanna_dos"
  | "guest_spots"
  | "flash_days"
  | "shop"
  // Architect (+2; `projects` above is shared with the developer)
  | "built_work"
  | "competitions";

export type GigState = "sold_out" | "cancelled" | "guest";
export type WorkState = "shipped" | "archived" | "in_progress";

export interface MenuDish {
  title: string;
  note?: string | null;
  marks?: string[] | null;
}
export interface MenuCourse {
  n: string;
  name: string;
  dishes: MenuDish[];
}
/** Poem block types (poet `poems` section). Single source of truth is
 *  `../poem/poemModel.ts` — re-exported here so wire-contract consumers keep
 *  importing from this file. Stored in the item's `structured` jsonb blob —
 *  no dedicated columns, no migration; round-trips untouched via
 *  `itemToView`/`itemsToInputDto` like `structured.snippet`. Each stanza/note
 *  is a `PoemLine[]` (`PoemSpan[]` with inline `em`/`strong` marks) rather
 *  than an HTML string, so a sanitizer can never flatten line breaks. */
export type {
  PoemMark,
  PoemSpan,
  PoemLine,
  PoemBlock,
  PoemStanzaBlock,
  PoemBreakBlock,
  PoemNoteBlock,
  PoemVersion,
} from "../poem/poemModel";

/** Nested per-item data that doesn't fit flat columns (subprofile_items.structured). */
export interface ItemStructured {
  courses?: MenuCourse[] | null;
  snippet?: string[] | null;
  /** Per-item typed social links (e.g. a project's GitHub/website), stored in
   *  the `structured` jsonb blob — no dedicated column. Only surfaced in the
   *  editor + public render for the `projects`/`open_source` sections. Reuses
   *  the persona-level `SocialLinkDTO` shape so the icon row + platform picker
   *  are shared. Round-trips untouched via `itemToView`/`itemsToInputDto`. */
  links?: SocialLinkDTO[] | null;
  /** Poet `poems` section only: the poem body as an ordered block list.
   *  See `PoemBlock`. Absent on every other section/kind. When
   *  `poemVersions` is present this mirrors the first (default) version's
   *  blocks so pre-translation readers keep working (no migration). */
  poem?: PoemBlock[] | null;
  /** Poet `poems` section only: named translations/versions of the poem. The
   *  first entry is the default; readers cycle the rest via tabs. See
   *  `PoemVersion`. Absent for single-version poems saved before this existed
   *  (they read as one default version via `normalizePoemVersions`). */
  poemVersions?: PoemVersion[] | null;
  /** Tattoo artist item keys. The server whitelists them per section. */
  flash?: TattooFlashFields | null;
  healed?: TattooHealedFields | null;
  photo?: TattooPhotoFlags | null;
  coverUp?: TattooCoverUpFields | null;
  scarWork?: TattooScarWorkFields | null;
  sessions?: TattooSession[] | null;
  spot?: TattooSpotFields | null;
  flashDay?: TattooFlashDayFields | null;
  shop?: TattooShopFields | null;
}

export interface TattooFlashFields {
  /** `flash` only. */
  availability?: TattooFlashAvailability;
  /** Free text, "8 cm". */
  size?: string;
  /** `TATTOO_PRICE_PATTERN`, `flash` only. */
  price?: string;
  placements?: string[];
}
export interface TattooHealedFields {
  healedFor?: string;
  placement?: string;
  skinTone?: TattooSkinTone;
}
export interface TattooPhotoFlags {
  /** Owner-only. Stripped from public DTOs. */
  hasClientConsent?: boolean;
  /** Absent reads as true in `scar_work`, false in the other body-photo sections. */
  isBlurred?: boolean;
}
export interface TattooCoverUpFields {
  type: TattooCoverUpType;
  beforeImageUrl: string;
}
export interface TattooScarWorkFields {
  type: TattooScarWorkType;
}
export interface TattooSession {
  imageUrl: string;
  /** ISO date or "". */
  date?: string;
  note?: string;
}
export interface TattooSpotFields {
  type: TattooGuestSpotType;
  /** ISO date or "", on or after the item date. */
  endDate?: string;
}
export interface TattooFlashDayFields {
  eventSlug?: string;
  cause?: string;
}
export interface TattooShopFields {
  type: TattooShopProductType;
  /** `TATTOO_PRICE_PATTERN`. */
  price?: string;
}

/** A public event an owner may link from a flash day (output only). */
export interface FlashDayEventRef {
  slug: string;
  title: string;
  startsAt: string;
  endsAt: string | null;
  venue: string | null;
  neighbourhood: string | null;
  isOnline: boolean;
  imageUrl: string | null;
}

/** Practice skin (therapist): tri-state for one availability slot. */
export type PracticeAvailState = "open" | "full" | "off";

/** Therapist layout: whether the therapist is taking new clients. */
export type TherapistStatus = "open" | "wait" | "closed";

/** Therapist layout: online sessions offered. `""` means the therapist has
 *  not said either way. */
export type TherapistOnline = "yes" | "no" | "";

/** Therapist layout: the core facts shown in the hero and sidebar. Every
 *  string is owner-typed display text, stored as written. */
export interface TherapistFacts {
  status: TherapistStatus;
  /** Shown with status "wait", e.g. "About 6 weeks". */
  waitNote: string;
  /** e.g. "Clinical psychologist & psychotherapist". */
  title: string;
  /** e.g. "OPP 21044", exactly as the therapist states it. */
  registration: string;
  /** Hero pull-quote. `*word*` marks the coral italic emphasis. */
  quote: string;
  /** The multi-select writes a list: option ids from `LANGUAGE_OPTIONS`
   *  (`skins/therapist/therapistPickOptions.ts`) plus the therapist's own
   *  text, e.g. `["pt", "en", "Tetum"]`. Older saves hold one
   *  comma-separated string ("Portuguese, English") until the owner edits
   *  it, so readers accept both shapes. */
  languages: string | string[];
  /** e.g. "Arroios, Lisbon · and online". */
  where: string;
  online: TherapistOnline;
  /** Online-only time-zone note. May be "". */
  timezone: string;
  /** May be "". */
  email: string;
  /** May be "". */
  website: string;
  /** Conflict-of-interest / "good to know" note. May be "". */
  goodToKnow: string;
}

/** Therapist layout: fees and the small print. Amounts are euro digits as
 *  typed ("65"); the view model parses them. */
export interface TherapyFees {
  standard: string;
  slidingMin: string;
  slidingMax: string;
  /** Total sliding-scale places, e.g. "4". */
  slidingPlaces: string;
  /** Sliding-scale places open right now, e.g. "2". */
  slidingOpen: string;
  slidingRules: string;
  /** e.g. "First 20-minute call is free". */
  firstContact: string;
  /** A FREQUENCY_VALUES choice, or older owner-typed text. */
  frequency: string;
  /** e.g. "Receipts for ADSE, Médis and Multicare reimbursement". */
  receipts: string;
  /** A RECEIPT_TIME_VALUES choice, or older owner-typed text. */
  receiptTime: string;
  /** PAYMENT_METHOD_VALUES choices, in the owner's order. Absent on older
   *  jsonb; when empty, the `payment` text is shown instead. */
  paymentMethods?: string[];
  /** Older owner-typed payment text, e.g. "MB Way, transfer or card". */
  payment: string;
  /** A CANCELLATION_NOTICE_VALUES choice. Absent on older jsonb. */
  cancellationNotice?: string;
  /** Free-text note shown after the notice, e.g. "Less than that and the
   *  session is charged". */
  cancellation: string;
}

/** Therapist layout: how soon a first session can happen. */
export interface TherapistAvailabilitySummary {
  /** Time to a first session, e.g. "Within 2 weeks". */
  headline: string;
  /** People on the waitlist, e.g. "11". "" when there is no waitlist. */
  waiting: string;
  /** e.g. "About 2 people a fortnight". */
  waitMoves: string;
}

/** Therapist layout: getting to the in-person practice. */
export interface TherapistTravel {
  metro: string;
  bus: string;
  bike: string;
  entrance: string;
}

/** Therapist layout: a person or service the therapist works alongside.
 *  `kind` is one of psychiatrist | group | community | clinic | therapist. */
export interface TherapistWorksAlongside {
  kind: string;
  name: string;
  note: string;
}

/** Quest personas: where an "At the table" game runs. */
export type TableFormat = "online" | "in_person" | "both";
/** Quest personas: the table-vibe options, in `questTable.data.ts` order. */
export type TableVibe =
  | "queer_led"
  | "trans_led"
  | "beginner_friendly"
  | "adults_only"
  | "neurodivergent_friendly"
  | "accessible_venue";
/** Quest personas: the safety-tool options, in `questTable.data.ts` order. */
export type SafetyTool =
  | "session_zero"
  | "lines_and_veils"
  | "x_card"
  | "open_door"
  | "check_ins"
  | "content_warnings";
/** The cleaned "At the table" summary a directory card carries: known values
 *  only, vibes in canonical order. */
export interface CardTableSummary {
  format: TableFormat | null;
  vibe: TableVibe[];
}

/** Persona-level skin blocks (subprofiles.skin_data). Only the keys relevant to the
 *  persona's derived skin are populated. Display data — present on the public view too. */
export interface TattooBooksFacts {
  status?: TattooBooksStatus;
  /** ISO date. */
  nextOpening?: string;
  waitNote?: string;
}
export interface TattooBooking {
  route?: TattooBookingRoute;
  /** Shown when route is "email". */
  email?: string;
  /** Shown when route is "form_link". https:// only. */
  formUrl?: string;
  whatToSend?: TattooWhatToSend[];
  consultation?: TattooConsultation;
  replyTime?: string;
}
export interface TattooStyleFacts {
  /** `TattooStyle` ids or the artist's own words, in stored order. */
  styles?: string[];
  colour?: TattooColour;
  minSize?: string;
  doesNotDo?: string[];
}
export interface TattooPrices {
  minimum?: string;
  hourly?: string;
  dayRate?: string;
  deposit?: { amount?: string; isRefundable?: boolean; note?: string };
  cancellation?: string;
  touchUps?: { isFree?: boolean; months?: string };
}
export interface TattooComfort {
  options?: TattooComfortOption[];
  note?: string;
}
export interface TattooHygiene {
  practices?: TattooHygienePractice[];
}
export interface TattooScarWorkIntro {
  intro?: string;
  hasFreeConsult?: boolean;
  hasReducedPrice?: boolean;
  reducedPriceNote?: string;
}
export interface TattooStudio {
  city?: string;
  isPrivateStudio?: boolean;
  isByAppointmentOnly?: boolean;
}
export interface TattooLineage {
  trainedWith?: string;
  /** 4-digit year. */
  tattooingSince?: string;
  isTakingApprentices?: boolean;
  apprenticeNote?: string;
  teaches?: string[];
}

export type { StudioHeroChoice };

/** Studio page layouts stored before the three current choices. Saved blobs
 *  can still hold them; `toStudioHeroChoice` reads "full-bleed" as banner and
 *  "avatar" as both. */
export type LegacyStudioHeroChoice = "full-bleed" | "avatar";

export interface SkinData {
  /** Owner display preference: fade the cover banner into the page background
   *  at its bottom edge (see `.pp[data-cover-bleed]` in persona-skins.css). */
  coverBleed?: boolean;
  /** What the top of a Studio artist page shows: "banner" (the wide cover
   *  alone), "portrait" (the round avatar alone) or "both" (the banner with
   *  the round avatar on it). Read it through `toStudioHeroChoice`, which
   *  also maps the legacy values; absent means `DEFAULT_STUDIO_HERO`. */
  studioHero?: StudioHeroChoice | LegacyStudioHeroChoice;
  /** Where the banner sits vertically, as an `object-position` percentage:
   *  0 pins the image's top edge to the band's, 100 its bottom. Set by the
   *  owner's in-page reposition control (`PersonaCoverReposition`); absent
   *  means "wherever the reframe crop's focal point puts it".
   *
   *  Stored per persona rather than on the image, because the reframe crop
   *  belongs to the media asset and is shared by every placement of the same
   *  file — and because a crop covering the whole image has no `y` to move. */
  coverOffsetY?: number;
  booker?: {
    fee: string;
    rider: string;
    press: string;
    contact: string;
  } | null;
  excerpt?: { from: string; lines: string[] } | null;
  colophon?: string | null;
  menuMeta?: { no: string; when: string; practical: string[] } | null;
  practical?: {
    fee: string;
    sliding: string;
    length: string;
    languages: string;
    mode: string;
    next: string;
  } | null;
  firstSession?: { title: string; body: string }[] | null;
  access?: string[] | null;
  referrals?: { name: string; note: string }[] | null;
  /** Practice skin: how the therapist works, one prose paragraph per entry. */
  approach?: string[] | null;
  /** Practice skin: training / qualifications, most recent first. */
  training?: string[] | null;
  /** Practice skin: where they practise. `lines` = address lines.
   *  (Room/building accessibility lives in the existing `access` key.) */
  venue?: { name: string; lines: string[] } | null;
  /** Practice skin: a 4-week availability grid. `startDate` is the ISO date of
   *  the first cell (a Monday); `cells` is 28 tri-state slots in row-major order
   *  (4 weeks × 7 days). Day numbers + month labels derive from `startDate`. */
  availability?: {
    startDate: string;
    slotTime: string;
    cells: PracticeAvailState[];
  } | null;
  /** Practice skin (therapist): fee breakdown rows shown in the sidebar.
   *  Named `feeSchedule` (not `fees`) — `fees` is the Classroom skin's key. */
  feeSchedule?: { label: string; value: string }[] | null;
  /** Chart skin (astrologer): the live sky band shown in the hero. */
  sky?: { moon: string; phase: string; note: string } | null;
  /** Chart skin: what the astrologer needs from a querent before a reading. */
  birthData?: {
    date: string;
    time: string;
    place: string;
    note: string;
  } | null;
  /** Chart skin: the "what a reading is not" boundary list. */
  ethics?: string[] | null;
  /** Chair skin: the price/booking band shown after the bio. */
  chair?: {
    rate: string;
    walkins: string;
    where: string;
    quiet: string;
  } | null;
  /** Chair skin: the "before you sit down" list at the foot. */
  beforeYouSit?: string[] | null;
  /** Runway skin: the credits dl at the foot (press / stockists / made / direct). */
  credits?: {
    press: string;
    stockists: string;
    made: string;
    contact: string;
  } | null;
  /** Gallery skin: the "now on view" band in the hero. */
  onView?: {
    title: string;
    artist: string;
    dates: string;
    room: string;
  } | null;
  /** Gallery skin: the "visiting" dl at the foot (hours / address / access / admission). */
  visit?: {
    hours: string;
    address: string;
    access: string;
    admission: string;
  } | null;
  /** Record (history) skin: "the record itself" dl + a gaps note at the foot. */
  record?: {
    held: string;
    access: string;
    consent: string;
    gaps: string;
  } | null;
  /** Poster (collective) skin: the "next" action band in the hero. */
  nextAction?: { what: string; when: string; where: string } | null;
  /** Poster (collective) skin: the "how we work" ordered principles list at the foot. */
  principles?: string[] | null;
  /** Classroom skin: the fees dl after the bio (cost / materials / where / extras + note). */
  fees?: {
    cost: string;
    materials: string;
    where: string;
    extras: string;
    note?: string | null;
  } | null;
  /** Classroom skin: the "what you leave with" promises list at the foot. */
  promises?: string[] | null;
  /** Therapist layout: the core facts (status, title, quote, contact). */
  therapist?: TherapistFacts | null;
  /** Therapist layout: lived-experience chips. Each entry is an option id
   *  from `LIVED_OPTIONS` (`skins/therapist/therapistPickOptions.ts`) or the
   *  therapist's own words, shown as stored. */
  lived?: string[] | null;
  /** Therapist layout: "also speaks the language of" context chips. Each
   *  entry is an option id from `CONTEXT_OPTIONS`
   *  (`skins/therapist/therapistPickOptions.ts`) or the therapist's own words,
   *  shown as stored. */
  contexts?: string[] | null;
  /** Therapist layout: approach chips. Each entry is an option id from
   *  `MODALITY_OPTIONS` ("personCentred", "act", "emdr" ...) or the
   *  therapist's own words, shown as stored. */
  modalities?: string[] | null;
  /** Therapist layout: working-style chips. Each entry is an option id from
   *  `WORKING_STYLE_OPTIONS` ("structured", "talkBased" ...) or the
   *  therapist's own words, shown as stored. */
  workingStyle?: string[] | null;
  /** Therapist layout: the "probably not for you if" list. */
  notFor?: string[] | null;
  /** Therapist layout: things the therapist does not do, as chips. */
  boundaries?: string[] | null;
  /** Therapist layout: who the practice serves. Each entry is an option id
   *  from `WHO_FOR_OPTIONS` ("adults", "couples" ...) or the therapist's own
   *  words, shown as stored. */
  whoFor?: string[] | null;
  /** Therapist layout: fees, sliding scale and the small print. */
  therapyFees?: TherapyFees | null;
  /** Therapist layout: insurer and euros back per session ("25"). */
  reimbursement?: { label: string; value: string }[] | null;
  /** Therapist layout: time to a first session and the waitlist size. */
  availabilitySummary?: TherapistAvailabilitySummary | null;
  /** Therapist layout: weekly hours rows ("Weekdays" / "17:00–21:00"). */
  hours?: { label: string; value: string }[] | null;
  /** Therapist layout: owner-typed open slots ("Tue 30 Sep · 18:00"). */
  openSlots?: string[] | null;
  /** Therapist layout: getting there (metro / bus / bike / entrance). */
  travel?: TherapistTravel | null;
  /** Therapist layout: accessibility items NOT offered (shown with an x).
   *  The offered ones live in the existing `access` key. */
  accessMissing?: string[] | null;
  /** Therapist layout: frequently asked questions. */
  faq?: { question: string; answer: string }[] | null;
  /** Therapist layout: people and services the therapist works alongside. */
  worksAlongside?: TherapistWorksAlongside[] | null;
  /** Quest skin: how the table runs. `skinData` has no server schema, so
   *  every reader cleans the option lists through `knownOptions` in
   *  `questTable.data.ts` and skips values it does not know. */
  atTheTable?: {
    format?: TableFormat;
    /** City, venue, or platform. */
    where?: string;
    /** Free lines, one game system each. */
    systems?: string[];
    /** `SafetyTool` option values. */
    safetyTools?: string[];
    /** `TableVibe` option values. */
    vibe?: string[];
    price?: string;
    note?: string;
  };
  /** Tattoo artist blocks. `null` means the owner cleared the block. */
  tattoo?: TattooBooksFacts | null;
  tattooBooking?: TattooBooking | null;
  tattooStyles?: TattooStyleFacts | null;
  tattooPrices?: TattooPrices | null;
  tattooComfort?: TattooComfort | null;
  tattooHygiene?: TattooHygiene | null;
  tattooScarWork?: TattooScarWorkIntro | null;
  tattooStudio?: TattooStudio | null;
  tattooLineage?: TattooLineage | null;
}

export interface SubprofileItemDTO {
  id: string;
  section: SubprofileSection;
  title: string;
  /** ISO 8601 first-published timestamp (item row creation on QueerPulse). */
  createdAt: string;
  subtitle?: string | null;
  description?: string | null;
  url?: string | null;
  imageUrl?: string | null;
  date?: string | null;
  meta?: string | null;
  tags: string[];
  isFeatured: boolean;
  collaborators: CollaboratorDTO[];
  venue?: string | null;
  doors?: string | null;
  ticketUrl?: string | null;
  gigState?: GigState | null;
  medium?: string | null;
  dimensions?: string | null;
  edition?: string | null;
  workState?: WorkState | null;
  structured?: ItemStructured | null;
  /** Output only, `flash_days` items only. The input DTO has no such key. */
  linkedEvent?: FlashDayEventRef | null;
}

/** Owner-facing (full), returned by GET /subprofiles/mine, GET /subprofiles/:id,
 *  and all mutations. */
export interface SubprofileDTO {
  id: string;
  kind: SubprofileKind;
  slug: string;
  handle: string | null;
  displayName: string;
  avatarUrl: string | null;
  /** Saved reframe crop for `avatarUrl` (fractions of the source image), when
   *  the owner cropped their persona avatar in the reframe editor. */
  avatarCrop?: CropRect | null;
  tagline: string | null;
  bio: string | null;
  coverUrl: string | null;
  /** Saved reframe crop for `coverUrl`. Rendered as a FOCAL POINT, not an
   *  exact frame — the banner's box aspect changes with the skin and the
   *  viewport, so no slot can reproduce the crop rect literally. */
  coverCrop?: CropRect | null;
  accent: string | null;
  availability: string | null;
  ctaLabel: string | null;
  ctaUrl: string | null;
  socialLinks: SocialLinkDTO[];
  linkVisibility: LinkVisibility;
  visibility: Visibility;
  status: SubprofileStatus;
  position: number;
  items: SubprofileItemDTO[]; // all sections, ordered by (section, position)
  affiliations: AffiliationDTO[]; // event/community links ("Part of")
  endorsementCount: number;
  followerCount: number;
  skinData?: SkinData | null;
  // Phase 1b: a moderator takedown timestamp. Nullable/optional — additive,
  // set by a separate (not-yet-built) admin moderation action; this column
  // only makes the resulting "removed" state display-ready end to end.
  removedAt?: string | null;
  // Personas redesign Phase 2 (dashboard plan Decision §5): the persona's
  // co-owner headcount (creator + accepted invitees), for the dashboard
  // `SideCard`'s "co-owned by N" meta line without an N+1 members fetch per
  // card. Optional (mirrors `skinData`'s pattern) so demo fixtures/tests that
  // predate this field keep compiling — `subprofileToView` defaults an absent
  // value to 1, same as the backend's own default.
  memberCount?: number;
  /** ENG-451: the persona's edit counter (an integer from 0). Each successful
   *  PATCH or section / social-links / affiliations PUT raises it by 1 and
   *  answers with the new value. The editor sends the value it loaded back as
   *  `expectedEditVersion`, and the server answers 409
   *  `PERSONA_EDIT_CONFLICT` when someone saved in between. Optional so
   *  fixtures that predate it keep compiling; `subprofileToView` reads an
   *  absent value as 0. */
  editVersion?: number;
}

/** Public view: owner-stripped when linkVisibility === 'unlinked'.
 *  ownerSlug/ownerName present only when linkVisibility === 'linked'.
 *
 *  Phase 1b (Shared Contract): the public single-fetch routes
 *  (`GET /subprofiles/by-handle/:handle` and the nested owner-slug+subslug
 *  read) now resolve regardless of status/visibility and apply
 *  `resolvePublicAccess` — owner/co-owner always gets the full DTO (so
 *  `status` may legitimately be `"draft"` here, unlike every other public
 *  read which only ever returns `published`); everyone else gets either the
 *  full DTO (open, or network+authenticated) or a 403
 *  `{ restrictedState }` the caller never sees as a DTO at all (see
 *  `usePublicSubprofile`'s `PublicSubprofileResult`). */
export interface SubprofilePublicDTO {
  id: string;
  kind: SubprofileKind;
  slug: string;
  handle: string | null;
  displayName: string;
  avatarUrl: string | null;
  tagline: string | null;
  bio: string | null;
  coverUrl: string | null;
  /** Saved reframe crop for `coverUrl`. Rendered as a FOCAL POINT, not an
   *  exact frame — the banner's box aspect changes with the skin and the
   *  viewport, so no slot can reproduce the crop rect literally. */
  coverCrop?: CropRect | null;
  accent: string | null;
  availability: string | null;
  /** PRD-435: when `availability` or the therapist status last changed (ISO
   *  string). Null when the persona never stated either; optional so demo
   *  fixtures and older payloads keep compiling. */
  availabilityUpdatedAt?: string | null;
  ctaLabel: string | null;
  ctaUrl: string | null;
  socialLinks: SocialLinkDTO[];
  linkVisibility: LinkVisibility;
  /** Who may open the persona. A non-owner only ever receives `open` or
   *  `network`: the single reads answer a `private` persona with a 403, and
   *  a profile's persona list shows it to its owners alone. Follow and endorse accept
   *  an `open` persona only, so the page hides both on a `network` one. */
  visibility: Visibility;
  status: SubprofileStatus;
  items: SubprofileItemDTO[];
  affiliations: AffiliationDTO[]; // event/community links ("Part of")
  /** Businesses this persona is on the team of. Single reads only; lists carry
   *  []. Optional here for deploy order. */
  worksAt?: ListingWorksAtDTO[];
  ownerSlug?: string; // linked only
  ownerName?: string; // linked only
  endorsementCount: number;
  viewerEndorsed: boolean;
  followerCount: number;
  viewerFollowing: boolean;
  // Is the current viewer a co-owner (creator or invited member) of THIS
  // persona? Drives the "edit" affordance on a nested persona shown on a
  // co-owner's profile.
  viewerIsMember: boolean;
  skinData?: SkinData | null;
  // Phase 1b: mirrors `SubprofileDTO.removedAt`. Only ever populated for an
  // owner/co-owner viewing their own removed persona (a non-owner gets the
  // 403 `{restrictedState:"removed"}` instead of a DTO at all).
  removedAt?: string | null;
  /** Studio landing v2: a Studio founding artist; missing reads false. */
  isFoundingArtist?: boolean;
}

/** Directory / list card. */
export interface SubprofileCardDTO {
  handle: string;
  /** Linked personas live under their owner's member profile; unlinked at /p/:handle. */
  linkVisibility: LinkVisibility;
  /** The owner member's profile slug — LINKED personas only, else null (anonymity). */
  ownerSlug: string | null;
  /** The owner member's display name — LINKED personas only, else null, on the
   *  same anonymity rule as `ownerSlug`. Titles a persona still named after its
   *  profession as "Owner Name | Poet" (`personaTitleName`); an unlinked
   *  persona gets null and keeps its bare name. */
  ownerName: string | null;
  /** The persona's per-owner slug (for the /members/:ownerSlug/:slug route). */
  slug: string;
  kind: SubprofileKind;
  displayName: string;
  avatarUrl: string | null;
  /** The persona's banner, shown in the card's header band. Cover/accent are
   *  persona-owned presence fields (never identifying), so the backend sends
   *  them for linked and unlinked personas alike — unlike `ownerSlug`/`ownerName`.
   *  Null when the owner never uploaded one; the card falls back to its accent
   *  wash rather than an empty frame. */
  coverUrl: string | null;
  /** Saved reframe crop for `coverUrl`. Honoured as a FOCAL POINT, not an exact
   *  frame — the card's header band is much wider and shorter than the 3:1 box
   *  the crop was drawn in, so reproducing it literally would distort it. */
  coverCrop?: CropRect | null;
  tagline: string | null;
  accent: string | null;
  availability: string | null;
  /** PRD-435: see `SubprofilePublicDTO.availabilityUpdatedAt`. */
  availabilityUpdatedAt?: string | null;
  socialCount: number;
  tags: string[];
  // Personas redesign Phase 4 (design plan Decision §3): batched from the
  // backend's `SubprofileFollowersService.loadFollowerCountsFor` in the
  // directory list path (ONE grouped query, never per-card) — mirrors
  // `socialCount`/`tags`.
  followerCount: number;
  /** Quest personas only: cleaned "At the table" summary, absent when empty. */
  table?: CardTableSummary;
  // Directory redesign ("The Credits"). Optional so the older payloads, the
  // MSW fixtures and every other builder of this DTO keep compiling; the
  // card adapters (`directoryCard.adapters.ts`) normalize each one.
  /** The persona's non-identifying id, the key the follow routes use. */
  id?: string;
  /** Saved reframe crop for `avatarUrl`, the portrait's focal point. */
  crop?: CropRect | null;
  /** Whether the viewer follows this persona. */
  viewerFollowing?: boolean;
  /** Whether the viewer is this persona's creator or one of its members. */
  viewerIsMember?: boolean;
  /** Who this persona made things with, as this viewer may see them. */
  credits?: CardCreditsDTO;
}

/** The directory's sort order. The server defaults to `name`; the page
 *  defaults to `recent` (`DEFAULT_DIRECTORY_SORT`). */
export type SubprofileDirectorySort = "name" | "recent" | "followed";

/** One face on a card's credits row: a persona or a member credited with it. */
export interface CreditFaceDTO {
  kind: "persona" | "member";
  name: string;
  avatarUrl: string | null;
  accent: string | null;
}

/** A card's credits: distinct counterparts and at most three faces, newest
 *  shared work first. */
export interface CardCreditsDTO {
  count: number;
  faces: CreditFaceDTO[];
}

/** One side of a "Made together" card. Carries no persona id, owner slug,
 *  owner name or link visibility: the card links by handle alone. */
export interface MadeTogetherPersonaDTO {
  handle: string;
  displayName: string;
  kind: SubprofileKind;
  avatarUrl: string | null;
  avatarCrop?: CropRect;
  accent: string | null;
}

/** One credited piece of work, its author and the partner it credits. */
export interface MadeTogetherItemDTO {
  itemId: string;
  title: string;
  imageUrl: string | null;
  imageCrop?: CropRect;
  createdAt: string;
  author: MadeTogetherPersonaDTO;
  partner: MadeTogetherPersonaDTO;
}

/** `GET /subprofiles/made-together` body. */
export interface MadeTogetherResponseDTO {
  items: MadeTogetherItemDTO[];
}

/** Publish failure body (HTTP 422). */
export interface PublishUnmetDTO {
  unmet: string[];
}

export interface CreateSubprofileDTO {
  // kind + displayName required. The backend derives the slug server-side (it
  // rejects a `slug` on create); rename the address afterwards via PATCH.
  kind: SubprofileKind;
  displayName: string; // 1–120 chars; callers fall back to the kind label
}

export interface UpdateSubprofileDTO {
  // all optional; PATCH semantics
  displayName?: string;
  slug?: string; // per-owner unique (linked URL)
  handle?: string | null; // desired handle, or null to clear (validated on publish)
  avatarUrl?: string | null;
  tagline?: string | null;
  bio?: string | null;
  coverUrl?: string | null;
  skinData?: SkinData | null;
  accent?: string | null;
  availability?: string | null;
  ctaLabel?: string | null;
  ctaUrl?: string | null;
  linkVisibility?: LinkVisibility;
  visibility?: Visibility;
  position?: number;
  /** ENG-451 save precondition: the `editVersion` this save was built on. */
  expectedEditVersion?: number;
  /** PRD-435, request-only: the owner confirms the availability and the
   *  therapist status as they stand, so the server stamps
   *  `availabilityUpdatedAt` even when neither changes. */
  confirmAvailability?: boolean;
}

/** ENG-451: the precondition the three full-replace PUTs carry beside their
 *  `items`, omitted when the caller has none. */
const withExpectedEditVersion = (expectedEditVersion?: number) =>
  expectedEditVersion === undefined ? {} : { expectedEditVersion };

export interface SubprofileItemInputDTO {
  // section comes from the URL, not the body
  title: string;
  subtitle?: string;
  description?: string;
  url?: string;
  imageUrl?: string;
  date?: string;
  meta?: string;
  tags?: string[];
  isFeatured?: boolean;
  collaborators?: string[]; // handles, resolved server-side on read
  venue?: string;
  doors?: string;
  ticketUrl?: string;
  gigState?: GigState;
  medium?: string;
  dimensions?: string;
  edition?: string;
  workState?: WorkState;
  structured?: ItemStructured;
}

/** One co-owner of a shared persona. Identical to the backend `MemberView`
 *  (`GET /subprofiles/:id/members`). */
export interface MemberDTO {
  userId: string;
  name: string;
  slug: string;
  avatarUrl: string | null;
  joinedAt: string;
  isCreator: boolean;
}

/** A pending/resolved co-owner invite, keyed to the persona ("outgoing" from the
 *  persona's side). Identical to the backend `InviteView`
 *  (`GET /subprofiles/:id/invites`, `POST /subprofiles/:id/invites`). */
export interface PersonaInviteDTO {
  id: string;
  subprofileId: string;
  invitedUserId: string;
  invitedByUserId: string;
  status: "pending" | "accepted" | "declined" | "revoked";
  createdAt: string;
  invitedName: string;
  invitedSlug: string;
  invitedAvatarUrl: string | null;
}

/** A pending invite from the invited member's own side ("incoming"). Identical
 *  to the backend `MyInviteView` (`GET /subprofiles/invites/mine`). */
export interface MyInviteDTO {
  id: string;
  subprofileId: string;
  personaName: string;
  personaAvatarUrl: string | null;
  invitedByName: string;
  createdAt: string;
  /** Drives the accept-confirmation disclosure (IDN-2): an Unlinked persona
   *  is pseudonymous, so accepting is the moment the invitee's real identity
   *  first becomes visible to its other co-owners. */
  linkVisibility: LinkVisibility;
}

// ── Endpoint fns (contract C4) ───────────────────────────────────────────────

// Read helpers below accept an optional trailing `signal`, forwarded to
// `apiGet`'s 4th positional arg (`apiGet(path, timeoutMs?, validate?, signal?)`).
// React Query passes a `signal` into every `queryFn` that fires on unmount /
// query-key change / navigation, so wiring it through cancels the underlying
// fetch (not just react-query's bookkeeping) when a user walks away mid-flight.

/** Linked + published personas of a member (their public main-profile "Also as…"). */
export const getProfileSubprofiles = (slug: string, signal?: AbortSignal) =>
  apiGet<SubprofilePublicDTO[]>(
    `/profiles/${slug}/subprofiles`,
    undefined,
    undefined,
    signal,
  );

/** Single-item public fetch of a linked persona by owner slug + persona slug
 *  (the nested `/members/:slug/:subslug` route) — Phase 1b. Unlike the bulk
 *  `getProfileSubprofiles` list above (which can only ever return personas
 *  that are already viewable, with no room to carry one item's restricted
 *  signal), this resolves the SAME `resolvePublicAccess` contract as
 *  `getSubprofileByHandle`: 200 full DTO / 403 `{restrictedState}` / 404. */
export const getSubprofileBySlugForProfile = (
  slug: string,
  subslug: string,
  signal?: AbortSignal,
) =>
  apiGet<SubprofilePublicDTO>(
    `/profiles/${slug}/subprofiles/${subslug}`,
    undefined,
    undefined,
    signal,
  );

/** The current owner's subprofiles, all statuses. */
export const getMySubprofiles = (signal?: AbortSignal) =>
  apiGet<SubprofileDTO[]>("/subprofiles/mine", undefined, undefined, signal);

/** Create a draft subprofile. */
export const createSubprofile = (dto: CreateSubprofileDTO) =>
  apiPost<SubprofileDTO>("/subprofiles", dto);

/** Owner fetch of a single subprofile (for editing). */
export const getSubprofile = (id: string, signal?: AbortSignal) =>
  apiGet<SubprofileDTO>(`/subprofiles/${id}`, undefined, undefined, signal);

/** Update subprofile meta (PATCH semantics). */
export const updateSubprofile = (id: string, dto: UpdateSubprofileDTO) =>
  apiPatch<SubprofileDTO>(`/subprofiles/${id}`, dto);

/** Change a persona's type (`kind`) within its family. A refusal arrives as a
 *  422 that `toPersonaKindChangeError` reads. */
export const changeSubprofileKind = (id: string, kind: SubprofileKind) =>
  apiPost<SubprofileDTO>(`/subprofiles/${id}/kind`, { kind });

/** Fully replace the items of one section (section comes from the URL). */
export const replaceSubprofileSection = (
  id: string,
  section: SubprofileSection,
  items: SubprofileItemInputDTO[],
  expectedEditVersion?: number,
) =>
  apiPut<SubprofileDTO>(`/subprofiles/${id}/sections/${section}`, {
    items,
    ...withExpectedEditVersion(expectedEditVersion),
  });

/** Fully replace a persona's social links. */
export const replaceSocialLinks = (
  id: string,
  items: SocialLinkDTO[],
  expectedEditVersion?: number,
) =>
  apiPut<SubprofileDTO>(`/subprofiles/${id}/social-links`, {
    items,
    ...withExpectedEditVersion(expectedEditVersion),
  });

/** Fully replace a persona's event/community affiliations ("Part of"). */
export const replaceAffiliations = (
  id: string,
  items: AffiliationInputDTO[],
  expectedEditVersion?: number,
) =>
  apiPut<SubprofileDTO>(`/subprofiles/${id}/affiliations`, {
    items,
    ...withExpectedEditVersion(expectedEditVersion),
  });

/** The communities and events this persona may link (owner/co-owner only). */
export const getAffiliationOptions = (id: string, signal?: AbortSignal) =>
  apiGet<AffiliationOptionDTO[]>(
    `/subprofiles/${id}/affiliation-options`,
    undefined,
    undefined,
    signal,
  );

/** The events this persona may link from a flash day (owner/co-owner only). */
export const getFlashDayEventOptions = (id: string, signal?: AbortSignal) =>
  apiGet<FlashDayEventRef[]>(
    `/subprofiles/${id}/flash-day-event-options`,
    undefined,
    undefined,
    signal,
  );

/** Validate + publish. Rejects with an ApiError(422) whose body is PublishUnmetDTO. */
export const publishSubprofile = (id: string) =>
  apiPost<SubprofileDTO>(`/subprofiles/${id}/publish`);

/** Revert to draft (nulls the handle when unlinked). */
export const unpublishSubprofile = (id: string) =>
  apiPost<SubprofileDTO>(`/subprofiles/${id}/unpublish`);

/** Delete a subprofile. */
export const deleteSubprofile = (id: string) =>
  apiDelete<{ ok: true }>(`/subprofiles/${id}`);

/** Persist the order this member's personas appear in.
 *
 *  `ids` is the member's COMPLETE persona id list in its new order, drafts and
 *  standalone personas included — the server answers 400 on anything that is
 *  not a complete permutation of what they own, so a caller that sends only
 *  the on-profile group gets rejected rather than silently dropping the rest.
 *  Success carries an empty body. */
export const reorderSubprofiles = (ids: string[]) =>
  apiPut<void>("/subprofiles/order", { ids });

/** Public fetch of a standalone (unlinked) persona by its global handle. */
export const getSubprofileByHandle = (handle: string, signal?: AbortSignal) =>
  apiGet<SubprofilePublicDTO>(
    `/subprofiles/by-handle/${handle}`,
    undefined,
    undefined,
    signal,
  );

/** One page of the standalone-persona directory. The backend defaults `limit`
 *  to 40 and caps it at 100, and returns `total` (the full standalone count)
 *  alongside the page slice — so a caller can reconstruct the COMPLETE set by
 *  walking pages until it has `total` rows (see `useSubprofileDirectory`). */
export interface SubprofileDirectoryPage {
  items: SubprofileCardDTO[];
  total: number;
  page: number;
  limit: number;
  /** The sidebar's availability counts, on page 1 only. Optional: an older
   *  server sends none, and the sidebar then draws no numbers. */
  facets?: SubprofileDirectoryFacetsDTO;
}

/** The directory sidebar's chip filters, sent as server params. Professions,
 *  tags and table formats OR within their group; table vibes AND. */
export interface SubprofileDirectoryRefinement {
  kinds?: readonly SubprofileKind[];
  tags?: readonly string[];
  /** One stored availability key; the sidebar sends `open_to_collabs`. */
  availability?: string;
  tableFormats?: readonly TableChipFormat[];
  tableVibes?: readonly TableVibe[];
}

/** The "At the table" format chips. A stored `both` matches either. */
export type TableChipFormat = Exclude<TableFormat, "both">;

/**
 * For every sidebar option, how many personas picking it would give, counted
 * with that group's own selection lifted and every other filter (the search
 * term included) applied. Each map carries the group's full vocabulary, so a
 * missing key means the count is unknown and the sidebar draws no number.
 *
 * `tags` is ordered most-used first and doubles as the tag vocabulary: the
 * directory's top tags plus any tag already picked. `tableVibes` is an AND
 * group, so it counts under the vibes already picked.
 */
export interface SubprofileDirectoryFacetsDTO {
  kinds: Partial<Record<SubprofileKind, number>>;
  tags: { tag: string; count: number }[];
  availability: Partial<Record<string, number>>;
  tableFormats: Partial<Record<TableChipFormat, number>>;
  tableVibes: Partial<Record<TableVibe, number>>;
}

/** One page of the standalone-persona directory.
 *
 *  `query` is the endpoint's own free-text filter, applied across the WHOLE
 *  table before paging (`subprofile-public-read.service.ts`): an ILIKE over
 *  `displayName` and `tagline`, OR an accent-folded match on the owner's name
 *  and profile handle for a LINKED persona (the same link-visibility rule that
 *  decides whether `ownerName`/`ownerSlug` reach the card at all). `useSubprofileDirectory` sends the
 *  directory's search box through it, so a term reaches every persona rather
 *  than only the pages the browser happened to pull.
 *
 *  `kind` scopes to a single profession, for kind-scoped directories (e.g. the
 *  therapist directory). The sidebar's chip filters (`refinement`) go out as
 *  repeated params (`?kinds=a&kinds=b`), since a tag may itself hold a comma.
 *  Paging is `page`/`limit`, `limit` capped at 100 server-side. `sort` picks
 *  the order (`name` when left out, the server's default). */
export const getSubprofileDirectory = (
  params: {
    page?: number;
    limit?: number;
    kind?: string;
    query?: string;
    sort?: SubprofileDirectorySort;
  } & SubprofileDirectoryRefinement = {},
  signal?: AbortSignal,
) => {
  const q = new URLSearchParams();
  if (params.page !== undefined) q.set("page", String(params.page));
  if (params.limit !== undefined) q.set("limit", String(params.limit));
  if (params.kind) q.set("kind", params.kind);
  if (params.query) q.set("query", params.query);
  if (params.sort) q.set("sort", params.sort);
  params.kinds?.forEach((kind) => q.append("kinds", kind));
  params.tags?.forEach((tag) => q.append("tags", tag));
  if (params.availability) q.set("availability", params.availability);
  params.tableFormats?.forEach((format) => q.append("tableFormats", format));
  params.tableVibes?.forEach((vibe) => q.append("tableVibes", vibe));
  const qs = q.toString();
  return apiGet<SubprofileDirectoryPage>(
    `/subprofiles/directory${qs ? `?${qs}` : ""}`,
    undefined,
    undefined,
    signal,
  );
};

/** Recent work where personas credited each other, for the directory's
 *  "Made together" strip. `limit` is 1 to 12 server-side (default 8). */
export const getMadeTogether = (limit?: number, signal?: AbortSignal) =>
  apiGet<MadeTogetherResponseDTO>(
    `/subprofiles/made-together${limit !== undefined ? `?limit=${limit}` : ""}`,
    undefined,
    undefined,
    signal,
  );

/** Endorse a published persona (one-tap + optional note). Keyed on the
 *  persona's non-identifying `id`, not its slug/handle. */
export const endorseSubprofile = (id: string, note?: string) =>
  apiPost<{ endorsementCount: number; viewerEndorsed: boolean }>(
    `/subprofiles/${id}/endorse`,
    note ? { note } : {},
  );

/** Withdraw the current member's endorsement of a persona. */
export const withdrawEndorsement = (id: string) =>
  apiDelete<{ endorsementCount: number; viewerEndorsed: boolean }>(
    `/subprofiles/${id}/endorse`,
  );

/** List a persona's active endorsers (newest first, capped server-side). */
export const getEndorsers = (id: string, signal?: AbortSignal) =>
  apiGet<{ count: number; endorsers: EndorserDTO[] }>(
    `/subprofiles/${id}/endorsements`,
    undefined,
    undefined,
    signal,
  );

/** The current viewer's own endorsement of a persona — the lazy prefill for the
 *  edit-mode endorse modal (`viewerEndorsed` + the note they last saved). Keyed
 *  on the persona's non-identifying `id`, never slug/handle. */
export interface MyEndorsementDTO {
  viewerEndorsed: boolean;
  note: string | null;
}
export const getMyEndorsement = (id: string, signal?: AbortSignal) =>
  apiGet<MyEndorsementDTO>(
    `/subprofiles/${id}/endorsement/mine`,
    undefined,
    undefined,
    signal,
  );

/** Follow a published persona (one-way, instant, count-only). Keyed on the
 *  persona's non-identifying `id`, not its slug/handle. */
export const followSubprofile = (id: string) =>
  apiPost<{ followerCount: number; viewerFollowing: boolean }>(
    `/subprofiles/${id}/follow`,
    {},
  );

/** Unfollow a persona the current member is following. */
export const unfollowSubprofile = (id: string) =>
  apiDelete<{ followerCount: number; viewerFollowing: boolean }>(
    `/subprofiles/${id}/follow`,
  );

/** List a persona's followers (newest first, capped server-side). OWNER-ONLY:
 *  the backend returns 403 for anyone who isn't a co-owner, so this must never
 *  be called unless the viewer is a member (`SubprofilePublicDTO.viewerIsMember`).
 *  Following is otherwise anonymity-preserving — everyone else only ever sees
 *  the count + their own following toggle, never who else is here. Keyed on the
 *  persona's non-identifying `id`, never slug/handle. */
export const getFollowers = (id: string, signal?: AbortSignal) =>
  apiGet<{ count: number; followers: FollowerDTO[] }>(
    `/subprofiles/${id}/followers`,
    undefined,
    undefined,
    signal,
  );

/**
 * One row of "the personas I follow" (PRD-208), hand-mapped server-side from
 * `Subprofile` + `subprofile_followers`.
 *
 * The three address fields are the ONLY way a row builds its link, and they
 * carry the anonymity rule with them: `ownerSlug` is the CREATOR's profile
 * slug on a LINKED persona and `null` on every unlinked one, exactly as
 * `SubprofileCardDTO` does it, so a pseudonymous persona never discloses who
 * is behind it. `personaOwnerAddress` in `personaLinks.data.ts` is the only
 * sanctioned builder; a row whose address cannot be resolved renders without a
 * link rather than fabricating a dead `/p/<slug>`.
 */
export interface FollowedPersonaDTO {
  id: string;
  displayName: string;
  kind: SubprofileKind;
  tagline: string | null;
  avatarUrl: string | null;
  accent: string | null;
  slug: string;
  handle: string | null;
  linkVisibility: LinkVisibility;
  ownerSlug: string | null;
  /** The owner member's display name — LINKED personas only, else null, on the
   *  same anonymity rule as `ownerSlug` and the same field the directory card
   *  carries. Titles a persona still named after its profession as
   *  "Owner Name | Dancer" (`personaTitleName`). */
  ownerName: string | null;
  followerCount: number;
  /** ISO instant this member started following. Newest first in the list. */
  followedAt: string;
  // The directory card's fields, so the "You follow" tab draws the same
  // portrait card as "Everyone" (`followedCard.adapters.ts`). Same meaning
  // and types as on `SubprofileCardDTO`, and optional because an older server
  // sends none of them: the adapter normalizes each one to the card's default.
  coverUrl?: string | null;
  crop?: CropRect | null;
  coverCrop?: CropRect | null;
  availability?: string | null;
  availabilityUpdatedAt?: string | null;
  tags?: string[];
  /** True on every row the server sends, since the list IS the follows. Read
   *  so an in-place unfollow (`followedPersonasCache.ts`) can flip it. */
  viewerFollowing?: boolean;
  viewerIsMember?: boolean;
  credits?: CardCreditsDTO;
  table?: CardTableSummary;
}

/** One page of `GET /subprofiles/following`. */
export interface FollowedPersonasPage {
  items: FollowedPersonaDTO[];
  total: number;
  page: number;
  pageSize: number;
  /** Keyset cursor for the page after this one, sent back as `?before=`;
   *  null on the last page. Absent from an older server, which pages by
   *  number alone. */
  nextCursor?: string | null;
}

/**
 * The personas the signed-in member follows, newest follow first.
 *
 * Reads only the caller's own follows: the endpoint takes no member parameter,
 * because who a member follows is theirs alone. Personas that have since been
 * unpublished, made private, owner-removed, taken down, or blocked either way
 * are filtered SERVER-SIDE, so this list can never resurrect something
 * moderation removed.
 */
export const getFollowedPersonas = (page: number, signal?: AbortSignal) =>
  apiGet<FollowedPersonasPage>(
    `/subprofiles/following?page=${page}`,
    undefined,
    undefined,
    signal,
  );

/**
 * The page of followed personas after `cursor` (a previous page's
 * `nextCursor`). Keyset paging, so a row unfollowed in place on an earlier
 * page never shifts what this one returns, which page numbers would. The
 * cursor is opaque, so it is URL-encoded as it stands.
 */
export const getFollowedPersonasAfter = (
  cursor: string,
  signal?: AbortSignal,
) =>
  apiGet<FollowedPersonasPage>(
    `/subprofiles/following?before=${encodeURIComponent(cursor)}`,
    undefined,
    undefined,
    signal,
  );

// ── Co-ownership (contract C6) ───────────────────────────────────────────────

/** List a persona's co-owners (creator + accepted invitees). */
export const listSubprofileMembers = (id: string, signal?: AbortSignal) =>
  apiGet<MemberDTO[]>(
    `/subprofiles/${id}/members`,
    undefined,
    undefined,
    signal,
  );

/** Invite another member to co-own this persona. Addressed by the invitee's
 *  profile SLUG (the repo convention — mirrors `recipientHandle` /
 *  `memberHandles` in messaging), resolved to a userId server-side. */
export const inviteCoOwner = (id: string, slug: string) =>
  apiPost<PersonaInviteDTO>(`/subprofiles/${id}/invites`, { slug });

/** List a persona's outstanding/resolved co-owner invites. */
export const listSubprofileInvites = (id: string, signal?: AbortSignal) =>
  apiGet<PersonaInviteDTO[]>(
    `/subprofiles/${id}/invites`,
    undefined,
    undefined,
    signal,
  );

/** Revoke a pending co-owner invite. */
export const revokeSubprofileInvite = (id: string, inviteId: string) =>
  apiDelete<{ ok: true }>(`/subprofiles/${id}/invites/${inviteId}`);

/** Leave a persona the current member co-owns (never the sole creator). */
export const leaveSubprofile = (id: string) =>
  apiDelete<{ ok: true }>(`/subprofiles/${id}/members/me`);

/**
 * Remove another co-owner from a persona, addressed by their profile SLUG
 * (the repo convention for member-addressed routes). Creator-only server-side;
 * the creator can't remove themselves this way (that's delete, or leave).
 * Without this the creator's only recourse against a co-owner who turned
 * hostile was deleting the whole persona.
 */
export const removeSubprofileMember = (id: string, slug: string) =>
  apiDelete<{ ok: true }>(
    `/subprofiles/${id}/members/${encodeURIComponent(slug)}`,
  );

/** The current member's own incoming co-owner invites, across all personas. */
export const listMyPersonaInvites = (signal?: AbortSignal) =>
  apiGet<MyInviteDTO[]>(
    "/subprofiles/invites/mine",
    undefined,
    undefined,
    signal,
  );

/** Accept an incoming co-owner invite. */
export const acceptPersonaInvite = (inviteId: string) =>
  apiPost<{ ok: true }>(`/subprofiles/invites/${inviteId}/accept`);

/** Decline an incoming co-owner invite. */
export const declinePersonaInvite = (inviteId: string) =>
  apiPost<{ ok: true }>(`/subprofiles/invites/${inviteId}/decline`);
