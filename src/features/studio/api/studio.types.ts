import {
  STUDIO_SAFETY_ERROR_CODES,
  type StudioContentWarningId,
  type StudioOwnerClaimDTO,
} from "./studioSafety.types";
import type {
  StudioFollowerGrowthWeekDTO,
  StudioNextReleaseDTO,
  StudioReleaseHealthItemDTO,
} from "./studioDashboard.types";

// Studio v1 wire contract (QUEERPULSE-STUDIO-V1-CONTRACT-2026-10-08.md).
// The vocabularies are the same strings the backend uses; keep them in step.

// Studio artist kinds (QUEERPULSE-STUDIO-ARTIST-KINDS-DESIGN-2026-10-14.md).
export const STUDIO_FORMATS = [
  "music",
  "podcast",
  "spoken_word",
  "performance",
] as const;
export type StudioFormat = (typeof STUDIO_FORMATS)[number];

/** The one map from persona kind to Studio format. It mirrors
 *  STUDIO_FORMAT_BY_KIND in queerpulse-backend/src/studio/studio.constants.ts
 *  pair for pair and in the same order; scripts/check-work-taxonomy.mjs
 *  compares the two. Every list of Studio artist kinds derives from it. */
export const STUDIO_FORMAT_BY_KIND = {
  musician: "music",
  dj: "music",
  podcaster: "podcast",
  podcast_producer: "podcast",
  poet: "spoken_word",
  spoken_word: "spoken_word",
  drag: "performance",
  performer: "performance",
  dancer: "performance",
  voguer: "performance",
  burlesque: "performance",
} as const satisfies Record<string, StudioFormat>;

export type StudioArtistPersonaKind = keyof typeof STUDIO_FORMAT_BY_KIND;

/** Every persona kind that releases in Studio, in map order. */
export const STUDIO_ARTIST_PERSONA_KINDS = Object.keys(
  STUDIO_FORMAT_BY_KIND,
) as readonly StudioArtistPersonaKind[];

const STUDIO_ARTIST_KIND_SET: ReadonlySet<string> = new Set(
  STUDIO_ARTIST_PERSONA_KINDS,
);

export function isStudioArtistPersonaKind(
  kind: string,
): kind is StudioArtistPersonaKind {
  return STUDIO_ARTIST_KIND_SET.has(kind);
}

/** The Studio format of a persona kind, or null for a kind that does not
 *  release in Studio. */
export function studioFormatOfKind(kind: string): StudioFormat | null {
  return isStudioArtistPersonaKind(kind) ? STUDIO_FORMAT_BY_KIND[kind] : null;
}

export const STUDIO_RELEASE_TYPES = [
  "album",
  "ep",
  "single",
  "mix",
  "podcast",
  "edit",
  "lip_sync",
] as const;
export type StudioReleaseType = (typeof STUDIO_RELEASE_TYPES)[number];

export const STUDIO_RELEASE_STATUSES = [
  "draft",
  "scheduled",
  "published",
  "taken_down",
] as const;
export type StudioReleaseStatus = (typeof STUDIO_RELEASE_STATUSES)[number];

export const STUDIO_AUDIO_CONTENT_TYPES = ["audio/mpeg", "audio/mp4"] as const;
export type StudioAudioContentType =
  (typeof STUDIO_AUDIO_CONTENT_TYPES)[number];

export const STUDIO_SEARCH_TYPES = [
  "all",
  "releases",
  "tracks",
  "artists",
  "playlists",
] as const;
export type StudioSearchType = (typeof STUDIO_SEARCH_TYPES)[number];

// Studio v2 vocabularies (QUEERPULSE-STUDIO-V2-CONTRACT-2026-10-13.md).
export const STUDIO_PLAYLIST_VISIBILITIES = [
  "public",
  "connections",
  "private",
] as const;
export type StudioPlaylistVisibility =
  (typeof STUDIO_PLAYLIST_VISIBILITIES)[number];

/** Counts from 1 to 4 are withheld on "Your numbers". */
export const STUDIO_STATS_THRESHOLD = 5;

export const STUDIO_PLAYLIST_LIMITS = {
  nameMax: 80,
  descriptionMax: 500,
  playlistsPerMember: 100,
  tracksPerPlaylist: 500,
  tracksPerAdd: 50,
  playlistsPerPage: 24,
  /** Playlists a member may feature on their profile. */
  profileFeaturedMax: 12,
  trackPlaylistsMax: 6,
  /** Liked songs: rows per page of `GET /studio/playlists/liked`. */
  likedTracksPerPage: 100,
  /** Collaborative playlists: invited plus active editors on one playlist. */
  editorsMax: 10,
  /** The most co-owners `GET :id/editor-candidates` answers with. */
  editorCandidatesMax: 50,
  /** How often an open collaborative playlist reads itself again while the
   *  tab is visible. */
  collaborativeRefreshMs: 30_000,
} as const;

// Studio v3 artist tools vocabularies
// (QUEERPULSE-STUDIO-V3-ARTIST-TOOLS-CONTRACT-2026-10-13.md).
export const STUDIO_SUPPORT_PLATFORMS = [
  "bandcamp",
  "kofi",
  "patreon",
] as const;
export type StudioSupportPlatform = (typeof STUDIO_SUPPORT_PLATFORMS)[number];

export const STUDIO_SCHEDULE_MIN_LEAD_MINUTES = 15;
export const STUDIO_SCHEDULE_MAX_LEAD_DAYS = 365;
/** The server fills an empty releasedOn with the publish date in this zone.
 *  The member picks and reads times in their own zone. */
export const STUDIO_SCHEDULE_TIME_ZONE = "Europe/Lisbon";
export const STUDIO_VERSION_NOTE_MAX = 280;
export const STUDIO_BUY_URL_MAX = 1000;
/** Studio purchases (contract 2.1): a price is a fixed price or a minimum. */
export const STUDIO_PRICE_MODES = ["fixed", "name_your_price"] as const;
export type StudioPriceMode = (typeof STUDIO_PRICE_MODES)[number];
/** On the wire; `mode` is a string so a newer server's mode reads as no price. */
export interface StudioPriceDTO {
  mode: string;
  /** Fixed: the price. Name your price: the minimum. Integer euro cents. */
  amountCents: number;
}
/** The PATCH body's price; null takes the item off sale. */
export interface StudioPriceInput {
  mode: StudioPriceMode;
  amountCents: number;
}
export const STUDIO_PRESS = {
  pitchMax: 140,
  bioMax: 1500,
  featuredMax: 5,
  quotesMax: 3,
  quoteMax: 300,
  sourceMax: 80,
  contactMax: 1000,
  releasesShown: 6,
} as const;
/** A preview token as the server mints it. Anything else is a 404 without
 *  a request. */
export const STUDIO_PREVIEW_TOKEN_PATTERN = /^[0-9a-f]{64}$/;

export const STUDIO_GENRES = [
  "fado",
  "electronic",
  "folk",
  "experimental",
  "pop",
  "hip-hop",
  "r-and-b",
  "rock",
  "jazz",
  "classical",
  "ambient",
  // Artist kinds: the default genre of poet and spoken word releases.
  "spoken-word",
  "other",
] as const;
export type StudioGenre = (typeof STUDIO_GENRES)[number];

