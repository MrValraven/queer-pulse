import {
  apiDelete,
  apiGet,
  apiPatch,
  apiPost,
  apiPut,
} from "../../../shared/api/client";
import type {
  AdminCinemaCounts,
  AdminCinemaTitle,
  AdminCinemaTitleRow,
  AdminCinemaTitlesQuery,
  CinemaCreditBody,
  CinemaMuxUpload,
  CinemaPersonaRef,
  CinemaPlaybackSession,
  CinemaTakedownBody,
  CreateCinemaCaptionTrackBody,
  CreateCinemaTitleBody,
  Paginated,
  ReorderCinemaCreditsBody,
  ReplaceCinemaCaptionFileBody,
  ReplaceCinemaContentNotesBody,
  UpdateCinemaCaptionTrackBody,
  UpdateCinemaTitleBody,
} from "../../cinema/api/cinema.types";
import { CINEMA_LIMITS } from "../../cinema/api/cinema.types";

// Staff film calls (contract 4.6). Every id goes through encodeURIComponent.

const ADMIN_PATH = "/admin/cinema";
const titlePath = (titleId: string) =>
  `${ADMIN_PATH}/titles/${encodeURIComponent(titleId)}`;
const creditPath = (creditId: string) =>
  `${ADMIN_PATH}/credits/${encodeURIComponent(creditId)}`;
const captionTrackPath = (trackId: string) =>
  `${ADMIN_PATH}/caption-tracks/${encodeURIComponent(trackId)}`;

/** GET /admin/cinema/counts */
export const getAdminCinemaCounts = () =>
  apiGet<AdminCinemaCounts>(`${ADMIN_PATH}/counts`);

/** GET /admin/cinema/titles. `q` is sent only when it holds text after a trim. */
export function getAdminCinemaTitles(
  query: AdminCinemaTitlesQuery,
): Promise<Paginated<AdminCinemaTitleRow>> {
  const params = new URLSearchParams({ filter: query.filter });
  const trimmedSearch = query.q.trim();
  if (trimmedSearch.length > 0) params.set("q", trimmedSearch);
  params.set("page", String(query.page));
  params.set("pageSize", String(CINEMA_LIMITS.adminTitlesPageSize));
  return apiGet<Paginated<AdminCinemaTitleRow>>(
    `${ADMIN_PATH}/titles?${params.toString()}`,
  );
}

/** GET /admin/cinema/titles/:id */
export const getAdminCinemaTitle = (titleId: string) =>
  apiGet<AdminCinemaTitle>(titlePath(titleId));

/** POST /admin/cinema/titles (201, a draft). */
export const createAdminCinemaTitle = (body: CreateCinemaTitleBody) =>
  apiPost<AdminCinemaTitle>(`${ADMIN_PATH}/titles`, body);

/** PATCH /admin/cinema/titles/:id */
export const updateAdminCinemaTitle = (
  titleId: string,
  body: UpdateCinemaTitleBody,
) => apiPatch<AdminCinemaTitle>(titlePath(titleId), body);

/** POST /admin/cinema/titles/:id/credits */
export const addAdminCinemaCredit = (titleId: string, body: CinemaCreditBody) =>
  apiPost<AdminCinemaTitle>(`${titlePath(titleId)}/credits`, body);

/** PATCH /admin/cinema/credits/:creditId */
export const updateAdminCinemaCredit = (
  creditId: string,
  body: Partial<CinemaCreditBody>,
) => apiPatch<AdminCinemaTitle>(creditPath(creditId), body);

/** DELETE /admin/cinema/credits/:creditId (answers the title). */
export const removeAdminCinemaCredit = (creditId: string) =>
  apiDelete<AdminCinemaTitle>(creditPath(creditId));

/** PUT /admin/cinema/titles/:id/credit-order (every credit once). */
export const reorderAdminCinemaCredits = (
  titleId: string,
  body: ReorderCinemaCreditsBody,
) => apiPut<AdminCinemaTitle>(`${titlePath(titleId)}/credit-order`, body);

