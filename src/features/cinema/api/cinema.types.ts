import type { Paginated } from "../../../shared/api/refs";
import type { SubprofileKind } from "../../subprofiles/api/subprofiles.api";

/**
 * The Cinema v1 wire contract, mirrored for the frontend
 * (QUEERPULSE-CINEMA-V1-CONTRACT-2026-11-29.md). Where this file and the
 * contract differ, the contract wins. Backend twin: `src/cinema/cinema.constants.ts`.
 */

export type { Paginated };

// ── Contract section 1: vocabularies (identical strings in both repos) ──────

export const CINEMA_TITLE_KINDS = ["film", "short"] as const;
export const CINEMA_TITLE_STATUSES = [
  "draft",
  "awaiting_upload",
  "processing",
  "ready",
  "failed",
] as const;
export const CINEMA_FORMATS = [
  "narrative",
  "documentary",
  "experimental",
  "animation",
  "essay",
  "hybrid",
] as const;
export const CINEMA_CREDIT_ROLES = [
  "director",
  "co_director",
  "writer",
  "producer",
  "cinematographer",
  "editor",
  "composer",
  "cast",
  "other",
] as const;
// Self-declared by a credited persona's owners; the slugs the submit form already stores.
export const CINEMA_IDENTITY_TAGS = [
  "lesbian",
  "gay",
  "bi",
  "trans-woman",
  "trans-man",
  "non-binary",
  "queer",
  "intersex",
  "asexual",
] as const;
// Browse "made by" grouping, one backend constant mirrored by the frontend.
export const CINEMA_MADE_BY_GROUPS = {
  trans: ["trans-woman", "trans-man"],
  lesbian: ["lesbian"],
  gay: ["gay"],
  bi: ["bi"],
  "non-binary": ["non-binary"],
  queer: ["queer"],
  intersex: ["intersex"],
  asexual: ["asexual"],
} as const;
// `members`: a credit linked to a listenable persona.
export const CINEMA_MADE_BY_VALUES = [
  ...(Object.keys(
    CINEMA_MADE_BY_GROUPS,
  ) as (keyof typeof CINEMA_MADE_BY_GROUPS)[]),
  "members",
] as const;
// cinemaBrowse.data.ts MOOD_OPTIONS, lowercased.
export const CINEMA_MOODS = [
  "slow",
  "tender",
  "political",
  "funny",
  "healing",
  "joyful",
] as const;
export const CINEMA_TAKEDOWN_REASONS = [
  "report_upheld",
  "rights_claim",
  "filmmaker_withdrawn",
  "staff_decision",
] as const;
export const CINEMA_SUBMISSION_STATUSES = [
  "received",
  "in_review",
  "accepted",
  "declined",
  "withdrawn",
] as const;
export const CINEMA_SUBMISSION_OPEN_STATUSES = [
  "received",
  "in_review",
] as const;
// Submit step 2, for staff.
export const CINEMA_CAPTION_AVAILABILITY = ["have", "help", "none"] as const;
export const CINEMA_OPEN_CALL_TYPES = [
  "commission",
  "residency",
  "mentorship",
  "programme",
] as const;
// Collections and open calls.
export const CINEMA_PUBLISH_STATUSES = ["draft", "published"] as const;
export const CINEMA_CURATOR_ROLES = ["lead", "co_curator"] as const;
export const CINEMA_CAPTION_TRACK_STATUSES = [
  "pending",
  "ready",
  "errored",
] as const;
export const CINEMA_BROWSE_SORTS = [
  "curated",
  "newest",
  "oldest",
  "az",
] as const;
export const CINEMA_ADMIN_TITLE_FILTERS = [
  "all",
  "draft",
  "processing",
  "ready",
  "failed",
  "published",
  "removed",
] as const;
export const CINEMA_TERMS_VERSION_CURRENT = "cinema-screening-2026-11";
export const CINEMA_FILMMAKER_PERSONA_KIND = "filmmaker";
export const CINEMA_CURATOR_PERSONA_KIND = "curator";
/** Persona kinds a member can credit on a film they submit: the people who
 *  make films and videos. Mirrors the backend's cinema.constants.ts. */
export const CINEMA_SUBMISSION_PERSONA_KINDS = [
  "filmmaker",
  "videomaker",
  "video_creator",
  "short_form_creator",
  "screenwriter",
  "animator",
] as const satisfies readonly SubprofileKind[];

const CINEMA_SUBMISSION_PERSONA_KIND_SET: ReadonlySet<string> = new Set(
  CINEMA_SUBMISSION_PERSONA_KINDS,
);