/** Most genres one release can carry (the first leads). Mirrors the
 *  backend's STUDIO_LIMITS.releaseGenresMax. */
export const STUDIO_RELEASE_GENRES_MAX = 5;

// Studio discovery vocabularies (QUEERPULSE-STUDIO-DISCOVERY-CONTRACT-2026-10-13.md).
// Same strings and order as the backend's studio.constants.ts.
export const STUDIO_MOODS = [
  "late-night",
  "euphoric",
  "tender",
  "melancholy",
  "defiant",
  "dreamy",
  "slow-burn",
  "calm",
] as const;
export type StudioMood = (typeof STUDIO_MOODS)[number];

export const STUDIO_CREDIT_ROLES = [
  "featured",
  "producer",
  "co-writer",
  "mixing",
  "mastering",
  "remix",
  "cover-art",
  "other",
] as const;
export type StudioCreditRole = (typeof STUDIO_CREDIT_ROLES)[number];

export const STUDIO_CURATION_SHELVES = [
  "featured",
  "staff_picks",
  "new_this_week",
] as const;
export type StudioCurationShelf = (typeof STUDIO_CURATION_SHELVES)[number];

export const STUDIO_SCENE_STATUSES = ["active", "archived"] as const;
export type StudioSceneStatus = (typeof STUDIO_SCENE_STATUSES)[number];

export const STUDIO_PERSONA_CREDIT_STATUSES = [
  "pending",
  "accepted",
  "declined",
] as const;
export type StudioPersonaCreditStatus =
  (typeof STUDIO_PERSONA_CREDIT_STATUSES)[number];

/** Lowercase letters and digits in runs joined by single hyphens. */
export const STUDIO_SCENE_SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

export const STUDIO_DISCOVERY_LIMITS = {
  curationFeaturedMax: 1,
  /** staff_picks and new_this_week each. */
  curationShelfMax: 12,
  curationNoteMaxLength: 140,
  spotlightArtistOfTheMonthMax: 1,
  spotlightNewStarsMax: 12,
  sceneNameMaxLength: 60,
  sceneCityMaxLength: 60,
  sceneBlurbMaxLength: 500,
  sceneSlugMinLength: 2,
  sceneSlugMaxLength: 60,
  sceneArtistsShown: 24,
  sceneUpcomingEvents: 6,
  sceneReleasesPerPage: 24,
  /** On top of the 20 free-text rows. */
  personaCreditsPerTrack: 20,
  creditHandleMaxLength: 60,
  creditInboxPerSection: 100,
  appearsOnPerPage: 24,
  relatedArtistsMax: 8,
  radioMaxItems: 300,
  adminSearchResults: 20,
  adminSearchQueryMaxLength: 80,
} as const;

/** The release types each persona kind can make, by format: music (album,
 *  EP and single for musicians, mix for DJs), podcast (the show only),
 *  spoken word (album, EP, single) and performance (edit, lip-sync mix).
 *  The first entry is the upload form's default. */
export const STUDIO_RELEASE_TYPES_BY_KIND: Record<
  StudioArtistPersonaKind,
  readonly StudioReleaseType[]
> = {
  musician: ["album", "ep", "single"],
  dj: ["mix"],
  podcaster: ["podcast"],
  podcast_producer: ["podcast"],
  poet: ["album", "ep", "single"],
  spoken_word: ["album", "ep", "single"],
  drag: ["edit", "lip_sync"],
  performer: ["edit", "lip_sync"],
  dancer: ["edit", "lip_sync"],
  voguer: ["edit", "lip_sync"],
  burlesque: ["edit", "lip_sync"],
};

/** Release types whose tracks credit their sources, and need at least one
 *  source on every track with audio to publish (spec 4.4). */
export const STUDIO_SOURCED_RELEASE_TYPES: readonly StudioReleaseType[] = [
  "edit",
  "lip_sync",
  "mix",
];

export const STUDIO_LIMITS = {
  titleMax: 120,
  descriptionMax: 2000,
  lyricsMax: 10000,
  creditsMax: 20,
  creditFieldMax: 80,
  audioMaxBytes: 52428800,
  releasesPerPage: 24,
  searchPerType: 20,
  tracksPerReleaseMax: 50,
  /** Artist kinds: a podcast show holds more episodes than the track cap. */
  episodesPerShow: 500,
  searchQueryMax: 80,
  takedownReasonMax: 500,
  /** Artist kinds: a podcast-format persona's audio cap (250 MB). */
  audioMaxBytesPodcast: 262144000,
  /** Lyrics or transcript on podcast and spoken word tracks. */
  transcriptMax: 60000,
  notesMax: 4000,
  sourcesMax: 100,
  sourceFieldMax: 120,
} as const;

/** Studio landing v2 limits (contract 1.4). The count floor reuses
 *  STUDIO_STATS_THRESHOLD. */
export const STUDIO_LANDING_LIMITS = {
  previewsShown: 5,
  openPreviewsMax: 10,
  artistCardsMax: 6,
  artistCardsShownMin: 2,
  quoteMaxLength: 240,
  photoAltMaxLength: 200,
  photoCreditMaxLength: 120,
  foundingArtistsMax: 50,
  accessRequestsPageSize: 30,
} as const;

