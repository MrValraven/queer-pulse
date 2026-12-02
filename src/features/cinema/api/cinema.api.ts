import {
  apiDelete,
  apiGet,
  apiPatch,
  apiPost,
  apiPut,
} from "../../../shared/api/client";
import {
  toTitlesSearchParams,
  type CinemaBrowseQuery,
} from "./cinemaBrowseQuery";
import type {
  CinemaBrowseFacets,
  CinemaCollection,
  CinemaCollectionCard,
  CinemaCurator,
  CinemaFilmmaker,
  CinemaHome,
  CinemaMadeHere,
  CinemaMuxUpload,
  CinemaMyCredit,
  CinemaOpenCall,
  CinemaPersonaFilms,
  CinemaPlaybackSession,
  CinemaProgressBody,
  CinemaProgressResult,
  CinemaSubmissionMine,
  CinemaSubmissionVideoUploadBody,
  CinemaTerms,
  CinemaTitleCard,
  CinemaTitleDetail,
  CinemaTitleKind,
  CreateCinemaSubmissionBody,
  Paginated,
  SetCinemaIdentityTagsBody,
  UpdateCinemaSubmissionScreenerBody,
} from "./cinema.types";

/**
 * Raw member calls, one per endpoint (contract section 4). Paths are relative
 * to the client's version prefix. Every slug, handle and id goes through
 * `encodeURIComponent`; every read takes an optional `signal` so react-query
 * can cancel it.
 */

const getJson = <T>(path: string, signal?: AbortSignal) =>
  apiGet<T>(path, undefined, undefined, signal);

/** GET /cinema/home */
export const getCinemaHome = (signal?: AbortSignal) =>
  getJson<CinemaHome>("/cinema/home", signal);

/** GET /cinema/titles */
export const getCinemaTitles = (
  query: CinemaBrowseQuery,
  page: number,
  pageSize: number,
  signal?: AbortSignal,
) =>
  getJson<Paginated<CinemaTitleCard>>(
    `/cinema/titles?${toTitlesSearchParams(query, page, pageSize).toString()}`,
    signal,
  );

/** GET /cinema/facets, with `kind` only when one is chosen. */
export const getCinemaFacets = (
  kind: CinemaTitleKind | null,
  signal?: AbortSignal,
) =>
  getJson<CinemaBrowseFacets>(
    kind ? `/cinema/facets?kind=${encodeURIComponent(kind)}` : "/cinema/facets",
    signal,
  );

/** GET /cinema/titles/by-slug/:slug */
export const getCinemaTitleBySlug = (slug: string, signal?: AbortSignal) =>
  getJson<CinemaTitleDetail>(
    `/cinema/titles/by-slug/${encodeURIComponent(slug)}`,
    signal,
  );

/** GET /cinema/titles/:id (resolves the old `/cinema/watch?title=<id>`). */
export const getCinemaTitleById = (id: string, signal?: AbortSignal) =>
  getJson<CinemaTitleCard>(`/cinema/titles/${encodeURIComponent(id)}`, signal);

/**
 * POST /cinema/titles/:id/playback. The answer embeds short-lived signed URLs
 * and must never be cached: callers use a mutation and hold it in state only.
 */
export const createCinemaPlaybackSession = (titleId: string) =>
  apiPost<CinemaPlaybackSession>(
    `/cinema/titles/${encodeURIComponent(titleId)}/playback`,
  );

/** PUT /cinema/titles/:id/progress */
export const reportCinemaProgress = (
  titleId: string,
  positionSeconds: number,
) => {
  const body: CinemaProgressBody = { positionSeconds };
  return apiPut<CinemaProgressResult>(
    `/cinema/titles/${encodeURIComponent(titleId)}/progress`,
    body,
  );
};

/** GET /cinema/collections */
export const getCinemaCollections = (signal?: AbortSignal) =>
  getJson<CinemaCollectionCard[]>("/cinema/collections", signal);