/** True when a film can credit a persona of this kind. */
export function isCinemaSubmissionPersonaKind(kind: string): boolean {
  return CINEMA_SUBMISSION_PERSONA_KIND_SET.has(kind);
}
export const CINEMA_HUB_TIMEZONE = "Europe/Lisbon";

// ── Follow-ups contract section 1: submission video vocabulary ─────────────

/** The state of a submission's uploaded film file. */
export const CINEMA_SUBMISSION_VIDEO_STATUSES = [
  "none",
  "awaiting_upload",
  "processing",
  "ready",
  "failed",
] as const;
export type CinemaSubmissionVideoStatus =
  (typeof CINEMA_SUBMISSION_VIDEO_STATUSES)[number];

/** How a submitter delivers the film: a file upload or a screener link. */
export const CINEMA_FILM_DELIVERIES = ["upload", "link"] as const;
export type CinemaFilmDelivery = (typeof CINEMA_FILM_DELIVERIES)[number];

/** Why an uploaded film file failed; each is also an error code. */
export const CINEMA_VIDEO_FAILURE_REASONS = [
  "cinema_video_too_long",
  // The file Mux processed has no video track, such as an audio-only file.
  "cinema_video_no_picture",
  "cinema_video_upload_expired",
  "cinema_video_upload_failed",
  "cinema_video_processing_failed",
] as const;
export type CinemaVideoFailureReason =
  (typeof CINEMA_VIDEO_FAILURE_REASONS)[number];

/** The join source recorded for a request that starts on the Cinema landing. */
export const CINEMA_LANDING_JOIN_SOURCE = "cinema_landing";

export type CinemaTitleKind = (typeof CINEMA_TITLE_KINDS)[number];
export type CinemaTitleStatus = (typeof CINEMA_TITLE_STATUSES)[number];
export type CinemaFormat = (typeof CINEMA_FORMATS)[number];
export type CinemaCreditRole = (typeof CINEMA_CREDIT_ROLES)[number];
export type CinemaIdentityTag = (typeof CINEMA_IDENTITY_TAGS)[number];
export type CinemaMadeByGroup = keyof typeof CINEMA_MADE_BY_GROUPS;
export type CinemaMadeBy = (typeof CINEMA_MADE_BY_VALUES)[number];
export type CinemaMood = (typeof CINEMA_MOODS)[number];
export type CinemaTakedownReason = (typeof CINEMA_TAKEDOWN_REASONS)[number];
export type CinemaSubmissionStatus =
  (typeof CINEMA_SUBMISSION_STATUSES)[number];
export type CinemaSubmissionOpenStatus =
  (typeof CINEMA_SUBMISSION_OPEN_STATUSES)[number];
export type CinemaCaptionAvailability =
  (typeof CINEMA_CAPTION_AVAILABILITY)[number];
export type CinemaOpenCallType = (typeof CINEMA_OPEN_CALL_TYPES)[number];
export type CinemaPublishStatus = (typeof CINEMA_PUBLISH_STATUSES)[number];
export type CinemaCuratorRole = (typeof CINEMA_CURATOR_ROLES)[number];
export type CinemaCaptionTrackStatus =
  (typeof CINEMA_CAPTION_TRACK_STATUSES)[number];
export type CinemaBrowseSort = (typeof CINEMA_BROWSE_SORTS)[number];
export type CinemaAdminTitleFilter =
  (typeof CINEMA_ADMIN_TITLE_FILTERS)[number];

/** Contract section 1, "Codes": the shapes country, language and slug values take. */
export const CINEMA_PATTERNS = {
  country: /^[A-Z]{2}$/,
  spokenLanguage: /^[a-z]{2}$/,
  captionLanguage: /^[a-z]{2}(-[A-Z]{2})?$/,
  slug: /^[a-z0-9]+(?:-[a-z0-9]+)*$/,
} as const;

// ── Contract sections 2 and 4.5: limits ─────────────────────────────────────