export const STUDIO_ERROR_CODES = [
  "studio_access_required",
  "studio_not_persona_owner",
  "studio_persona_kind_not_allowed",
  "studio_publish_missing_title",
  "studio_publish_missing_cover",
  "studio_publish_missing_rights",
  "studio_publish_missing_tracks",
  "studio_publish_tracks_pending",
  "studio_release_not_draft",
  "studio_release_type_mismatch",
  "studio_track_order_mismatch",
  "studio_track_limit",
  "studio_audio_unreadable",
  "studio_audio_wrong_owner",
  "studio_playlist_limit",
  "studio_playlist_track_limit",
  "studio_playlist_order_mismatch",
  "studio_playlist_credit_not_allowed",
  "studio_playlist_track_unavailable",
  "studio_release_not_schedulable",
  "studio_release_needs_playable_track",
  "studio_release_no_changes",
  "studio_preview_not_available",
  "studio_preview_not_found",
  "studio_schedule_out_of_range",
  "studio_press_track_not_allowed",
  // Studio open pages: the withdrawn 410, the dispute refusals and the staff
  // decision refusals (PLAN-1 "Error codes added").
  "studio_release_withdrawn",
  "studio_release_not_taken_down",
  "studio_dispute_already_open",
  "studio_dispute_limit_reached",
  "studio_dispute_not_open",
  "studio_takedown_report_mismatch",
  "studio_takedown_report_not_open",
  // A staff restore of a release with an open dispute: it restores through
  // that dispute's uphold instead.
  "studio_release_has_open_dispute",
  "studio_radio_filter_required",
  "studio_scene_not_found",
  "studio_credit_candidate_not_found",
  "studio_credit_not_found",
  "studio_curation_shelf_full",
  "studio_curation_already_on_shelf",
  "studio_curation_order_mismatch",
  // Studio spotlight (contract 2026-10-29).
  "studio_spotlight_not_an_artist",
  "studio_spotlight_no_release",
  "studio_spotlight_slot_full",
  "studio_spotlight_already_in_slot",
  "studio_spotlight_order_mismatch",
  "studio_spotlight_not_found",
  "studio_scene_slug_taken",
  "studio_scene_order_mismatch",
  "studio_credit_already_requested",
  "studio_credit_limit",
  "studio_credit_not_pending",
  "studio_credit_not_accepted",
  "studio_scene_cover_changed",
  "studio_scene_not_available",
  "studio_curation_release_not_published",
  "studio_scene_event_not_pinnable",
  "studio_credit_persona_not_creditable",
  "studio_credit_self_persona",
  "studio_chapters_out_of_range",
  // Studio artist kinds (spec section 10).
  "studio_publish_missing_sources",
  "studio_episode_show_not_published",
  "studio_episode_already_published",
  "studio_episode_order_locked",
  "studio_not_a_podcast",
  "studio_episode_limit",
  // Studio collaborative playlists (contract 2026-10-14).
  "studio_playlist_not_found",
  "studio_playlist_owner_only",
  "studio_playlist_editor_source_mismatch",
  "studio_playlist_editor_cap",
  "studio_playlist_editor_ineligible",
  "studio_playlist_invite_unavailable",
  "studio_playlist_invite_not_found",
  "studio_playlist_credit_change_removes_editors",
  "studio_playlist_entry_not_found",
  "studio_playlist_editor_not_found",
  "studio_milestone_not_found",
  "studio_supporter_artist_not_found",
  "studio_supporter_own_persona",
  "studio_supporter_identity_not_yours",
  // Studio purchases (contract section 7).
  "studio_persona_not_found",
  "studio_release_type_not_for_sale",
  "studio_price_out_of_range",
  "studio_payment_methods_needed_for_sale",
  "studio_payment_methods_limit",
  "studio_payment_link_invalid",
  "studio_payment_mbway_invalid",
  "studio_payment_iban_invalid",
  "studio_purchase_item_required",
  "studio_purchase_item_not_found",
  "studio_purchase_own_persona",
  "studio_purchase_not_for_sale",
  "studio_purchase_release_not_published",
  "studio_purchase_track_unavailable",
  "studio_purchase_unavailable",
  "studio_purchase_no_payment_methods",
  "studio_purchase_pending_exists",
  "studio_purchase_already_owned",
  "studio_purchase_amount_below_minimum",
  "studio_purchase_amount_above_cap",
  "studio_purchase_price_changed",
  "studio_purchase_reference_invalid",
  "studio_purchase_reference_taken",
  "studio_purchase_not_found",
  "studio_purchase_not_pending",
  "studio_purchase_wall_not_available",
  "studio_purchase_not_confirmed",
  "studio_download_item_deleted",
  "studio_download_track_removed",
  "studio_download_release_taken_down",
  "studio_download_artist_unavailable",
  "studio_download_track_withheld",
  "studio_download_track_not_ready",
  "studio_download_track_preparing",
  // Studio landing v2 (QUEERPULSE-STUDIO-LANDING-V2-CONTRACT-2026-10-28.md, 17).
  "studio_landing_preview_unavailable",
  "studio_landing_preview_not_found",
  "studio_landing_preview_track_not_eligible",
  "studio_landing_preview_exists",
  "studio_landing_previews_full",
  "studio_landing_preview_no_reachable_owner",
  "studio_landing_preview_not_pending",
  "studio_landing_preview_not_approved",
  "studio_landing_preview_main_persona_only",
  "studio_landing_consent_required",
  "studio_landing_persona_not_eligible",
  "studio_landing_card_exists",
  "studio_landing_cards_full",
  "studio_landing_card_not_found",
  "studio_landing_photo_not_yours",
  "studio_landing_order_mismatch",
  "studio_founding_persona_not_eligible",
  "studio_founding_artist_exists",
  "studio_founding_artists_full",
  "studio_founding_artist_not_found",
  "studio_access_request_exists",
  "studio_access_already_granted",
  "studio_access_request_not_found",
  // Staff Studio access drawer: the member id names no account (404).
  "studio_member_not_found",
  // Studio readable links: a code and name that fit more than one item (404).
  "studio_link_ambiguous",
  // Studio safety and moderation (contract "Error codes").
  ...STUDIO_SAFETY_ERROR_CODES,
] as const;
export type StudioErrorCode = (typeof STUDIO_ERROR_CODES)[number];

export interface StudioArtistRefDTO {
  /** The subprofile (persona) id. */
  id: string;
  /** For /p/<handle>; may be empty. */
  handle: string;
  name: string;
  kind: StudioArtistPersonaKind;
  avatarUrl: string | null;
  /** Artist kinds. Optional so an older server and the v1 to v3 fixtures
   *  keep compiling; the adapter reads the persona kind when it is missing. */
  format?: StudioFormat;
}

export interface StudioCreditDTO {
  name: string;
  role: string;
}

export interface StudioTrackSummaryDTO {
  /** Studio safety: the artist and staff union, de-duplicated, D7 order. */
  contentWarnings?: StudioContentWarningId[];
  /** Studio safety: true while a copyright claim holds the track offline. */
  isWithheld?: boolean;
  /** Owner rows only: what PATCH contentWarnings set. */
  artistContentWarnings?: StudioContentWarningId[];
  /** Owner rows only: our team's warnings, locked chips "Added by our team". */
  staffContentWarnings?: StudioContentWarningId[];
  /** Owner rows only: our team marked the track explicit. */
  isExplicitLocked?: boolean;
  /** Owner rows only (Studio purchases): the track's own price; null or
   *  missing reads as not for sale. */
  price?: StudioPriceDTO | null;
  id: string;
  /** 1-based and contiguous. */
  position: number;
  title: string;
  /** Null until the audio upload is confirmed. */
  durationSeconds: number | null;
  isExplicit: boolean;
  hasAudio: boolean;
  /** Artist kinds. When the episode went live; podcast episodes only. */
  publishedAt?: string | null;
  /** Artist kinds. True only on the owner's row of an unpublished episode. */
  isDraft?: boolean;
  /** Artist kinds. The show notes on one line, cut on a word at 200
   *  characters with "…"; null without notes. */
  notesExcerpt?: string | null;
  /** Listening: owner rows of GET /studio/releases/:id only (isOwner true).
   *  Listener and staff rows omit these keys entirely. */
  hasAnalysis?: boolean;
  /** Contract F.3: the stored measurements, for the editor's loudness note. */
  loudnessLufs?: number | null;
  peakDb?: number | null;
  syncedLyrics?: StudioSyncedLyricLine[] | null;
  chapters?: StudioChapter[] | null;
}

export interface StudioReleaseCardDTO {
  id: string;
  title: string;
  type: StudioReleaseType;
  coverUrl: string | null;
  /** YYYY-MM-DD. */
  releasedOn: string | null;
  trackCount: number;
  /** Sum of the tracks that have audio. */
  totalDurationSeconds: number;
  artist: StudioArtistRefDTO;
  /** v2: when the release went live; null for a draft. Lists arrive ordered
   *  by it (published_at desc, id desc). */
  publishedAt: string | null;
  /** v2: on every card (was release-only). The lead of `genres`. */
  genre: string | null;
  /** Every genre the release carries, lead first. Unlisted legacy values
   *  arrive as stored. */
  genres: string[];
  /** Discovery: one of STUDIO_MOODS or null. Typed as a string so a value
   *  from a newer server reads as null in the adapter. */
  mood: string | null;
  /** Discovery: null when unset or when the scene is archived. */
  scene: StudioSceneRefDTO | null;
  /** Artist kinds: the persona's format, derived on the server at read time. */
  format?: StudioFormat;
}

