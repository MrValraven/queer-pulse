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
