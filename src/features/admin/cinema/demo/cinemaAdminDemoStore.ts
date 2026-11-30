import { ApiError } from "../../../../shared/api/client";
import {
  CINEMA_HUB_TIMEZONE,
  type AdminCinemaAccessRequest,
  type AdminCinemaCollection,
  type AdminCinemaOpenCall,
  type AdminCinemaProgrammeWeek,
  type AdminCinemaSubmission,
  type AdminCinemaTitle,
  type CinemaAccessGrant,
  type CinemaErrorCode,
  type CinemaPersonaRef,
} from "../../../cinema/api/cinema.types";
import {
  DEMO_CINEMA_ACCESS_REQUESTS,
  DEMO_CINEMA_MEMBER_GRANTS,
} from "./cinemaAdminAccessRequests.data";
import {
  DEMO_CINEMA_ADMIN_COLLECTIONS,
  DEMO_CINEMA_ADMIN_OPEN_CALLS,
  DEMO_CINEMA_ADMIN_PROGRAMME,
} from "./cinemaAdminCuration.data";
import { DEMO_CINEMA_ADMIN_PERSONAS } from "./cinemaAdminPersonas.data";
import { DEMO_CINEMA_ADMIN_SUBMISSIONS } from "./cinemaAdminSubmissions.data";
import {
  adminCinemaTitleRowOf,
  DEMO_CINEMA_ADMIN_TITLES,
} from "./cinemaAdminTitles.data";

/** A film moves from processing to ready this long after its upload lands. */
export const DEMO_INGEST_MS = 2400;
/** A new or replaced caption track reads ready this long after it is added. */
export const DEMO_CAPTION_MS = 1500;
/** The runtime a freshly ingested film reads (21 minutes). */
export const DEMO_INGESTED_DURATION_SECONDS = 1260;

export interface CinemaAdminDemoState {
  titles: AdminCinemaTitle[];
  collections: AdminCinemaCollection[];
  programme: AdminCinemaProgrammeWeek[];
  openCalls: AdminCinemaOpenCall[];
  submissions: AdminCinemaSubmission[];
  accessRequests: AdminCinemaAccessRequest[];
  /** Cinema grants by member id. */
  memberGrants: Record<string, CinemaAccessGrant>;
  personas: CinemaPersonaRef[];
  /** Title id to the time its upload landed. */
  ingestStartedAt: Map<string, number>;
  /** Caption track id to the time it was added or replaced. */
  captionStartedAt: Map<string, number>;
  nextId: number;
}

/** A seam over the clock so a test can move time with fake timers. */
export const demoNow = (): number => Date.now();

export function deepCopy<T>(value: T): T {
  return JSON.parse(JSON.stringify(value)) as T;
}

function demoError(status: number, code: CinemaErrorCode): never {
  throw new ApiError(status, code, { statusCode: status, code, message: code });
}

export function demoNotFound(code: CinemaErrorCode): never {
  return demoError(404, code);
}

export function demoRefuse(status: number, code: CinemaErrorCode): never {
  return demoError(status, code);
}

// Dates

const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/;
const DAY_MS = 86_400_000;

function utcDayOf(dateString: string): number {
  const [year = 1970, month = 1, day = 1] = dateString.split("-").map(Number);
  return Date.UTC(year, month - 1, day);
}

/** `dateString` moved by `days` (negative goes back). */
export function demoShiftDate(dateString: string, days: number): string {
  return new Date(utcDayOf(dateString) + days * DAY_MS)
    .toISOString()
    .slice(0, 10);
}

/** The Monday on or before `dateString`. */
export function demoMondayOf(dateString: string): string {
  const dayOfWeek = new Date(utcDayOf(dateString)).getUTCDay();
  return demoShiftDate(dateString, -((dayOfWeek + 6) % 7));
}

export function isDemoMonday(dateString: string): boolean {
  return ISO_DATE.test(dateString) && demoMondayOf(dateString) === dateString;
}

/** Today in the hub's timezone, so staff outside Lisbon see the hub's week. */
export function demoLisbonToday(): string {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: CINEMA_HUB_TIMEZONE,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date(demoNow()));
}

// Ids and slugs

export function nextDemoId(state: CinemaAdminDemoState, prefix: string) {
  state.nextId += 1;
  return `demo-${prefix}-${state.nextId}`;
}

const COMBINING_MARKS = new RegExp("[\\u0300-\\u036f]", "g");

export function demoSlugOf(title: string): string {
  const slug = title
    .normalize("NFD")
    .replace(COMBINING_MARKS, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);
  return slug.length > 0 ? slug : "untitled";
}