export interface StudioReleaseDTO extends StudioReleaseCardDTO {
  /** Studio safety: owner only, every track's claims, newest acceptedAt
   *  first; [] for listeners and staff. */
  claims?: StudioOwnerClaimDTO[];
  description: string | null;
  status: StudioReleaseStatus;
  tracks: StudioTrackSummaryDTO[];
  isOwner: boolean;
  /** Owner-only; null for everyone else. */
  rightsConfirmedAt: string | null;
  /** Owner-only; null for everyone else. */
  takedownReason: string | null;
  // Studio v3. Optional here so a frontend that ships before the backend,
  // and the v1/v2 fixtures, keep working; the adapters default every one.
  /** Set while scheduled. */
  publishAt?: string | null;
  buyUrl?: string | null;
  /** The artist marked the release to play without gaps between tracks. */
  isGapless?: boolean;
  /** Studio purchases: null or missing reads as not for sale. */
  price?: StudioPriceDTO | null;
  /** The persona's Bandcamp, Ko-fi and Patreon links, in persona order. */
  supportLinks?: StudioSupportLinkDTO[];
  /** 1 when no version rows exist. */
  version?: number;
  /** Newest first; [] for version 1. */
  versions?: StudioReleaseVersionDTO[];
  /** The viewer's Notify me state; false unless scheduled. */
  isReminderSet?: boolean;
  /** True only on GET /studio/previews/:token. */
  isPreview?: boolean;
  /** Owner only: tracks changed since the last version (or the publish). */
  hasUnnotedChanges?: boolean;
  /** Owner only. */
  previewToken?: string | null;
  /** Owner only. */
  previewLinkCreatedAt?: string | null;
  /** Open pages: the latest dispute, owners only (null for listeners and
   *  the staff view). The server sends it on every release response; it is
   *  optional here so fixtures written before it still compile, and the
   *  adapter reads a missing field as null. */
  dispute?: StudioReleaseDisputeDTO | null;
  /** True exactly when the caller owns the release, it is taken down, no
   *  dispute is open and fewer than 3 exist. Always sent; a missing field
   *  reads as false. */
  canDispute?: boolean;
  /** Discovery, owner only (null for everyone else). Kept while the scene is
   *  archived, so the editor can show the kept link. */
  sceneId: string | null;
  /** Discovery: the album page "Credits" summary, one row per persona. */
  personaCredits: StudioReleaseCreditSummaryDTO[];
}

export interface StudioTrackDTO extends StudioTrackSummaryDTO {
  /** Studio safety: owner only; [] for everyone else. */
  claims?: StudioOwnerClaimDTO[];
  releaseId: string;
  credits: StudioCreditDTO[];
  lyrics: string | null;
  /** Artist kinds. Show notes as written; null outside podcast tracks. */
  notes?: string | null;
  /** Artist kinds. Song credits on edit, lip-sync and mix tracks; [] else. */
  sources?: StudioSource[];
  /** Listening (contract A.3): the same for viewers and owners. */
  syncedLyrics: StudioSyncedLyricLine[] | null;
  chapters: StudioChapter[] | null;
  /** `status` is sent on the track detail's card: a taken-down release
   *  reaches its owner there. A missing status reads as published. */
  release: StudioReleaseCardDTO & { status?: StudioReleaseStatus };
  /** Discovery: accepted credits to public personas only, in
   *  STUDIO_CREDIT_ROLES order then created_at. */
  personaCredits: StudioPersonaCreditPublicDTO[];
}

export interface StudioArtistDTO {
  artist: StudioArtistRefDTO & {
    bio: string | null;
    city: string | null;
    /** The persona's wide cover photo; null without one. */
    coverUrl: string | null;
    /** skinData.studioHero; null when the owner never chose a layout. */
    studioHero: "banner" | "portrait" | "both" | null;
    /** Landing v2: a studio_founding_artists row names this persona.
     *  Optional so older fixtures stay valid; missing reads false. */
    isFoundingArtist?: boolean;
  };
  /** Published, newest first. */
  releases: StudioReleaseCardDTO[];
  /** Drafts, scheduled and taken-down releases; null unless the viewer owns
   *  the persona. */
  ownerReleases: StudioOwnerReleaseDTO[] | null;
  /** v2: shown as is; already public on persona pages. */
  followerCount: number;
  /** v2: the viewer's own follow state. */
  isFollowing: boolean;
  /** v2: public playlists credited to this persona, newest updated first,
   *  at most 24. */
  playlists: StudioPlaylistCardDTO[];
  /** v3: the persona's links on STUDIO_SUPPORT_PLATFORMS, persona order. */
  supportLinks?: StudioSupportLinkDTO[];
  /** v3: scheduled releases, soonest first, at most 6. */
  upcoming?: StudioUpcomingReleaseDTO[];
}

export interface StudioMeDTO {
  hasAccess: boolean;
  /** Empty when hasAccess is false. */
  uploadablePersonas: StudioArtistRefDTO[];
  /** DES-84: accepted claims on the member's releases they can still
   *  counter, 0 without a grant. Optional: an older server leaves it out. */
  counterWindowsOpen?: number;
  /** Landing v2: a Studio access request is waiting. Always false when
   *  hasAccess is true; missing reads false. */
  hasPendingRequest?: boolean;
  /** Landing v2: the waiting request asked to release music; missing reads
   *  false. */
  wantsToRelease?: boolean;
}

export interface StudioPageDTO<Item> {
  items: Item[];
  pageInfo: { nextCursor: string | null; hasMore: boolean };
}

export interface StudioSearchResultDTO {
  releases: StudioReleaseCardDTO[];
  tracks: StudioPlaylistTrackDTO[];
  artists: StudioArtistRefDTO[];
  /** v2: public playlists only; [] unless the type is all or playlists. */
  playlists: StudioPlaylistCardDTO[];
  /** ENG-05: sent only when `type` names one type (not `all`). Pass it back
   *  as `cursor` for the next 20 of that type; null on the last page. The
   *  multi-type search omits it and stays at 20 per type. */
  nextCursor?: string | null;
}

/** ENG-05: the query a single-type search page sends. `cursor` is the
 *  previous page's `nextCursor`; omit it for the first page. */
export interface StudioSearchPageParamsDTO {
  q: string;
  type: Exclude<StudioSearchType, "all">;
  cursor?: string;
}

/** A presigned GET. Its lifetime is per track (contract A.2):
 *  min(max(900, durationSeconds + 600), 21600) seconds. */
export interface StudioStreamDTO {
  url: string;
  expiresAt: string;
  /** Exactly 200 integers from 0 to 255, or null before analysis. */
  waveformPeaks: number[] | null;
  /** One decimal. */
  loudnessLufs: number | null;
  /** One decimal. */
  peakDb: number | null;
  /** Set when the release plays without gaps: the nearest earlier playable
   *  track, the one this track follows straight on from. Null otherwise. */
  gaplessAfterTrackId?: string | null;
}

