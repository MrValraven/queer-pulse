import { ApiError } from "../../../shared/api/client";
import {
  apiErrorCode,
  causeErrorKeyForStatus,
  type CauseErrorCopy,
} from "../../../shared/api/causeErrorKey";
import { foldForSearch } from "../../../shared/lib/foldForSearch";
import { isUploadTransferTimedOut } from "../../../shared/upload/uploadTransfer";
import type { useTranslation } from "../../../shared/i18n/useTranslation";
import {
  CINEMA_HUB_TIMEZONE,
  CINEMA_LIMITS,
  type AdminCinemaTitle,
  type AdminCinemaTitleRow,
  type CinemaAdminTitleFilter,
  type CinemaCaptionAvailability,
  type CinemaCaptionTrackStatus,
  type CinemaCreditRole,
  type CinemaCuratorRole,
  type CinemaErrorCode,
  type CinemaFormat,
  type CinemaMood,
  type CinemaOpenCallType,
  type CinemaSubmissionStatus,
  type CinemaSubmissionVideo,
  type CinemaTakedownReason,
  type CinemaTitleKind,
} from "../../cinema/api/cinema.types";
import { cinemaErrorMessageKeyOf } from "../../cinema/cinemaErrors.data";
import type { CinemaCaptionFileProblem } from "../api/cinemaCaptionUpload";
import type { AdminTone } from "../ui";

// Labels and pure rules the Cinema staff console shares. No demo data lives
// here, so the console's live chunk carries none.

// Tabs

export const CINEMA_ADMIN_TABS = [
  "films",
  "collections",
  "programme",
  "openCalls",
  "submissions",
  "waiting",
] as const;

export type CinemaAdminTabId = (typeof CINEMA_ADMIN_TABS)[number];

export const CINEMA_ADMIN_TAB_LABEL_KEY: Record<CinemaAdminTabId, string> = {
  films: "admin:cinema.tabs.films",
  collections: "admin:cinema.tabs.collections",
  programme: "admin:cinema.tabs.programme",
  openCalls: "admin:cinema.tabs.openCalls",
  submissions: "admin:cinema.tabs.submissions",
  waiting: "admin:cinema.tabs.waiting",
};

/** Moderator and Admin see all six tabs; an editorial-only holder sees the
 *  five without Waiting. */
export function cinemaAdminTabsFor(
  isModeratorTier: boolean,
): readonly CinemaAdminTabId[] {
  return isModeratorTier
    ? CINEMA_ADMIN_TABS
    : CINEMA_ADMIN_TABS.filter((tabId) => tabId !== "waiting");
}

export function isCinemaAdminTab(value: string): value is CinemaAdminTabId {
  return (CINEMA_ADMIN_TABS as readonly string[]).includes(value);
}

// Film state

export type CinemaAdminTitleState =
  | "draft"
  | "awaiting_upload"
  | "processing"
  | "ready"
  | "failed"
  | "published"
  | "removed";

/** The one state a film row shows: removed wins, then published (a ready film
 *  with a publish date), else the ingest status. */
export function cinemaAdminTitleStateOf(
  row: Pick<AdminCinemaTitleRow, "status" | "publishedAt" | "removedAt">,
): CinemaAdminTitleState {
  if (row.removedAt !== null) return "removed";
  if (row.status === "ready" && row.publishedAt !== null) return "published";
  return row.status;
}

export const CINEMA_ADMIN_TITLE_STATE_LABEL_KEY: Record<
  CinemaAdminTitleState,
  string
> = {
  draft: "admin:cinema.titleState.draft",
  awaiting_upload: "admin:cinema.titleState.awaitingUpload",
  processing: "admin:cinema.titleState.processing",
  ready: "admin:cinema.titleState.ready",
  failed: "admin:cinema.titleState.failed",
  published: "admin:cinema.titleState.published",
  removed: "admin:cinema.titleState.removed",
};

export const CINEMA_ADMIN_TITLE_STATE_TONE: Record<
  CinemaAdminTitleState,
  "on" | "off" | "warn"
> = {
  draft: "off",
  awaiting_upload: "off",
  processing: "warn",
  ready: "off",
  failed: "warn",
  published: "on",
  removed: "off",
};

// Vocabulary labels (admin:cinema.vocab.<map>.<value in lowerCamelCase>)