export const CINEMA_LIMITS = {
  titleMax: 200,
  descriptionMax: 5000,
  directorStatementMax: 5000,
  yearMin: 1888,
  yearMaxAheadOfCurrent: 1,
  countriesMax: 10,
  spokenLanguagesMax: 10,
  moodsMax: 3,
  creditsMax: 50,
  creditDisplayNameMax: 120,
  contentNotesMax: 20,
  contentNoteTopicMax: 80,
  contentNoteDetailMax: 500,
  captionTracksMax: 20,
  captionLabelMax: 60,
  collectionTitleMax: 120,
  collectionTaglineMax: 200,
  collectionEssayMax: 20000,
  collectionEntriesMax: 100,
  whyNoteMax: 1000,
  collectionCuratorsMax: 4,
  programmePicksMin: 1,
  programmePicksMax: 8,
  programmeNoteMax: 1000,
  openCallTitleMax: 120,
  openCallBriefMax: 10000,
  openCallDetailsMax: 20,
  openCallDetailLabelMax: 60,
  openCallDetailValueMax: 500,
  submissionTitleMax: 200,
  submissionOriginalTitleMax: 200,
  submissionDirectorNameMax: 120,
  submissionRuntimeMin: 1,
  submissionRuntimeMax: 600,
  submissionSynopsisMax: 2000,
  submissionStatementMax: 5000,
  submissionNotesMax: 2000,
  submissionScreenerUrlMax: 2000,
  submissionContentNotesMax: 20,
  submissionCaptionLanguagesMax: 10,
  openSubmissionsPerMember: 5,
  decisionNoteMax: 2000,
  takedownNoteMax: 500,
  searchQueryMax: 80,
  slugMax: 80,
  browsePageSizeDefault: 24,
  browsePageSizeMax: 48,
  adminTitlesPageSize: 24,
  adminSubmissionsPageSize: 20,
  waitingPageSize: 30,
  progressPositionMax: 1000000,
  posterMaxBytes: 10485760,
  captionsMaxBytes: 2097152,
  personaSearchMax: 20,
  // Follow-ups contract section 1 limits (the two BE-only keys stay out).
  submissionVideoMaxBytes: 21474836480,
  submissionVideoMaxDurationSeconds: 14400,
  submissionVideoUploadTimeoutSeconds: 86400,
  feedNewFilmsMax: 6,
  personaFilmsMax: 200,
} as const;

// ── Contract section 3: wire shapes ─────────────────────────────────────────
// `MemberRef` and `StaffRef` are exported with a Cinema prefix so they never
// collide with `MemberRefDTO` in `shared/api/refs.ts`.

export interface CinemaMemberRef {
  id: string;
  slug: string;
  displayName: string;
  avatarUrl: string | null;
}
export interface CinemaStaffRef {
  id: string;
  displayName: string;
}

// 3.1 Access

export interface CinemaMe {
  hasAccess: boolean;
  /** False whenever hasAccess (a grant deletes the request). */
  hasPendingRequest: boolean;
  /** Moderator, Admin or `editorial`: may open /admin/cinema. */
  canManage: boolean;
}
export interface CinemaAccessRequestState {
  hasPendingRequest: true;
  requestedAt: string;
}
export interface CinemaAccessGrant {
  userId: string;
  grantedAt: string;
  grantedBy: CinemaStaffRef | null;
}
export interface AdminCinemaAccessRequest {
  id: string;
  member: CinemaMemberRef;
  requestedAt: string;
  /** Follow-ups contract section 3: the request came from an invite. */
  isFromInvite: boolean;
}
export interface AdminCinemaAccessRequestPage {
  /** Oldest first (created_at asc, id asc). */
  items: AdminCinemaAccessRequest[];
  /** Opaque keyset cursor, max 200 chars. */
  nextCursor: string | null;
  totalCount: number;
}

// 3.2 Member reads

export interface CinemaPersonaRef {
  id: string;
  handle: string;
  name: string;
  kind: string;
  avatarUrl: string | null;
}
export interface CinemaPersonaProfile extends CinemaPersonaRef {
  bio: string | null;
  /** Always null in v1; no surface renders a city. */
  city: string | null;
  coverUrl: string | null;
}
export interface CinemaMyProgress {
  positionSeconds: number;
  /** The final 3% of the title. */
  finished: boolean;
}

export interface CinemaDirectorRef {
  name: string;
  persona: CinemaPersonaRef | null;
}

export interface CinemaTitleCard {
  id: string;
  slug: string;
  kind: CinemaTitleKind;
  title: string;
  /** Null only on rows made before v1. */
  format: CinemaFormat | null;
  year: number | null;
  countries: string[];
  durationSeconds: number | null;
  coverImageUrl: string | null;
  /** director and co_director credits, by position. */
  directors: CinemaDirectorRef[];
  /** Distinct base languages of ready tracks. */
  captionLanguages: string[];
  moods: CinemaMood[];
  publishedAt: string;
  myProgress: CinemaMyProgress | null;
}

export interface CinemaCredit {
  id: string;
  role: CinemaCreditRole;
  displayName: string;
  /** Null when unlinked or the persona fails the listenable rule. */
  persona: CinemaPersonaRef | null;
  /** 0-based, contiguous. */
  position: number;
  /** The caller owns or co-owns the linked persona. */
  isMine: boolean;
  /** The stored tags when isMine, else null. */
  myIdentityTags: CinemaIdentityTag[] | null;
}
export interface CinemaContentNote {
  id: string;
  topic: string;
  detail: string | null;
  startSeconds: number | null;
  endSeconds: number | null;
  position: number;
}
export interface CinemaCaptionTrackRef {
  id: string;
  language: string;
  label: string;
  isClosedCaptions: boolean;
}