/** What the player keeps of a stream: the analysis alone (the URL stays
 *  in memory with the player). */
export type StudioStreamAnalysis = Pick<
  StudioStreamDTO,
  "waveformPeaks" | "loudnessLufs" | "peakDb"
>;

export interface StudioAccessGrantDTO {
  userId: string;
  grantedAt: string;
  grantedBy: { id: string; displayName: string } | null;
}

export interface CreateStudioReleaseBody {
  subprofileId: string;
  type: StudioReleaseType;
  title: string;
}

/** null clears description and release date (contract delta, see
 *  "Decisions"); a cover can be replaced and never cleared in v1. */
export interface UpdateStudioReleaseBody {
  title?: string;
  type?: StudioReleaseType;
  description?: string | null;
  /** At most STUDIO_RELEASE_GENRES_MAX, unique; [] clears. */
  genres?: string[];
  releasedOn?: string | null;
  coverKey?: string;
  rightsConfirmed?: true;
  /** Discovery: null clears. */
  mood?: StudioMood | null;
  /** Discovery: null clears; a new value must be an active scene. */
  sceneId?: string | null;
  /** v3: https only, at most 1000 characters; null clears it. */
  buyUrl?: string | null;
  /** Play without gaps between consecutive tracks. */
  isGapless?: boolean;
  /** Studio purchases: absent keeps the price, null takes the release off sale. */
  price?: StudioPriceInput | null;
}

export interface CreateStudioTrackBody {
  title: string;
}

export interface UpdateStudioTrackBody {
  /** Studio safety: replaces the artist list; [] clears it. The staff list
   *  is never touched by this route. */
  contentWarnings?: StudioContentWarningId[];
  title?: string;
  credits?: StudioCreditDTO[];
  lyrics?: string | null;
  isExplicit?: boolean;
  /** Artist kinds: podcast releases only; up to 4000 characters, null clears. */
  notes?: string | null;
  /** Artist kinds: up to 100 rows; [] clears (null is a 400). */
  sources?: StudioSource[];
  /** Listening (contract A.5): omitted means unchanged, null clears.
   *  loudnessLufs and peakDb travel together. */
  waveformPeaks?: number[] | null;
  loudnessLufs?: number | null;
  peakDb?: number | null;
  syncedLyrics?: StudioSyncedLyricLine[] | null;
  chapters?: StudioChapterInput[] | null;
  /** Studio purchases: absent keeps the price, null takes the track off sale. */
  price?: StudioPriceInput | null;
}

// ── Studio v2: playlists, genres, stats ───────────────────────────────────

/** A member credit; `slug` addresses the member's profile (/members/<slug>). */
export interface StudioPlaylistMemberDTO {
  id: string;
  slug: string;
  displayName: string;
  avatarUrl: string | null;
  /** PRD-507. A paused, suspended or deleting account: `slug` and
   *  `displayName` arrive empty and the view shows the inactive label. */
  isInactiveMember?: true;
}

/** Who a playlist shows as. Exactly one of persona and member is set. */
export interface StudioPlaylistCreditDTO {
  persona: StudioArtistRefDTO | null;
  member: StudioPlaylistMemberDTO | null;
}

export interface StudioPlaylistCardDTO {
  id: string;
  name: string;
  credit: StudioPlaylistCreditDTO;
  /** Up to four distinct release covers, in playlist order. */
  coverUrls: string[];
  /** Tracks this viewer can play. */
  trackCount: number;
  totalDurationSeconds: number;
  updatedAt: string;
  isOwner: boolean;
  /** Owner only; null for everyone else. */
  visibility: StudioPlaylistVisibility | null;
  /** True when the playlist is public and its persona credit still stands.
   *  Reaches every viewer. Optional so an older backend reads as false. */
  isPublic?: boolean;
  /** Collaborative playlists: the viewer's role, null for everyone else.
   *  Optional so an older backend reads as before (the owner flag alone). */
  role?: StudioPlaylistRole | null;
  /** Active editors, for the owner and editors; null for everyone else. */
  editorCount?: number | null;
}

export type StudioPlaylistTrackDTO = StudioTrackSummaryDTO & {
  release: StudioReleaseCardDTO;
};

export interface StudioPlaylistEntryDTO {
  entryId: string;
  /** 1-based and contiguous across every entry the response carries. */
  position: number;
  addedAt: string;
  /** False only ever reaches the owner. */
  isAvailable: boolean;
  /** Null when the entry is unavailable. */
  track: StudioPlaylistTrackDTO | null;
  /** Owner only, with isAvailable false: set when the cause is a release
   *  takedown. Every other cause sends nothing. */
  unavailableReason?: StudioUnavailableReason;
  /** Who added the entry; sent to the owner and editors only. */
  addedBy?: StudioPlaylistPersonDTO | null;
}

/** One row of Liked songs (`GET /studio/playlists/liked`): the member's own
 *  `studio_track` save. `entryId` is the save's id, `addedAt` when it was
 *  made, and `position` runs 1-based and contiguous across pages. Every
 *  unavailable row reaches the member, since the list is only ever theirs. */
export interface StudioLikedTrackEntryDTO extends StudioPlaylistEntryDTO {
  /** The saved subject id, present on every row, available or not. */
  trackId: string;
  /** The title the member saved, shown when the track is unavailable. */
  savedTitle: string;
}

export interface StudioLikedTracksPageDTO extends StudioPageDTO<StudioLikedTrackEntryDTO> {
  /** Likes the member can play, across the whole list. */
  trackCount: number;
  /** Their total length. */
  totalDurationSeconds: number;
}

export interface StudioPlaylistDTO extends StudioPlaylistCardDTO {
  description: string | null;
  /** Viewers get available entries only, renumbered 1..n. */
  entries: StudioPlaylistEntryDTO[];
  /** Owner only. */
  creditSubprofileId: string | null;
  /** The open invite; sent to the invitee only. */
  invite?: StudioPlaylistInviteDTO | null;
}

/** Slugs from STUDIO_GENRES with at least one listenable published
 *  release, in list order. */
export interface StudioGenresDTO {
  genres: string[];
  /** Cover URL of the newest hearable release in each genre that has one;
   *  an absent key means no cover. Older servers omit the field. */
  covers?: Record<string, string>;
}

/** `value` is null when the count is 1 to 4. */
export interface StudioCountDTO {
  value: number | null;
  isBelowThreshold: boolean;
}

export interface StudioStatsTrackDTO {
  track: StudioTrackSummaryDTO;
  saves: StudioCountDTO;
  playlistInclusions: StudioCountDTO;
  /** Dashboard Part 2: all-time plays, floored; optional so an older server reads as no plays. */
  plays?: StudioCountDTO;
  /** The 28 UTC days ending today, floored. */
  plays28d?: StudioCountDTO;
}

export interface StudioStatsReleaseDTO {
  release: StudioReleaseCardDTO & { status: StudioReleaseStatus };
  saves: StudioCountDTO;
  /** Distinct PUBLIC playlists containing any of its tracks. */
  playlistInclusions: StudioCountDTO;
  tracks: StudioStatsTrackDTO[];
  /** v3: Notify me holders; scheduled releases only, null otherwise. */
  reminders?: StudioCountDTO | null;
  /** Dashboard Part 1: the release checklist, contract order; [] when taken down. Optional so a server that predates it reads as no checklist. */
  health?: StudioReleaseHealthItemDTO[];
  /** Dashboard Part 2: all-time plays, floored; optional so an older server reads as no plays. */
  plays?: StudioCountDTO;
  /** The 28 UTC days ending today, floored. */
  plays28d?: StudioCountDTO;
}

