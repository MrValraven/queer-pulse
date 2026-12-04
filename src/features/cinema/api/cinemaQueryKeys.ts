import { ApiError } from "../../../shared/api/client";
import { isDemoScope, type SourceScope } from "../../../shared/api/sourceScope";
import type { CinemaBrowseQuery } from "./cinemaBrowseQuery";
import type { CinemaTitleKind } from "./cinema.types";

/**
 * Every Cinema key starts `["cinema", ...]` and carries `demoMode` so the two
 * modes never share a cache entry. The gate key `["cinema","me",demoMode,userId]`
 * belongs to `cinemaAccess.keys.ts`. A browse key holds the typed search text,
 * so the hook that uses `titles()` sets `meta.isPrivateQueryKey`.
 */
export const cinemaQueryKeys = {
  /** Prefix of every single-title key, for invalidating one title in either form. */
  titlePrefix: ["cinema", "title"] as const,
  home: (demoMode: boolean) => ["cinema", "home", demoMode] as const,
  titles: (demoMode: boolean, query: CinemaBrowseQuery) =>
    ["cinema", "titles", demoMode, query] as const,
  facets: (demoMode: boolean, kind: CinemaTitleKind | null) =>
    ["cinema", "facets", demoMode, kind] as const,
  titleBySlug: (demoMode: boolean, slug: string) =>
    ["cinema", "title", "slug", demoMode, slug] as const,
  titleById: (demoMode: boolean, id: string) =>
    ["cinema", "title", "id", demoMode, id] as const,
  collections: (demoMode: boolean) =>
    ["cinema", "collections", demoMode] as const,
  collection: (demoMode: boolean, slug: string) =>
    ["cinema", "collection", demoMode, slug] as const,
  filmmaker: (demoMode: boolean, handle: string) =>
    ["cinema", "filmmaker", demoMode, handle] as const,
  curator: (demoMode: boolean, handle: string) =>
    ["cinema", "curator", demoMode, handle] as const,
  openCalls: (demoMode: boolean) => ["cinema", "open-calls", demoMode] as const,
  openCall: (demoMode: boolean, slug: string) =>
    ["cinema", "open-call", demoMode, slug] as const,
  madeHere: (demoMode: boolean) => ["cinema", "made-here", demoMode] as const,
  terms: (demoMode: boolean) => ["cinema", "terms", demoMode] as const,
  submissionsMine: (demoMode: boolean) =>
    ["cinema", "submissions", "mine", demoMode] as const,
  creditsMine: (demoMode: boolean) =>
    ["cinema", "credits", "mine", demoMode] as const,
  personaFilms: (demoMode: boolean, subprofileId: string) =>
    ["cinema", "persona-films", demoMode, subprofileId] as const,
};

/**
 * `cinemaQueryKeys` with the mode slot filled from a source scope, for hooks
 * that read through `useCinemaSource`. Every array matches the one
 * `cinemaQueryKeys` builds for the same mode byte for byte, so a key written
 * here and one written outside the seam (the upload flow) still meet.
 */
export function cinemaKeysFor(scope: SourceScope) {
  const demoMode = isDemoScope(scope);
  return {
    titlePrefix: cinemaQueryKeys.titlePrefix,
    home: () => cinemaQueryKeys.home(demoMode),
    titles: (query: CinemaBrowseQuery) =>
      cinemaQueryKeys.titles(demoMode, query),
    facets: (kind: CinemaTitleKind | null) =>
      cinemaQueryKeys.facets(demoMode, kind),
    titleBySlug: (slug: string) => cinemaQueryKeys.titleBySlug(demoMode, slug),
    titleById: (id: string) => cinemaQueryKeys.titleById(demoMode, id),
    collections: () => cinemaQueryKeys.collections(demoMode),
    collection: (slug: string) => cinemaQueryKeys.collection(demoMode, slug),
    filmmaker: (handle: string) => cinemaQueryKeys.filmmaker(demoMode, handle),
    curator: (handle: string) => cinemaQueryKeys.curator(demoMode, handle),
    openCalls: () => cinemaQueryKeys.openCalls(demoMode),
    openCall: (slug: string) => cinemaQueryKeys.openCall(demoMode, slug),
    madeHere: () => cinemaQueryKeys.madeHere(demoMode),
    terms: () => cinemaQueryKeys.terms(demoMode),
    submissionsMine: () => cinemaQueryKeys.submissionsMine(demoMode),
    creditsMine: () => cinemaQueryKeys.creditsMine(demoMode),
    personaFilms: (subprofileId: string) =>
      cinemaQueryKeys.personaFilms(demoMode, subprofileId),
  };
}

export type CinemaKeys = ReturnType<typeof cinemaKeysFor>;

/** The API answered 404: the film, collection, person or call is not visible to this member. */
export function isCinemaNotFound(error: unknown): boolean {
  return error instanceof ApiError && error.status === 404;
}

/**
 * `retry` for Cinema reads. A 4xx answer is final (a stale link stays a stale
 * link), so only a server or network failure earns up to two more tries.
 */
export function retryUnlessNotFound(
  failureCount: number,
  error: Error,
): boolean {
  if (error instanceof ApiError && error.status < 500) return false;
  return failureCount < 2;
}

/** What a demo branch throws for an unknown slug or handle, shaped like the API's 404. */
export function demoNotFound(code: string): ApiError {
  return new ApiError(404, code, { statusCode: 404, code, message: code });
}

/**
 * `meta` for a Cinema read whose failure the page names inline
 * (CinemaQueryState, the submit call banner, the terms step). The global
 * query toast would repeat that cause on top of the panel, so it stays quiet;
 * the cache handler still reports an unexpected failure first.
 */
export const INLINE_ERROR_READ_META = { silentError: true } as const;

/** The same, for a read whose key holds a slug, handle or typed search text. */
export const INLINE_ERROR_PRIVATE_READ_META = {
  silentError: true,
  isPrivateQueryKey: true,
} as const;