export interface CinemaTitleDetail extends CinemaTitleCard {
  description: string | null;
  directorStatement: string | null;
  spokenLanguages: string[];
  /** Ready tracks only. */
  captionTracks: CinemaCaptionTrackRef[];
  hasPhotosensitivityWarning: boolean;
  credits: CinemaCredit[];
  contentNotes: CinemaContentNote[];
  /** Published collections holding it. */
  collections: CinemaCollectionCard[];
  /** Up to 8 visible titles sharing format or a mood. */
  related: CinemaTitleCard[];
}

export interface CinemaFacet<V> {
  value: V;
  count: number;
}
export interface CinemaBrowseFacets {
  formats: CinemaFacet<CinemaFormat>[];
  madeBy: CinemaFacet<CinemaMadeBy>[];
  countries: CinemaFacet<string>[];
  captionLanguages: CinemaFacet<string>[];
  moods: CinemaFacet<CinemaMood>[];
}

export interface CinemaCuratorRef {
  persona: CinemaPersonaRef;
  role: CinemaCuratorRole;
}
export interface CinemaCollectionCard {
  id: string;
  slug: string;
  title: string;
  tagline: string | null;
  coverImageUrl: string | null;
  isShortsShelf: boolean;
  /** Visible titles only. */
  titleCount: number;
  curators: CinemaCuratorRef[];
  publishedAt: string;
}
export interface CinemaCollectionEntry {
  title: CinemaTitleCard;
  position: number;
  whyNote: string | null;
  whyCurator: CinemaPersonaRef | null;
}
export interface CinemaCollection extends CinemaCollectionCard {
  essay: string | null;
  entries: CinemaCollectionEntry[];
}

/** Position 0 is the cover. */
export interface CinemaPick {
  title: CinemaTitleCard;
  position: number;
  note: string | null;
  curator: CinemaPersonaRef | null;
}
export interface CinemaOpenCallDetail {
  label: string;
  value: string;
}
export interface CinemaOpenCall {
  id: string;
  slug: string;
  title: string;
  callType: CinemaOpenCallType;
  brief: string;
  details: CinemaOpenCallDetail[];
  deadlineAt: string;
  /** deadlineAt is in the future. */
  isOpen: boolean;
  publishedAt: string;
}
export interface CinemaContinueItem {
  title: CinemaTitleCard;
  positionSeconds: number;
  updatedAt: string;
}

export interface CinemaHome {
  /** The week containing today, else the latest past week, else null. */
  week: { startsOn: string } | null;
  /** Position 0. */
  cover: CinemaPick | null;
  /** Positions 1..n. */
  picks: CinemaPick[];
  /** 12, published_at desc. */
  newArrivals: CinemaTitleCard[];
  /** 12, by position, shorts shelves left out. */
  collections: CinemaCollectionCard[];
  /** 12 of kind short, published_at desc. */
  shorts: CinemaTitleCard[];
  /** Open only, deadline asc, max 6. */
  openCalls: CinemaOpenCall[];
  /** Max 12 unfinished, updated desc. */
  continueWatching: CinemaContinueItem[];
}
export interface CinemaMadeHereShelf {
  collection: CinemaCollectionCard;
  titles: CinemaTitleCard[];
}
export interface CinemaMadeHere {
  /** Shorts shelves by position, 12 each; the page features shelves[0]. */
  shelves: CinemaMadeHereShelf[];
  /** Up to 12 linked personas credited on visible shorts. */
  makers: CinemaPersonaRef[];
  /** Shorts only, max 12. */
  continueWatching: CinemaContinueItem[];
}
export interface CinemaFilmographyEntry {
  title: CinemaTitleCard;
  roles: CinemaCreditRole[];
}
/** Year desc, then published_at desc. */
export interface CinemaFilmmaker {
  persona: CinemaPersonaProfile;
  filmography: CinemaFilmographyEntry[];
}
export type CinemaCuratorPick = CinemaPick & { weekStartsOn: string };
export interface CinemaCurator {
  persona: CinemaPersonaProfile;
  collections: CinemaCollectionCard[];
  /** Latest 20 current or past. */
  picks: CinemaCuratorPick[];
}

// 3.3 Playback (fetched by a mutation, never cached)