/** GET /cinema/collections/:slug */
export const getCinemaCollection = (slug: string, signal?: AbortSignal) =>
  getJson<CinemaCollection>(
    `/cinema/collections/${encodeURIComponent(slug)}`,
    signal,
  );

/** GET /cinema/filmmakers/:handle */
export const getCinemaFilmmaker = (handle: string, signal?: AbortSignal) =>
  getJson<CinemaFilmmaker>(
    `/cinema/filmmakers/${encodeURIComponent(handle)}`,
    signal,
  );

/** GET /cinema/curators/:handle */
export const getCinemaCurator = (handle: string, signal?: AbortSignal) =>
  getJson<CinemaCurator>(
    `/cinema/curators/${encodeURIComponent(handle)}`,
    signal,
  );

/** GET /cinema/open-calls */
export const getCinemaOpenCalls = (signal?: AbortSignal) =>
  getJson<CinemaOpenCall[]>("/cinema/open-calls", signal);

/** GET /cinema/open-calls/:slug */
export const getCinemaOpenCall = (slug: string, signal?: AbortSignal) =>
  getJson<CinemaOpenCall>(
    `/cinema/open-calls/${encodeURIComponent(slug)}`,
    signal,
  );

/** GET /cinema/made-here */
export const getCinemaMadeHere = (signal?: AbortSignal) =>
  getJson<CinemaMadeHere>("/cinema/made-here", signal);

/** GET /cinema/submissions/terms */
export const getCinemaSubmissionTerms = (signal?: AbortSignal) =>
  getJson<CinemaTerms>("/cinema/submissions/terms", signal);

/** POST /cinema/submissions */
export const createCinemaSubmission = (body: CreateCinemaSubmissionBody) =>
  apiPost<CinemaSubmissionMine>("/cinema/submissions", body);

/** GET /cinema/submissions/mine */
export const getMyCinemaSubmissions = (signal?: AbortSignal) =>
  getJson<CinemaSubmissionMine[]>("/cinema/submissions/mine", signal);

/** POST /cinema/submissions/:id/withdraw */
export const withdrawCinemaSubmission = (id: string) =>
  apiPost<CinemaSubmissionMine>(
    `/cinema/submissions/${encodeURIComponent(id)}/withdraw`,
  );

/** POST /cinema/submissions/:id/video-upload (follow-ups contract section 4) */
export const createCinemaSubmissionVideoUpload = (
  submissionId: string,
  body: CinemaSubmissionVideoUploadBody,
) =>
  apiPost<CinemaMuxUpload>(
    `/cinema/submissions/${encodeURIComponent(submissionId)}/video-upload`,
    body,
  );

/** PATCH /cinema/submissions/:id/screener (follow-ups contract section 4) */
export const setCinemaSubmissionScreener = (
  submissionId: string,
  body: UpdateCinemaSubmissionScreenerBody,
) =>
  apiPatch<CinemaSubmissionMine>(
    `/cinema/submissions/${encodeURIComponent(submissionId)}/screener`,
    body,
  );

/** GET /cinema/personas/:subprofileId/films (follow-ups contract section 4) */
export const getCinemaPersonaFilms = (
  subprofileId: string,
  signal?: AbortSignal,
) =>
  getJson<CinemaPersonaFilms>(
    `/cinema/personas/${encodeURIComponent(subprofileId)}/films`,
    signal,
  );

/** GET /cinema/credits/mine */
export const getMyCinemaCredits = (signal?: AbortSignal) =>
  getJson<CinemaMyCredit[]>("/cinema/credits/mine", signal);

/** PUT /cinema/credits/:id/identity-tags */
export const setCinemaCreditIdentityTags = (
  creditId: string,
  body: SetCinemaIdentityTagsBody,
) =>
  apiPut<CinemaMyCredit>(
    `/cinema/credits/${encodeURIComponent(creditId)}/identity-tags`,
    body,
  );

/** DELETE /cinema/credits/:id (204). */
export const removeMyCinemaCredit = (creditId: string) =>
  apiDelete<void>(`/cinema/credits/${encodeURIComponent(creditId)}`);