export interface StudioArtistStatsDTO {
  subprofileId: string;
  followerCount: number;
  /** Published first (published_at desc), then the others. */
  releases: StudioStatsReleaseDTO[];
  /** Dashboard Part 1: new followers who still follow, per week. */
  followerGrowth?: StudioFollowerGrowthWeekDTO[];
  /** Dashboard Part 1: the earliest scheduled release, or null. */
  nextRelease?: StudioNextReleaseDTO | null;
}

export interface CreateStudioPlaylistBody {
  name: string;
  description?: string;
  visibility: StudioPlaylistVisibility;
  creditSubprofileId?: string;
}

/** `creditSubprofileId: null` clears a persona credit (shown as the member). */
export interface UpdateStudioPlaylistBody {
  name?: string;
  description?: string;
  visibility?: StudioPlaylistVisibility;
  creditSubprofileId?: string | null;
  /** Sent again after a 409 `studio_playlist_credit_change_removes_editors`,
   *  once the owner agreed to remove the named editors. */
  confirmEditorRemoval?: boolean;
}

// ── Studio collaborative playlists (QUEERPULSE-STUDIO-COLLAB-PLAYLISTS-CONTRACT-2026-10-14.md) ──

export const STUDIO_PLAYLIST_ROLES = ["owner", "editor", "invitee"] as const;
export type StudioPlaylistRole = (typeof STUDIO_PLAYLIST_ROLES)[number];
/** Ended rows never leave the server. */
export type StudioPlaylistEditorStatus = "invited" | "active";
export type StudioPlaylistEditorSource = "member_invite" | "persona_co_owner";
export type StudioPlaylistInviteResponse = "accept" | "decline";

/** A member as the owner and editors see them. No user id on the wire. */
export interface StudioPlaylistPersonDTO {
  /** "" for a member with no profile row: rendered without a link. */
  slug: string;
  displayName: string;
  avatarUrl: string | null;
  /** PRD-507. See `StudioPlaylistMemberDTO.isInactiveMember`. */
  isInactiveMember?: true;
}

export interface StudioPlaylistEditorDTO {
  /** Opaque row id: what `DELETE :id/editors/:editorId` names. */
  editorId: string;
  member: StudioPlaylistPersonDTO;
  status: StudioPlaylistEditorStatus;
  source: StudioPlaylistEditorSource;
  invitedAt: string;
}

/** `GET` and `POST /studio/playlists/:id/editors`. The owner gets invited and
 *  active rows, an editor the active ones; ordered by invite time. */
export interface StudioPlaylistEditorListDTO {
  items: StudioPlaylistEditorDTO[];
}

export interface StudioPlaylistEditorCandidateDTO {
  member: StudioPlaylistPersonDTO;
  isEditor: boolean;
}

/** `GET /studio/playlists/:id/editor-candidates?q=`: the credit persona's
 *  co-owners minus the owner, at most 50. */
export interface StudioPlaylistEditorCandidatesDTO {
  items: StudioPlaylistEditorCandidateDTO[];
}

export interface StudioPlaylistInviteDTO {
  invitedBy: StudioPlaylistPersonDTO;
  invitedAt: string;
}

export interface InviteStudioPlaylistEditorsBody {
  memberSlugs: string[];
}

export interface RespondStudioPlaylistInviteBody {
  response: StudioPlaylistInviteResponse;
}

/** Why the server refused one member of an editors invite. */
export const STUDIO_PLAYLIST_EDITOR_INELIGIBLE_REASONS = [
  /** The slug resolves to no member (a deleted account or a changed link). */
  "not_found",
  /** The playlist owner themselves. */
  "is_owner",
  /** A block, either way, between the owner and the member. */
  "blocked",
  /** The member has no QueerPulse Studio access. */
  "no_studio_access",
  /** A member invite to someone who is no longer an accepted connection. */
  "not_connected",
  /** A persona playlist, and the member no longer co-owns the persona. */
  "not_co_owner",
  /** The playlist no longer shows as the persona (the whole request). */
  "persona_credit_lapsed",
] as const;
export type StudioPlaylistEditorIneligibleReason =
  (typeof STUDIO_PLAYLIST_EDITOR_INELIGIBLE_REASONS)[number];

export interface StudioPlaylistEditorIneligibleMember {
  memberSlug: string;
  reason: StudioPlaylistEditorIneligibleReason;
}

/** 422 `studio_playlist_editor_ineligible`: every slug that failed a check,
 *  and one reason for each. */
export interface StudioEditorIneligibleErrorBody {
  code: "studio_playlist_editor_ineligible";
  memberSlugs: string[];
  ineligibleMembers: StudioPlaylistEditorIneligibleMember[];
}

/** 409 `studio_playlist_credit_change_removes_editors`: who would lose access. */
export interface StudioCreditChangeRemovesEditorsErrorBody {
  code: "studio_playlist_credit_change_removes_editors";
  editors: StudioPlaylistPersonDTO[];
}

// ── Studio open pages (QUEERPULSE-STUDIO-OPEN-DEMO-PAGES-DESIGN-2026-10-13.md) ──

/** Why a save or a playlist entry cannot be opened, when the server says. */
export type StudioUnavailableReason = "withdrawn";

/** The 410 a listener (staff included, on listener routes) gets for a
 *  taken-down release or any of its tracks. It names nothing: no title,
 *  cover, reason or id. */
export interface StudioWithdrawnErrorBody {
  statusCode: 410;
  code: "studio_release_withdrawn";
  /** "This release was withdrawn." */
  message: string;
  /** Added by the global exception filter. */
  error: "Gone";
}

export const STUDIO_DISPUTE_STATUSES = ["open", "upheld", "rejected"] as const;
export type StudioDisputeStatus = (typeof STUDIO_DISPUTE_STATUSES)[number];

export const STUDIO_DISPUTE_LIMITS = {
  noteMax: 1000,
  replyMax: 1000,
  perRelease: 3,
} as const;

/** An artist's dispute about a takedown. It names no member: the server
 *  checks ownership when it is filed and stores none. */
export interface StudioReleaseDisputeDTO {
  id: string;
  status: StudioDisputeStatus;
  note: string;
  staffReply: string | null;
  createdAt: string;
  decidedAt: string | null;
}

/** POST /studio/releases/:id/disputes */
export interface CreateStudioDisputeBody {
  note: string;
}

/** GET and PUT /me/studio-playback. GET answers the defaults without
 *  creating a row; PUT takes any subset, and null or out of range is a 400. */