export interface CinemaPlaybackSession {
  hlsUrl: string;
  posterUrl: string;
  storyboardUrl: string;
  expiresAt: string;
  /** 0 for preview. */
  resumePositionSeconds: number;
  durationSeconds: number | null;
  /** Ready tracks; the player matches HLS text tracks by language and label. */
  captionTracks: CinemaCaptionTrackRef[];
  isPreview: boolean;
}
export interface CinemaProgressResult {
  positionSeconds: number;
  viewCounted: boolean;
}
export interface CinemaProgressBody {
  positionSeconds: number;
}

// 3.4 Submissions and credits

export interface CinemaSubmissionContentNote {
  topic: string;
  detail: string | null;
  startSeconds: number | null;
  endSeconds: number | null;
}

export interface CreateCinemaSubmissionBody {
  /** A persona the caller owns or co-owns. */
  personaId?: string | null;
  /** A published call whose deadline is in the future. */
  openCallId?: string | null;
  title: string;
  originalTitle?: string | null;
  directorName: string;
  year?: number | null;
  runtimeMinutes: number;
  /** Alpha-2; the form's "other" sends null and explains in notes. */
  country?: string | null;
  /** 639-1; "other" sends null. */
  language?: string | null;
  format: CinemaFormat;
  synopsis: string;
  statement?: string | null;
  contentNotes?: CinemaSubmissionContentNote[];
  captionAvailability: CinemaCaptionAvailability;
  captionLanguages?: string[];
  /** A `cinema-poster` key the caller uploaded. */
  posterKey?: string | null;
  /** Follow-ups contract section 3: how the film arrives; the link needs `screenerUrl`. */
  filmDelivery?: CinemaFilmDelivery;
  screenerUrl?: string | null;
  notes?: string | null;
  rightsConfirmed: true;
  /** Must equal CINEMA_TERMS_VERSION_CURRENT. */
  termsVersion: string;
}
export interface CinemaOpenCallRef {
  id: string;
  slug: string;
  title: string;
}
export interface CinemaCreatedTitleRef {
  id: string;
  slug: string;
  title: string;
}
/** Follow-ups contract section 3: the uploaded film file of a submission. */
export interface CinemaSubmissionVideo {
  status: CinemaSubmissionVideoStatus;
  failureReason: CinemaVideoFailureReason | null;
  durationSeconds: number | null;
  hasMovedToFilm: boolean;
}
/** A submission with no film file; fixtures spread it. */
export const NO_CINEMA_SUBMISSION_VIDEO: CinemaSubmissionVideo = {
  status: "none",
  failureReason: null,
  durationSeconds: null,
  hasMovedToFilm: false,
};
/** Body of POST /cinema/submissions/:id/video-upload. */
export interface CinemaSubmissionVideoUploadBody {
  byteSize: number;
  contentType: string;
}
/** Body of PATCH /cinema/submissions/:id/screener. */
export interface UpdateCinemaSubmissionScreenerBody {
  screenerUrl: string;
}
/** Follow-ups contract section 4: a persona's films, with its filmmaker page. */
export interface CinemaPersonaFilms {
  films: CinemaFilmographyEntry[];
  filmmakerPagePath: string | null;
}
export interface CinemaSubmissionMine {
  id: string;
  status: CinemaSubmissionStatus;
  title: string;
  format: CinemaFormat;
  posterUrl: string | null;
  openCall: CinemaOpenCallRef | null;
  persona: CinemaPersonaRef | null;
  createdAt: string;
  decidedAt: string | null;
  /** The submitter reads it here. */
  decisionNote: string | null;
  video: CinemaSubmissionVideo;
  hasScreenerLink: boolean;
}
/** The en text is the record. */
export interface CinemaTerms {
  version: string;
  text: string;
  effectiveFrom: string;
}

export interface CinemaMyCredit {
  id: string;
  role: CinemaCreditRole;
  displayName: string;
  persona: CinemaPersonaRef;
  identityTags: CinemaIdentityTag[];
  title: { id: string; slug: string; title: string; isVisible: boolean };
}
/** Unique; [] clears. */
export interface SetCinemaIdentityTagsBody {
  identityTags: CinemaIdentityTag[];
}

// 3.5 Admin