export const CINEMA_TITLE_KIND_LABEL_KEY: Record<CinemaTitleKind, string> = {
  film: "admin:cinema.vocab.kind.film",
  short: "admin:cinema.vocab.kind.short",
};

export const CINEMA_FORMAT_LABEL_KEY: Record<CinemaFormat, string> = {
  narrative: "admin:cinema.vocab.format.narrative",
  documentary: "admin:cinema.vocab.format.documentary",
  experimental: "admin:cinema.vocab.format.experimental",
  animation: "admin:cinema.vocab.format.animation",
  essay: "admin:cinema.vocab.format.essay",
  hybrid: "admin:cinema.vocab.format.hybrid",
};

export const CINEMA_CREDIT_ROLE_LABEL_KEY: Record<CinemaCreditRole, string> = {
  director: "admin:cinema.vocab.creditRole.director",
  co_director: "admin:cinema.vocab.creditRole.coDirector",
  writer: "admin:cinema.vocab.creditRole.writer",
  producer: "admin:cinema.vocab.creditRole.producer",
  cinematographer: "admin:cinema.vocab.creditRole.cinematographer",
  editor: "admin:cinema.vocab.creditRole.editor",
  composer: "admin:cinema.vocab.creditRole.composer",
  cast: "admin:cinema.vocab.creditRole.cast",
  other: "admin:cinema.vocab.creditRole.other",
};

export const CINEMA_MOOD_LABEL_KEY: Record<CinemaMood, string> = {
  slow: "admin:cinema.vocab.mood.slow",
  tender: "admin:cinema.vocab.mood.tender",
  political: "admin:cinema.vocab.mood.political",
  funny: "admin:cinema.vocab.mood.funny",
  healing: "admin:cinema.vocab.mood.healing",
  joyful: "admin:cinema.vocab.mood.joyful",
};

export const CINEMA_TAKEDOWN_REASON_LABEL_KEY: Record<
  CinemaTakedownReason,
  string
> = {
  report_upheld: "admin:cinema.vocab.takedownReason.reportUpheld",
  rights_claim: "admin:cinema.vocab.takedownReason.rightsClaim",
  filmmaker_withdrawn: "admin:cinema.vocab.takedownReason.filmmakerWithdrawn",
  staff_decision: "admin:cinema.vocab.takedownReason.staffDecision",
};

export const CINEMA_SUBMISSION_STATUS_LABEL_KEY: Record<
  CinemaSubmissionStatus,
  string
> = {
  received: "admin:cinema.vocab.submissionStatus.received",
  in_review: "admin:cinema.vocab.submissionStatus.inReview",
  accepted: "admin:cinema.vocab.submissionStatus.accepted",
  declined: "admin:cinema.vocab.submissionStatus.declined",
  withdrawn: "admin:cinema.vocab.submissionStatus.withdrawn",
};

// Submission film file

/** The state a submission's uploaded film file shows as one chip. */
export type CinemaAdminSubmissionFilmState =
  | "fileAwaiting"
  | "fileProcessing"
  | "fileReady"
  | "fileMoved"
  | "fileFailed"
  | null;

/** `null` when the submission has no uploaded file (a screener link or
 *  nothing). A ready file that already moved to a film reads as moved. */
export function adminSubmissionFilmState(
  video: CinemaSubmissionVideo,
): CinemaAdminSubmissionFilmState {
  switch (video.status) {
    case "none":
      return null;
    case "awaiting_upload":
      return "fileAwaiting";
    case "processing":
      return "fileProcessing";
    case "ready":
      return video.hasMovedToFilm ? "fileMoved" : "fileReady";
    case "failed":
      return "fileFailed";
  }
}

export const CINEMA_ADMIN_FILM_STATE_LABEL_KEY: Record<
  Exclude<CinemaAdminSubmissionFilmState, null>,
  string
> = {
  fileAwaiting: "admin:cinema.submissions.film.fileAwaiting",
  fileProcessing: "admin:cinema.submissions.film.fileProcessing",
  fileReady: "admin:cinema.submissions.film.fileReady",
  fileMoved: "admin:cinema.submissions.film.fileMoved",
  fileFailed: "admin:cinema.submissions.film.fileFailed",
};

export const CINEMA_ADMIN_FILM_STATE_TONE: Record<
  Exclude<CinemaAdminSubmissionFilmState, null>,
  AdminTone