export interface StudioPlaybackPreferencesDTO {
  /** Studio safety (spec 6.3): pause before a warned track. Default true;
   *  optional so stored rows and fixtures from before it stay valid, and a
   *  missing value reads as on. */
  askBeforeWarnings?: boolean;
  autoplayNext: boolean;
  hideExplicit: boolean;
  /** Whole seconds, 0 (off) to STUDIO_CROSSFADE_MAX_SECONDS. */
  crossfadeSeconds: number;
  /** The single "Listening history" switch; missing reads as on. */
  isListeningHistoryOn?: boolean;
  /** When the first-play notice was shown (ISO, milliseconds); null until then, missing on an older server. */
  listeningNoticeSeenAt?: string | null;
}

export const STUDIO_CROSSFADE_MAX_SECONDS = 12;

/** What a member who never opened Studio settings gets, and what the player
 *  uses before the first read lands. */
export const DEFAULT_STUDIO_PLAYBACK: StudioPlaybackPreferencesDTO = {
  autoplayNext: true,
  hideExplicit: false,
  crossfadeSeconds: 0,
  askBeforeWarnings: true,
  isListeningHistoryOn: true,
  listeningNoticeSeenAt: null,
};

/** PUT /me/studio-playback: a partial update. `hasSeenListeningNotice` is
 *  sent only as true (anything else is a 400) and stamps
 *  listeningNoticeSeenAt once; a later call keeps the first stamp. */
export type StudioPlaybackUpdateDTO = Partial<
  Omit<StudioPlaybackPreferencesDTO, "listeningNoticeSeenAt">
> & { hasSeenListeningNotice?: true };

/** GET and PUT /me/studio-welcome: whether this account has closed the Studio
 *  welcome, and the genres and moods picked in it. GET answers the defaults
 *  (not seen, no picks) without creating a row. */
export interface StudioWelcomeDTO {
  hasSeenWelcome: boolean;
  /** ISO 8601; null until the welcome is closed for the first time. */
  welcomeSeenAt: string | null;
  genres: StudioGenre[];
  moods: StudioMood[];
}

/** PUT /me/studio-welcome: a partial replace. `hasSeenWelcome` is sent only
 *  as true and stamps welcomeSeenAt once; `genres` and `moods` each replace
 *  the stored list when present. */
export interface StudioWelcomeUpdateDTO {
  hasSeenWelcome?: true;
  genres?: StudioGenre[];
  moods?: StudioMood[];
}

/** A release as the flag-review cards show it: the release card plus the
 *  takedown facts. */
export type StudioAdminReleaseSummaryDTO = StudioReleaseCardDTO & {
  status: StudioReleaseStatus;
  takedownReason: string | null;
  takenDownAt: string | null;
};

/** GET /admin/studio/disputes?status=open|upheld|rejected, newest first;
 *  also the 200 answer of uphold and reject. */
export interface StudioAdminDisputeDTO {
  id: string;
  status: StudioDisputeStatus;
  /** The artist's note. */
  note: string;
  staffReply: string | null;
  createdAt: string;
  decidedAt: string | null;
  release: StudioAdminReleaseSummaryDTO;
}

/** GET /admin/studio/releases?status=taken_down, newest takenDownAt first.
 *  `openDisputeId` names the open dispute, if any: restoring such a release
 *  goes through that dispute's uphold, which closes it too. */
export type StudioAdminWithdrawnReleaseDTO = StudioAdminReleaseSummaryDTO & {
  openDisputeId: string | null;
};

/** POST /admin/studio/releases/:id/takedown. Every takedown resolves every
 *  open studio_release report about the release; a named `reportId` must be
 *  one of them (422 studio_takedown_report_mismatch, 409
 *  studio_takedown_report_not_open). */
export interface StudioTakedownBody {
  reason: string;
  reportId?: string;
}

/** POST /admin/studio/disputes/:id/uphold and /reject */
export interface StudioDisputeDecisionBody {
  reply: string;
}

// ── Studio discovery: moods, curation, scenes, persona credits, radio ─────

export interface StudioSceneRefDTO {
  slug: string;
  name: string;
}

/** Moods with at least one listenable published release, in STUDIO_MOODS
 *  order. Counts stay off the wire. */
export interface StudioMoodsDTO {
  moods: string[];
  /** Cover URL of the newest hearable release in each mood that has one;
   *  an absent key means no cover. Older servers omit the field. */
  covers?: Record<string, string>;
}

/** One pick: the release card plus the staff note. */
export type StudioCuratedPickDTO = StudioReleaseCardDTO & {
  note: string | null;
};

export interface StudioCurationDTO {
  /** Null when empty or not listenable; the hero then uses the newest
   *  release. */
  featured: StudioCuratedPickDTO | null;
  staffPicks: StudioCuratedPickDTO[];
  newThisWeek: StudioCuratedPickDTO[];
  /** Null when empty or not listenable. Optional: an older server omits it. */
  artistOfTheMonth?: StudioArtistOfTheMonthCardDTO | null;
  /** In the order staff set. Optional: an older server omits it. */
  newStars?: StudioSpotlightArtistCardDTO[];
}

/** One hand-picked artist on Studio home, with the staff note. */
export interface StudioSpotlightArtistCardDTO {
  artist: StudioArtistRefDTO;
  note: string | null;
}

/** The artist of the month plus the newest release this viewer can hear. */
export interface StudioArtistOfTheMonthCardDTO extends StudioSpotlightArtistCardDTO {
  latestRelease: StudioReleaseCardDTO;
}

export interface StudioSceneCardDTO {
  id: string;
  slug: string;
  name: string;
  city: string;
  coverUrl: string | null;
}

/** An upcoming event on a scene page. Field names follow EventSummary. */
export interface StudioSceneEventDTO {
  slug: string;
  title: string;
  startAt: string;
  endAt: string | null;
  timezone: string;
  venue: string | null;
  neighbourhood: string | null;
  isOnline: boolean;
  coverImageUrl: string | null;
}

export interface StudioSceneDTO extends StudioSceneCardDTO {
  blurb: string | null;
  /** Up to 24, newest release in the scene first. */
  artists: StudioArtistRefDTO[];
  /** Up to 6, soonest first. */
  upcomingEvents: StudioSceneEventDTO[];
}

/** Any persona kind; used by every credit shape. */
export interface StudioPersonaRefDTO {
  id: string;
  handle: string;
  name: string;
  /** Any subprofile kind value. */
  kind: string;
  avatarUrl: string | null;
  /** A musician or DJ persona that passes the listenable rule. */
  isListenable: boolean;
}

export interface StudioPersonaCreditPublicDTO {
  persona: StudioPersonaRefDTO;
  role: StudioCreditRole;
}

/** One row per persona, ordered by the first track that credits it. */
export interface StudioReleaseCreditSummaryDTO {
  persona: StudioPersonaRefDTO;
  /** Distinct, STUDIO_CREDIT_ROLES order. */
  roles: StudioCreditRole[];
}

/** The track editor's view of its own persona credits. */
export interface StudioPersonaCreditOwnerRowDTO {
  id: string;
  persona: StudioPersonaRefDTO;
  role: StudioCreditRole;
  status: StudioPersonaCreditStatus;
  /** False once the persona stops being public; the row stays removable. */
  isPersonaPublic: boolean;
  createdAt: string;
}

/** The preview card for an exact handle. */
export type StudioCreditCandidateDTO = StudioPersonaRefDTO;