export interface AdminCinemaTitleRow {
  id: string;
  slug: string;
  kind: CinemaTitleKind;
  title: string;
  format: CinemaFormat | null;
  status: CinemaTitleStatus;
  coverImageUrl: string | null;
  durationSeconds: number | null;
  publishedAt: string | null;
  removedAt: string | null;
  viewCount: number;
  updatedAt: string;
}
export interface AdminCinemaCredit {
  id: string;
  role: CinemaCreditRole;
  displayName: string;
  persona: CinemaPersonaRef | null;
  /** The linked persona passes the listenable rule today. */
  isPersonaLinkable: boolean;
  position: number;
  /** Read-only, film editor only. */
  identityTags: CinemaIdentityTag[];
}
export interface AdminCinemaCaptionTrack extends CinemaCaptionTrackRef {
  status: CinemaCaptionTrackStatus;
  errorMessage: string | null;
  updatedAt: string;
}
export interface AdminCinemaTitle extends AdminCinemaTitleRow {
  description: string | null;
  directorStatement: string | null;
  year: number | null;
  countries: string[];
  spokenLanguages: string[];
  moods: CinemaMood[];
  hasPhotosensitivityWarning: boolean;
  /** Ingest failure. */
  errorMessage: string | null;
  hasPendingReplacement: boolean;
  removedReasonCode: CinemaTakedownReason | null;
  removedNote: string | null;
  removedBy: CinemaStaffRef | null;
  credits: AdminCinemaCredit[];
  contentNotes: CinemaContentNote[];
  captionTracks: AdminCinemaCaptionTrack[];
  sourceSubmissionId: string | null;
  createdAt: string;
}

export interface CreateCinemaTitleBody {
  kind: CinemaTitleKind;
  title: string;
  slug?: string;
  format?: CinemaFormat | null;
  description?: string | null;
  /** A `cinema-poster` key. */
  coverImageUrl?: string | null;
}
/** Every field optional; null clears a nullable field. `published` is gone. */
export interface UpdateCinemaTitleBody {
  kind?: CinemaTitleKind;
  title?: string;
  slug?: string;
  format?: CinemaFormat | null;
  year?: number | null;
  countries?: string[];
  spokenLanguages?: string[];
  description?: string | null;
  directorStatement?: string | null;
  moods?: CinemaMood[];
  hasPhotosensitivityWarning?: boolean;
  coverImageUrl?: string | null;
}
export interface CinemaCreditBody {
  role: CinemaCreditRole;
  displayName: string;
  personaId?: string | null;
}
/** Array order is position. */
export interface ReplaceCinemaContentNotesBody {
  notes: CinemaSubmissionContentNote[];
}
export interface CreateCinemaCaptionTrackBody {
  language: string;
  label: string;
  isClosedCaptions: boolean;
  vttKey: string;
}
export interface UpdateCinemaCaptionTrackBody {
  label?: string;
  isClosedCaptions?: boolean;
}
export interface ReplaceCinemaCaptionFileBody {
  vttKey: string;
}
export interface CinemaTakedownBody {
  reasonCode: CinemaTakedownReason;
  note?: string | null;
  /**
   * The upheld report this takedown closes (a uuid). With it, `reasonCode`
   * must be `report_upheld` (cross-plan handoff; errors
   * `cinema_takedown_report_mismatch` and `cinema_takedown_report_not_open`).
   */
  reportId?: string;
}
export interface CinemaMuxUpload {
  uploadId: string;
  uploadUrl: string;
}

export interface AdminCinemaCollectionEntry {
  title: AdminCinemaTitleRow;
  position: number;
  whyNote: string | null;
  whyCurator: CinemaPersonaRef | null;
}
export interface AdminCinemaCollection {
  id: string;
  slug: string;
  title: string;
  tagline: string | null;
  essay: string | null;
  coverImageUrl: string | null;
  status: CinemaPublishStatus;
  isShortsShelf: boolean;
  position: number;
  publishedAt: string | null;
  curators: CinemaCuratorRef[];
  entries: AdminCinemaCollectionEntry[];
  updatedAt: string;
}
/** Create needs `title`; update takes any subset. */
export interface CinemaCollectionBody {
  title?: string;
  slug?: string;
  tagline?: string | null;
  essay?: string | null;
  coverImageUrl?: string | null;
  isShortsShelf?: boolean;
}
/** Order is position. */
export interface ReplaceCinemaCollectionTitlesBody {
  entries: {
    titleId: string;
    whyNote?: string | null;
    whyCuratorPersonaId?: string | null;
  }[];
}
/** Order is position. */
export interface ReplaceCinemaCollectionCuratorsBody {
  curators: { personaId: string; role: CinemaCuratorRole }[];
}

export interface AdminCinemaProgrammePick {
  title: AdminCinemaTitleRow;
  position: number;
  note: string | null;
  curator: CinemaPersonaRef | null;
}
export interface AdminCinemaProgrammeWeek {
  weekStartsOn: string;
  picks: AdminCinemaProgrammePick[];
  /** The week the hub shows today. */
  isCurrent: boolean;
}
/** Index 0 is the cover. */
export interface SaveCinemaProgrammeWeekBody {
  picks: {
    titleId: string;
    note?: string | null;
    curatorPersonaId?: string | null;
  }[];
}