> = {
  fileAwaiting: "amber",
  fileProcessing: "violet",
  fileReady: "jade",
  fileMoved: "ghost",
  fileFailed: "danger",
};

export const CINEMA_OPEN_CALL_TYPE_LABEL_KEY: Record<
  CinemaOpenCallType,
  string
> = {
  commission: "admin:cinema.vocab.openCallType.commission",
  residency: "admin:cinema.vocab.openCallType.residency",
  mentorship: "admin:cinema.vocab.openCallType.mentorship",
  programme: "admin:cinema.vocab.openCallType.programme",
};

export const CINEMA_CAPTION_TRACK_STATUS_LABEL_KEY: Record<
  CinemaCaptionTrackStatus,
  string
> = {
  pending: "admin:cinema.vocab.captionTrackStatus.pending",
  ready: "admin:cinema.vocab.captionTrackStatus.ready",
  errored: "admin:cinema.vocab.captionTrackStatus.errored",
};

export const CINEMA_CURATOR_ROLE_LABEL_KEY: Record<CinemaCuratorRole, string> =
  {
    lead: "admin:cinema.vocab.curatorRole.lead",
    co_curator: "admin:cinema.vocab.curatorRole.coCurator",
  };

export const CINEMA_CAPTION_AVAILABILITY_LABEL_KEY: Record<
  CinemaCaptionAvailability,
  string
> = {
  have: "admin:cinema.vocab.captionAvailability.have",
  help: "admin:cinema.vocab.captionAvailability.help",
  none: "admin:cinema.vocab.captionAvailability.none",
};

export const CINEMA_ADMIN_FILTER_LABEL_KEY: Record<
  CinemaAdminTitleFilter,
  string
> = {
  all: "admin:cinema.vocab.filter.all",
  draft: "admin:cinema.vocab.filter.draft",
  processing: "admin:cinema.vocab.filter.processing",
  ready: "admin:cinema.vocab.filter.ready",
  failed: "admin:cinema.vocab.filter.failed",
  published: "admin:cinema.vocab.filter.published",
  removed: "admin:cinema.vocab.filter.removed",
};

// Film rules

/** The first reason a film cannot be published, in the order the server
 *  checks, or null when it can. */
export function cinemaPublishBlockerOf(
  title: Pick<AdminCinemaTitle, "status" | "format" | "removedAt">,
): CinemaErrorCode | null {
  if (title.removedAt !== null) return "cinema_title_removed";
  if (title.status !== "ready") return "cinema_publish_not_ready";
  if (title.format === null) return "cinema_publish_missing_format";
  return null;
}

/** A taken-down film can be restored unless its own filmmaker withdrew it. */
export function canRestoreCinemaTitle(
  title: Pick<AdminCinemaTitle, "removedAt" | "removedReasonCode">,
): boolean {
  return (
    title.removedAt !== null &&
    title.removedReasonCode !== "filmmaker_withdrawn"
  );
}

/** True while something on the film still moves on its own: ingest, a
 *  replacement video, or a caption track being checked. The editor refetches
 *  every five seconds until none of them does. */
export function isCinemaTitlePolling(
  title: Pick<
    AdminCinemaTitle,
    "status" | "hasPendingReplacement" | "captionTracks"
  >,
): boolean {
  return (
    title.status === "processing" ||
    title.hasPendingReplacement ||
    title.captionTracks.some((track) => track.status === "pending")
  );
}

/** The film runtime at which a title reads as a short. */
const SHORT_MAX_RUNTIME_MINUTES = 40;

export function defaultKindForRuntime(runtimeMinutes: number): CinemaTitleKind {
  return runtimeMinutes <= SHORT_MAX_RUNTIME_MINUTES ? "short" : "film";
}

const SLUG_FALLBACK = "film";

/** The slug the server builds from a title (contract slug rule): accents
 *  folded, every run of other characters one hyphen, trimmed, cut to 80,
 *  `film` when nothing is left. The create form shows it as a placeholder;
 *  live sends no slug unless staff typed one. */
export function cinemaSlugFromTitle(title: string): string {
  const slug = foldForSearch(title)
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, CINEMA_LIMITS.slugMax)
    .replace(/-+$/g, "");
  return slug.length > 0 ? slug : SLUG_FALLBACK;
}

// Failures