/** PUT /admin/cinema/titles/:id/content-notes (array order is position). */
export const replaceAdminCinemaContentNotes = (
  titleId: string,
  body: ReplaceCinemaContentNotesBody,
) => apiPut<AdminCinemaTitle>(`${titlePath(titleId)}/content-notes`, body);

/** POST /admin/cinema/titles/:id/caption-tracks */
export const addAdminCinemaCaptionTrack = (
  titleId: string,
  body: CreateCinemaCaptionTrackBody,
) => apiPost<AdminCinemaTitle>(`${titlePath(titleId)}/caption-tracks`, body);

/** PATCH /admin/cinema/caption-tracks/:trackId */
export const updateAdminCinemaCaptionTrack = (
  trackId: string,
  body: UpdateCinemaCaptionTrackBody,
) => apiPatch<AdminCinemaTitle>(captionTrackPath(trackId), body);

/** PUT /admin/cinema/caption-tracks/:trackId/file */
export const replaceAdminCinemaCaptionFile = (
  trackId: string,
  body: ReplaceCinemaCaptionFileBody,
) => apiPut<AdminCinemaTitle>(`${captionTrackPath(trackId)}/file`, body);

/** DELETE /admin/cinema/caption-tracks/:trackId (answers the title). */
export const removeAdminCinemaCaptionTrack = (trackId: string) =>
  apiDelete<AdminCinemaTitle>(captionTrackPath(trackId));

/** POST /admin/cinema/titles/:id/upload (201): the one-time Mux upload URL. */
export const createAdminCinemaMuxUpload = (titleId: string) =>
  apiPost<CinemaMuxUpload>(`${titlePath(titleId)}/upload`);

/** POST /admin/cinema/titles/:id/refresh: reads the Mux ingest state now. */
export const refreshAdminCinemaTitle = (titleId: string) =>
  apiPost<AdminCinemaTitle>(`${titlePath(titleId)}/refresh`);

/** POST /admin/cinema/titles/:id/preview: a staff playback session
 *  (`isPreview: true`) that records no progress and no view. */
export const createAdminCinemaPreview = (titleId: string) =>
  apiPost<CinemaPlaybackSession>(`${titlePath(titleId)}/preview`);

/** POST /admin/cinema/titles/:id/publish */
export const publishAdminCinemaTitle = (titleId: string) =>
  apiPost<AdminCinemaTitle>(`${titlePath(titleId)}/publish`);

/** POST /admin/cinema/titles/:id/unpublish */
export const unpublishAdminCinemaTitle = (titleId: string) =>
  apiPost<AdminCinemaTitle>(`${titlePath(titleId)}/unpublish`);

/** POST /admin/cinema/titles/:id/take-down */
export const takeDownAdminCinemaTitle = (
  titleId: string,
  body: CinemaTakedownBody,
) => apiPost<AdminCinemaTitle>(`${titlePath(titleId)}/take-down`, body);

/** POST /admin/cinema/titles/:id/restore */
export const restoreAdminCinemaTitle = (titleId: string) =>
  apiPost<AdminCinemaTitle>(`${titlePath(titleId)}/restore`);

/** DELETE /admin/cinema/titles/:id (Admin, 204). */
export const deleteAdminCinemaTitle = (titleId: string) =>
  apiDelete<void>(titlePath(titleId));

/** GET /admin/cinema/persona-search: up to 20 listenable personas.
 *  `kind` is a SubprofileKind, or null for every kind. */
export function searchAdminCinemaPersonas(
  q: string,
  kind: string | null,
): Promise<CinemaPersonaRef[]> {
  const params = new URLSearchParams({ q });
  if (kind !== null) params.set("kind", kind);
  return apiGet<CinemaPersonaRef[]>(
    `${ADMIN_PATH}/persona-search?${params.toString()}`,
  );
}