export interface AdminCinemaOpenCall {
  id: string;
  slug: string;
  title: string;
  callType: CinemaOpenCallType;
  brief: string;
  details: CinemaOpenCallDetail[];
  deadlineAt: string;
  status: CinemaPublishStatus;
  isOpen: boolean;
  publishedAt: string | null;
  submissionCount: number;
  updatedAt: string;
}
/** Create needs title, callType, brief, deadlineAt; update takes any subset. */
export interface CinemaOpenCallBody {
  title?: string;
  slug?: string;
  callType?: CinemaOpenCallType;
  brief?: string;
  details?: CinemaOpenCallDetail[];
  deadlineAt?: string;
}

export interface AdminCinemaSubmissionRow {
  id: string;
  status: CinemaSubmissionStatus;
  title: string;
  directorName: string;
  format: CinemaFormat;
  submitter: CinemaMemberRef;
  openCall: CinemaOpenCallRef | null;
  createdAt: string;
  decidedAt: string | null;
  video: CinemaSubmissionVideo;
  hasScreenerLink: boolean;
}
export interface AdminCinemaSubmission extends AdminCinemaSubmissionRow {
  persona: CinemaPersonaRef | null;
  originalTitle: string | null;
  year: number | null;
  runtimeMinutes: number;
  country: string | null;
  language: string | null;
  synopsis: string;
  statement: string | null;
  contentNotes: CinemaSubmissionContentNote[];
  captionAvailability: CinemaCaptionAvailability;
  captionLanguages: string[];
  posterUrl: string | null;
  screenerUrl: string | null;
  notes: string | null;
  rightsConfirmedAt: string;
  termsVersion: string;
  decidedBy: CinemaStaffRef | null;
  decisionNote: string | null;
  createdTitle: CinemaCreatedTitleRef | null;
}
export interface SetCinemaSubmissionStatusBody {
  status: "received" | "in_review";
}
/** `kind` is required when createDraftTitle. */
export interface AcceptCinemaSubmissionBody {
  decisionNote?: string | null;
  createDraftTitle: boolean;
  kind?: CinemaTitleKind;
}
export interface DeclineCinemaSubmissionBody {
  decisionNote: string;
}
/** `accessRequests` is 0 for an editorial-only caller. */
export interface AdminCinemaCounts {
  submissionsReceived: number;
  accessRequests: number;
}

// Request shapes the endpoint tables (section 4) leave unnamed

export interface ReorderCinemaCreditsBody {
  creditIds: string[];
}
export interface ReorderCinemaCollectionsBody {
  collectionIds: string[];
}
export interface CinemaTitlesQuery {
  kind?: CinemaTitleKind;
  format?: CinemaFormat[];
  madeBy?: CinemaMadeBy[];
  country?: string[];
  captions?: string[];
  mood?: CinemaMood[];
  q?: string;
  sort?: CinemaBrowseSort;
  page?: number;
  pageSize?: number;
}
export interface AdminCinemaTitlesQuery {
  filter: CinemaAdminTitleFilter;
  q: string;
  page: number;
}
export interface AdminCinemaSubmissionsQuery {
  status: CinemaSubmissionStatus | null;
  page: number;
}

// ── Contract section 5: error codes (table order) ───────────────────────────