export interface StudioCreditInboxRowDTO {
  id: string;
  role: StudioCreditRole;
  status: "pending" | "accepted";
  /** The release's persona. */
  requestingPersona: StudioPersonaRefDTO;
  /** The viewer's own persona. */
  creditedPersona: StudioPersonaRefDTO;
  track: { id: string; title: string };
  release: { id: string; title: string; coverUrl: string | null };
  createdAt: string;
  respondedAt: string | null;
}

export interface StudioCreditInboxDTO {
  /** Pending, newest first, at most 100. */
  requests: StudioCreditInboxRowDTO[];
  /** Accepted, newest responded_at first, at most 100. */
  accepted: StudioCreditInboxRowDTO[];
}

export interface StudioCreditPendingCountDTO {
  count: number;
}

export type StudioAppearsOnCardDTO = StudioReleaseCardDTO & {
  roles: StudioCreditRole[];
};

/** Everything the player needs for one queue item without a release read. */
export interface StudioRadioItemDTO {
  /** Studio safety: for the player gate on a radio extension. */
  contentWarnings?: StudioContentWarningId[];
  trackId: string;
  title: string;
  /** Always set: only tracks with confirmed audio are returned. */
  durationSeconds: number;
  isExplicit: boolean;
  releaseId: string;
  releaseTitle: string;
  coverUrl: string | null;
  artist: StudioArtistRefDTO;
}

/** Up to 300 items, in random server order. */
export interface StudioRadioDTO {
  items: StudioRadioItemDTO[];
}

export interface CreateStudioPersonaCreditBody {
  handle: string;
  role: StudioCreditRole;
}

/** Browser only: what a radio plays from. Exactly one filter, the way
 *  GET /studio/radio takes it. */
export type StudioRadioFilter =
  { kind: "genre"; value: StudioGenre } | { kind: "mood"; value: StudioMood };

// ── Studio v3: artist tools ───────────────────────────────────────────────

/** Same shape as the persona's SocialLinkDTO. */
export interface StudioSupportLinkDTO {
  platform: StudioSupportPlatform;
  urlOrHandle: string;
}

export interface StudioReleaseVersionDTO {
  version: number;
  note: string;
  createdAt: string;
}

export interface StudioUpcomingReleaseDTO extends StudioReleaseCardDTO {
  publishAt: string;
  isReminderSet: boolean;
}

export interface StudioOwnerReleaseDTO extends StudioReleaseCardDTO {
  status: StudioReleaseStatus;
  takedownReason: string | null;
  /** v3: set while scheduled. */
  publishAt?: string | null;
}

/** Draft or scheduled: the release (isPreview true). Published: the id of
 *  the normal release page. */
export type StudioPreviewResultDTO =
  | { release: StudioReleaseDTO; publishedReleaseId: null }
  | { release: null; publishedReleaseId: string };

export interface StudioPreviewLinkDTO {
  token: string;
  createdAt: string;
}

export interface StudioPressQuoteDTO {
  quote: string;
  source: string;
}

export interface StudioPressKitOwnerDTO {
  pitch: string | null;
  pressBio: string | null;
  /** Stored order, including ids no longer playable. */
  featuredTrackIds: string[];
  quotes: StudioPressQuoteDTO[];
  contact: string | null;
  /** Null when no press kit row exists yet. */
  updatedAt: string | null;
}

export interface StudioPressKitDTO {
  artist: StudioArtistRefDTO & { bio: string | null; city: string | null };
  /** For the QR code to /p/<handle>. */
  personaHandle: string;
  pitch: string | null;
  /** The press bio when set, else the persona bio. */
  bio: string | null;
  /** Chosen or fallback, playable only. */
  featuredTracks: StudioPlaylistTrackDTO[];
  isFeaturedFallback: boolean;
  /** The latest 6 published. */
  releases: StudioReleaseCardDTO[];
  quotes: StudioPressQuoteDTO[];
  contact: string | null;
  /** Every persona social link. */
  socialLinks: { platform: string; urlOrHandle: string }[];
  supportLinks: StudioSupportLinkDTO[];
  isOwner: boolean;
  owner: StudioPressKitOwnerDTO | null;
}

/** PUT /studio/artists/:id/press-kit: every key required, null or [] to
 *  clear. */
export interface UpdateStudioPressKitBody {
  pitch: string | null;
  pressBio: string | null;
  featuredTrackIds: string[];
  quotes: StudioPressQuoteDTO[];
  contact: string | null;
}

// ── Studio Listening (QUEERPULSE-STUDIO-LISTENING-CONTRACT-2026-10-13.md) ──

export const STUDIO_LISTENING_LIMITS = {
  waveformPeakCount: 200,
  waveformPeakMax: 255,
  loudnessLufsMin: -70,
  loudnessLufsMax: 0,
  peakDbMin: -60,
  peakDbMax: 3,
  syncedLyricsMax: 500,
  syncedLyricMsMax: 86_400_000,
  syncedLyricTextMax: 300,
  chaptersMax: 100,
  chapterTitleMax: 120,
  chapterArtistMax: 120,
} as const;

/** `ms`: integer from 0; an empty text is an instrumental gap. */
export interface StudioSyncedLyricLine {
  ms: number;
  text: string;
}

/** `startSeconds`: integer from 0; the first chapter starts at 0. */
export interface StudioChapter {
  startSeconds: number;
  title: string;
  artist: string | null;
}

/** A chapter as the PATCH body sends it: an empty or absent artist is
 *  stored as null. */
export interface StudioChapterInput {
  startSeconds: number;
  title: string;
  artist?: string | null;
}

/** The owner-only keys of a release's track rows. */
export type StudioOwnerTrackFields = Required<
  Pick<
    StudioTrackSummaryDTO,
    | "hasAnalysis"
    | "loudnessLufs"
    | "peakDb"
    | "syncedLyrics"
    | "chapters"
    | "artistContentWarnings"
    | "staffContentWarnings"
    | "isExplicitLocked"
  >
>;

// ── Studio artist kinds: podcasts, spoken word, performance audio ────────

/** One song an edit, lip-sync mix or mix uses. Free text, 1 to 120
 *  characters each. */
export interface StudioSource {
  title: string;
  artist: string;
}

/** GET /studio/releases/:id/track-sources: the sources of every track with
 *  audio, in track order (owner only). */
export interface StudioReleaseTrackSourcesDTO {
  tracks: { trackId: string; sources: StudioSource[] }[];
}

/** GET /studio/formats: formats with published content, in map order. */
export interface StudioFormatsDTO {
  formats: string[];
}

/** One row of GET /studio/episodes/latest. The track is the full track
 *  read, with lyrics, synced lyrics and persona credits left empty. */
export interface StudioLatestEpisodeDTO {
  track: StudioTrackDTO;
  release: StudioReleaseCardDTO;
}

export interface StudioLatestEpisodesPageDTO {
  items: StudioLatestEpisodeDTO[];
  nextCursor: string | null;
}

/** `GET` and `PUT /studio/me/profile-playlists`: whether the member's
 *  playlists show on their profile, the featured ids in display order, and
 *  every playlist they may put there (private ones included). */
export interface StudioProfilePlaylistsDTO {
  isShown: boolean;
  featuredIds: string[];
  items: StudioPlaylistCardDTO[];
}

export interface UpdateStudioProfilePlaylistsBody {
  isShown: boolean;
  featuredIds: string[];
}