/** `candidate`, or the first `candidate-N` no slug in `takenSlugs` holds. */
export function uniqueDemoSlug(candidate: string, takenSlugs: string[]) {
  if (!takenSlugs.includes(candidate)) return candidate;
  let suffix = 2;
  while (takenSlugs.includes(`${candidate}-${suffix}`)) suffix += 1;
  return `${candidate}-${suffix}`;
}

/** Members see a film once it is ready, published and not taken down. */
export function isDemoTitleVisible(title: AdminCinemaTitle): boolean {
  return (
    title.status === "ready" &&
    title.publishedAt !== null &&
    title.removedAt === null
  );
}

// State

let demoState: CinemaAdminDemoState | null = null;

function seedState(): CinemaAdminDemoState {
  return {
    titles: deepCopy(DEMO_CINEMA_ADMIN_TITLES),
    collections: deepCopy(DEMO_CINEMA_ADMIN_COLLECTIONS),
    programme: deepCopy(DEMO_CINEMA_ADMIN_PROGRAMME),
    openCalls: deepCopy(DEMO_CINEMA_ADMIN_OPEN_CALLS),
    submissions: deepCopy(DEMO_CINEMA_ADMIN_SUBMISSIONS),
    accessRequests: deepCopy(DEMO_CINEMA_ACCESS_REQUESTS),
    memberGrants: deepCopy(DEMO_CINEMA_MEMBER_GRANTS),
    personas: deepCopy(DEMO_CINEMA_ADMIN_PERSONAS),
    ingestStartedAt: new Map(),
    captionStartedAt: new Map(),
    nextId: 1000,
  };
}

function settleIngest(state: CinemaAdminDemoState): void {
  const now = demoNow();
  for (const title of state.titles) {
    const startedAt = state.ingestStartedAt.get(title.id);
    if (startedAt !== undefined && now - startedAt >= DEMO_INGEST_MS) {
      state.ingestStartedAt.delete(title.id);
      title.status = "ready";
      title.hasPendingReplacement = false;
      title.errorMessage = null;
      title.durationSeconds =
        title.durationSeconds ?? DEMO_INGESTED_DURATION_SECONDS;
      title.updatedAt = new Date(startedAt + DEMO_INGEST_MS).toISOString();
    }
    for (const track of title.captionTracks) {
      const addedAt = state.captionStartedAt.get(track.id);
      if (addedAt !== undefined && now - addedAt >= DEMO_CAPTION_MS) {
        state.captionStartedAt.delete(track.id);
        track.status = "ready";
        track.errorMessage = null;
        track.updatedAt = new Date(addedAt + DEMO_CAPTION_MS).toISOString();
      }
    }
  }
}

/** Rows embedded in collections and picks, and the flags that depend on the
 *  clock, follow the titles they describe. */
function refreshDerived(state: CinemaAdminDemoState): void {
  const titleById = new Map(state.titles.map((title) => [title.id, title]));
  const refreshRow = <Holder extends { title: { id: string } }>(
    holder: Holder,
  ) => {
    const title = titleById.get(holder.title.id);
    if (title) Object.assign(holder, { title: adminCinemaTitleRowOf(title) });
  };
  for (const collection of state.collections) {
    collection.entries.forEach(refreshRow);
  }
  const todayMonday = demoMondayOf(demoLisbonToday());
  const currentWeekStart = state.programme
    .map((week) => week.weekStartsOn)
    .filter((weekStartsOn) => weekStartsOn <= todayMonday)
    .sort()
    .pop();
  for (const week of state.programme) {
    week.picks.forEach(refreshRow);
    week.isCurrent = week.weekStartsOn === currentWeekStart;
  }
  const now = demoNow();
  for (const openCall of state.openCalls) {
    openCall.isOpen = Date.parse(openCall.deadlineAt) > now;
    openCall.submissionCount = state.submissions.filter(
      (submission) => submission.openCall?.id === openCall.id,
    ).length;
  }
}

/**
 * The one in-memory store behind the console's demo mode: a lazy deep clone of
 * the seeds, kept for the session. Every call first settles ingest and caption
 * steps that are due, then refreshes derived fields, so a plain read is
 * enough to see a film reach `ready`.
 */
export function getCinemaAdminDemoState(): CinemaAdminDemoState {
  demoState ??= seedState();
  settleIngest(demoState);
  refreshDerived(demoState);
  return demoState;
}

export function resetCinemaAdminDemoStateForTests(): void {
  demoState = null;
}