export const CINEMA_ERROR_CODES = [
  "cinema_access_required",
  "cinema_access_request_exists",
  "cinema_access_already_granted",
  "cinema_access_request_not_found",
  "cinema_member_not_found",
  "cinema_title_not_found",
  "cinema_title_no_playable_asset",
  "cinema_progress_beyond_duration",
  "cinema_mux_unavailable",
  "cinema_upload_already_processing",
  "cinema_publish_not_ready",
  "cinema_publish_missing_format",
  "cinema_title_removed",
  "cinema_title_already_removed",
  "cinema_title_not_removed",
  "cinema_restore_filmmaker_withdrawn",
  "cinema_slug_taken",
  "cinema_credit_not_found",
  "cinema_not_credit_owner",
  "cinema_credit_limit",
  "cinema_credit_order_mismatch",
  "cinema_persona_not_linkable",
  "cinema_curator_persona_kind",
  "cinema_why_curator_not_curating",
  "cinema_content_note_limit",
  "cinema_caption_track_not_found",
  "cinema_caption_track_exists",
  "cinema_caption_track_limit",
  "cinema_captions_not_webvtt",
  "cinema_captions_upload_not_maintainer",
  "cinema_upload_wrong_kind",
  "cinema_collection_not_found",
  "cinema_collection_publish_empty",
  "cinema_collection_not_draft",
  "cinema_collection_order_mismatch",
  "cinema_programme_week_not_found",
  "cinema_programme_week_not_monday",
  "cinema_programme_title_not_visible",
  "cinema_filmmaker_not_found",
  "cinema_curator_not_found",
  "cinema_open_call_not_found",
  "cinema_open_call_closed",
  "cinema_open_call_deadline_past",
  "cinema_open_call_not_draft",
  "cinema_submission_not_found",
  "cinema_submission_limit",
  "cinema_terms_version_outdated",
  "cinema_rights_not_confirmed",
  "cinema_not_persona_owner",
  "cinema_submission_persona_kind",
  // A submission sent with no film or video persona to credit (HTTP 422).
  "cinema_submission_persona_required",
  "cinema_submission_not_open",
  "cinema_submission_not_withdrawable",
  // Cross-plan handoff (backend plan 1): a takedown that names a report.
  "cinema_takedown_report_mismatch",
  "cinema_takedown_report_not_open",
  // Cross-plan handoff (backend plan 1): a caption row whose VTT object is gone.
  "cinema_captions_file_missing",
  // Backend handoff: the file storage did not answer while checking a file.
  "cinema_storage_unavailable",
  // Follow-ups contract section 5, in table order.
  "cinema_screener_url_required",
  "cinema_video_wrong_type",
  // Device only: the file's leading bytes are no known video container. The
  // server never sends it; it shares this union so its copy stays exhaustive.
  "cinema_video_not_a_video",
  "cinema_video_too_large",
  "cinema_video_too_long",
  "cinema_video_no_picture",
  "cinema_video_upload_expired",
  "cinema_video_upload_failed",
  "cinema_video_processing_failed",
  "cinema_submission_video_locked",
  "cinema_submission_video_processing",
  "cinema_submission_file_needs_draft",
  "cinema_submission_no_film",
  "cinema_submission_video_not_ready",
  // SEC-145: staff cannot accept or decline a film they sent themselves.
  "cinema_submission_self_review",
] as const;
export type CinemaErrorCode = (typeof CINEMA_ERROR_CODES)[number];

// ── Contract section 4.5: upload kinds ──────────────────────────────────────

export const CINEMA_UPLOAD_KIND = {
  poster: "cinema-poster",
  captions: "cinema-captions",
} as const;

// ── Contract section 6: notifications ───────────────────────────────────────

export const CINEMA_NOTIFICATION_TYPES = [
  "cinema_access_granted",
  "cinema_submission_decided",
  "cinema_credited",
] as const;
export interface CinemaSubmissionDecidedPayload {
  submissionId: string;
  filmTitle: string;
  decision: "accepted" | "declined";
}
export interface CinemaCreditedPayload {
  creditId: string;
  titleSlug: string;
  filmTitle: string;
  role: CinemaCreditRole;
  subprofileId: string;
  personaName: string;
}

// ── Contract section 4.10: reports ──────────────────────────────────────────

export const CINEMA_REPORT_SUBJECT_TYPE = "cinema_title" as const;
export const CINEMA_REPORT_REASONS = [
  "outing",
  "doxxing",
  "harassment",
  "hate_speech",
  "impersonation",
  "copyright",
  "discrimination",
  "untagged_explicit",
  "spam",
  "other",
] as const;

// ── Contract section 7: audit actions ───────────────────────────────────────

export const CINEMA_AUDIT_ACTIONS = [
  "cinema_access_granted",
  "cinema_access_revoked",
  "cinema_access_request_dismissed",
  "cinema_title_created",
  "cinema_title_updated",
  "cinema_title_upload_requested",
  "cinema_title_published",
  "cinema_title_unpublished",
  "cinema_title_taken_down",
  "cinema_title_restored",
  "cinema_title_deleted",
  "cinema_credit_added",
  "cinema_credit_updated",
  "cinema_credit_removed",
  "cinema_credit_removed_by_owner",
  "cinema_credits_reordered",
  "cinema_content_notes_replaced",
  "cinema_caption_track_added",
  "cinema_caption_track_updated",
  "cinema_caption_track_replaced",
  "cinema_caption_track_removed",
  "cinema_collection_created",
  "cinema_collection_updated",
  "cinema_collection_titles_replaced",
  "cinema_collection_curators_replaced",
  "cinema_collections_reordered",
  "cinema_collection_published",
  "cinema_collection_unpublished",
  "cinema_collection_deleted",
  "cinema_programme_week_saved",
  "cinema_programme_week_deleted",
  "cinema_open_call_created",
  "cinema_open_call_updated",
  "cinema_open_call_published",
  "cinema_open_call_unpublished",
  "cinema_open_call_deleted",
  "cinema_submission_status_changed",
  "cinema_submission_accepted",
  "cinema_submission_declined",
] as const;
export type CinemaAuditAction = (typeof CINEMA_AUDIT_ACTIONS)[number];
