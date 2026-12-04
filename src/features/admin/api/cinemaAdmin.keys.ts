import { isDemoScope, type SourceScope } from "../../../shared/api/sourceScope";
import type {
  AdminCinemaSubmissionsQuery,
  AdminCinemaTitlesQuery,
} from "../../cinema/api/cinema.types";

/**
 * Query keys for the Cinema staff console. Every key starts with
 * `["cinema", "admin", ...]` and carries `demoMode`, so a demo read never
 * answers a live one. `titlesAll` and `submissionsAll` are the prefixes a
 * write invalidates to refresh every page and filter of a list.
 */
export const cinemaAdminKeys = {
  all: ["cinema", "admin"] as const,
  counts: (demoMode: boolean) =>
    ["cinema", "admin", "counts", demoMode] as const,
  titlesAll: (demoMode: boolean) =>
    ["cinema", "admin", "titles", demoMode] as const,
  titles: (demoMode: boolean, query: AdminCinemaTitlesQuery) =>
    [
      "cinema",
      "admin",
      "titles",
      demoMode,
      query.filter,
      query.page,
      query.q,
    ] as const,
  title: (demoMode: boolean, titleId: string) =>
    ["cinema", "admin", "title", demoMode, titleId] as const,
  collections: (demoMode: boolean) =>
    ["cinema", "admin", "collections", demoMode] as const,
  programme: (demoMode: boolean) =>
    ["cinema", "admin", "programme", demoMode] as const,
  openCalls: (demoMode: boolean) =>
    ["cinema", "admin", "open-calls", demoMode] as const,
  submissionsAll: (demoMode: boolean) =>
    ["cinema", "admin", "submissions", demoMode] as const,
  submissions: (demoMode: boolean, query: AdminCinemaSubmissionsQuery) =>
    [
      "cinema",
      "admin",
      "submissions",
      demoMode,
      query.status,
      query.page,
    ] as const,
  submission: (demoMode: boolean, submissionId: string) =>
    ["cinema", "admin", "submission", demoMode, submissionId] as const,
  accessRequests: (demoMode: boolean) =>
    ["cinema", "admin", "access-requests", demoMode] as const,
  memberAccess: (demoMode: boolean, memberId: string) =>
    ["cinema", "admin", "member-access", demoMode, memberId] as const,
  personaSearch: (demoMode: boolean, q: string, kind: string | null) =>
    ["cinema", "admin", "persona-search", demoMode, q, kind] as const,
};

/**
 * The Cinema staff console's keys for one source scope (ADR 0002). Each key
 * is the `cinemaAdminKeys` key with the scope's mode slot filled in, byte
 * for byte, so a hook that reads through `useCinemaAdminWorkspace` and a
 * caller that still passes `demoMode` share one cache entry.
 */
export function cinemaAdminKeysFor(scope: SourceScope) {
  const isDemoMode = isDemoScope(scope);
  return {
    all: cinemaAdminKeys.all,
    counts: () => cinemaAdminKeys.counts(isDemoMode),
    titlesAll: () => cinemaAdminKeys.titlesAll(isDemoMode),
    titles: (query: AdminCinemaTitlesQuery) =>
      cinemaAdminKeys.titles(isDemoMode, query),
    title: (titleId: string) => cinemaAdminKeys.title(isDemoMode, titleId),
    collections: () => cinemaAdminKeys.collections(isDemoMode),
    programme: () => cinemaAdminKeys.programme(isDemoMode),
    openCalls: () => cinemaAdminKeys.openCalls(isDemoMode),
    submissionsAll: () => cinemaAdminKeys.submissionsAll(isDemoMode),
    submissions: (query: AdminCinemaSubmissionsQuery) =>
      cinemaAdminKeys.submissions(isDemoMode, query),
    submission: (submissionId: string) =>
      cinemaAdminKeys.submission(isDemoMode, submissionId),
    accessRequests: () => cinemaAdminKeys.accessRequests(isDemoMode),
    memberAccess: (memberId: string) =>
      cinemaAdminKeys.memberAccess(isDemoMode, memberId),
    personaSearch: (searchTerm: string, kind: string | null) =>
      cinemaAdminKeys.personaSearch(isDemoMode, searchTerm, kind),
  } satisfies Record<keyof typeof cinemaAdminKeys, unknown>;
}

/** The Cinema staff console's keys for the scope its workspace answers. */
export type CinemaAdminKeys = ReturnType<typeof cinemaAdminKeysFor>;