export type TranslateFunction = ReturnType<typeof useTranslation>["t"];

/** A caption file refused on this device before any upload started. Its copy
 *  key is `admin:cinema.captions.problem.<problem>`. */
export class CinemaCaptionFileError extends Error {
  readonly problem: CinemaCaptionFileProblem;
  constructor(problem: CinemaCaptionFileProblem) {
    super(`Caption file refused: ${problem}`);
    this.name = "CinemaCaptionFileError";
    this.problem = problem;
  }
}

/** A failure that has a numeric `status` but is not an `ApiError`: the caption
 *  PUT straight to storage throws one. */
function bareStatusOf(error: unknown): number | null {
  if (!(error instanceof Error) || error instanceof ApiError) return null;
  const status = (error as { status?: unknown }).status;
  return typeof status === "number" ? status : null;
}

/** The catalog line that names why a console action failed: a local caption
 *  file problem, a caption PUT that stalled, a refused storage PUT by its
 *  status, or a Cinema code. */
export function cinemaFailureCopyOf(error: unknown): CauseErrorCopy {
  if (error instanceof CinemaCaptionFileError) {
    return { key: `admin:cinema.captions.problem.${error.problem}` };
  }
  // A stalled caption PUT: the bytes stopped moving, which the shared
  // "timed out" line (a request whose outcome is unknown) does not say.
  if (isUploadTransferTimedOut(error)) {
    return { key: "admin:cinema.captions.problem.uploadTimedOut" };
  }
  const status = bareStatusOf(error);
  if (status !== null) return causeErrorKeyForStatus(status);
  // A staff-only refusal (SEC-145): the member Cinema code list never meets it.
  if (apiErrorCode(error) === "cinema_submission_self_review") {
    return { key: "admin:cinema.submissions.selfReview" };
  }
  return cinemaErrorMessageKeyOf(error);
}

/** "Could not take down film. This film is already taken down." The action
 *  line, then the cause; null while there is no error. */
export function cinemaFailureLine(
  t: TranslateFunction,
  actionKey: string,
  error: unknown,
): string | null {
  if (error === null || error === undefined) return null;
  const copy = cinemaFailureCopyOf(error);
  return `${t(actionKey)}. ${t(copy.key, copy.values)}`;
}

// Programme weeks

const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/;
const DAY_MS = 86_400_000;
const DAYS_PER_WEEK = 7;
const WEEKDAY_INDEX_FROM_MONDAY: Record<string, number> = {
  Mon: 0,
  Tue: 1,
  Wed: 2,
  Thu: 3,
  Fri: 4,
  Sat: 5,
  Sun: 6,
};

function utcDayOf(iso: string): number {
  const [year = 1970, month = 1, day = 1] = iso.split("-").map(Number);
  return Date.UTC(year, month - 1, day);
}

function isoOfUtcDay(utcDay: number): string {
  return new Date(utcDay).toISOString().slice(0, 10);
}

/** The Monday of the week that contains `date` in `timeZone` (the hub's by
 *  default), as `YYYY-MM-DD`. Staff outside Lisbon get the week the hub shows. */
export function cinemaMondayOf(
  date: Date,
  timeZone: string = CINEMA_HUB_TIMEZONE,
): string {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    weekday: "short",
  }).formatToParts(date);
  const partOf = (type: Intl.DateTimeFormatPartTypes) =>
    parts.find((part) => part.type === type)?.value ?? "";
  const localDate = `${partOf("year")}-${partOf("month")}-${partOf("day")}`;
  const daysSinceMonday = WEEKDAY_INDEX_FROM_MONDAY[partOf("weekday")] ?? 0;
  return isoOfUtcDay(utcDayOf(localDate) - daysSinceMonday * DAY_MS);
}

/** True when the plain date `iso` falls on a Monday (parsed as UTC, so no zone
 *  shifts it). */
export function isMondayIso(iso: string): boolean {
  if (!ISO_DATE.test(iso)) return false;
  const utcDay = utcDayOf(iso);
  return isoOfUtcDay(utcDay) === iso && new Date(utcDay).getUTCDay() === 1;
}

/** `iso` moved by whole weeks (negative goes back). */
export function addWeeksIso(iso: string, weeks: number): string {
  return isoOfUtcDay(utcDayOf(iso) + weeks * DAYS_PER_WEEK * DAY_MS);
}
