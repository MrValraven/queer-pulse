import {
  apiDelete,
  apiGet,
  apiPatch,
  apiPost,
  apiPut,
} from "../../../shared/api/client";
import type {
  AdminCinemaCollection,
  AdminCinemaOpenCall,
  AdminCinemaProgrammeWeek,
  CinemaCollectionBody,
  CinemaOpenCallBody,
  ReorderCinemaCollectionsBody,
  ReplaceCinemaCollectionCuratorsBody,
  ReplaceCinemaCollectionTitlesBody,
  SaveCinemaProgrammeWeekBody,
} from "../../cinema/api/cinema.types";

// Staff collections, programme and open calls (contract 4.7).

const ADMIN_PATH = "/admin/cinema";
const collectionPath = (collectionId: string) =>
  `${ADMIN_PATH}/collections/${encodeURIComponent(collectionId)}`;
const programmeWeekPath = (weekStartsOn: string) =>
  `${ADMIN_PATH}/programme/${encodeURIComponent(weekStartsOn)}`;
const openCallPath = (openCallId: string) =>
  `${ADMIN_PATH}/open-calls/${encodeURIComponent(openCallId)}`;

// Collections

/** GET /admin/cinema/collections (by position). */
export const getAdminCinemaCollections = () =>
  apiGet<AdminCinemaCollection[]>(`${ADMIN_PATH}/collections`);

/** POST /admin/cinema/collections (201, a draft in the last position). */
export const createAdminCinemaCollection = (body: CinemaCollectionBody) =>
  apiPost<AdminCinemaCollection>(`${ADMIN_PATH}/collections`, body);

/** PATCH /admin/cinema/collections/:id */
export const updateAdminCinemaCollection = (
  collectionId: string,
  body: CinemaCollectionBody,
) => apiPatch<AdminCinemaCollection>(collectionPath(collectionId), body);

/** PUT /admin/cinema/collections/:id/titles */
export const replaceAdminCinemaCollectionTitles = (
  collectionId: string,
  body: ReplaceCinemaCollectionTitlesBody,
) =>
  apiPut<AdminCinemaCollection>(`${collectionPath(collectionId)}/titles`, body);

/** PUT /admin/cinema/collections/:id/curators */
export const replaceAdminCinemaCollectionCurators = (
  collectionId: string,
  body: ReplaceCinemaCollectionCuratorsBody,
) =>
  apiPut<AdminCinemaCollection>(
    `${collectionPath(collectionId)}/curators`,
    body,
  );

/** PUT /admin/cinema/collection-order (every collection once). */
export const reorderAdminCinemaCollections = (
  body: ReorderCinemaCollectionsBody,
) => apiPut<AdminCinemaCollection[]>(`${ADMIN_PATH}/collection-order`, body);

/** POST /admin/cinema/collections/:id/publish */
export const publishAdminCinemaCollection = (collectionId: string) =>
  apiPost<AdminCinemaCollection>(`${collectionPath(collectionId)}/publish`);

/** POST /admin/cinema/collections/:id/unpublish */
export const unpublishAdminCinemaCollection = (collectionId: string) =>
  apiPost<AdminCinemaCollection>(`${collectionPath(collectionId)}/unpublish`);

/** DELETE /admin/cinema/collections/:id (drafts only, 204). */
export const deleteAdminCinemaCollection = (collectionId: string) =>
  apiDelete<void>(collectionPath(collectionId));

// Programme

/** GET /admin/cinema/programme: every future week plus 12 weeks before
 *  `before` (a date, null for today), weekStartsOn descending. */
export const getAdminCinemaProgramme = (before: string | null) =>
  apiGet<AdminCinemaProgrammeWeek[]>(
    before === null
      ? `${ADMIN_PATH}/programme`
      : `${ADMIN_PATH}/programme?before=${encodeURIComponent(before)}`,
  );

/** PUT /admin/cinema/programme/:weekStartsOn (replaces the week). */
export const saveAdminCinemaProgrammeWeek = (
  weekStartsOn: string,
  body: SaveCinemaProgrammeWeekBody,
) => apiPut<AdminCinemaProgrammeWeek>(programmeWeekPath(weekStartsOn), body);

/** DELETE /admin/cinema/programme/:weekStartsOn (204). */
export const deleteAdminCinemaProgrammeWeek = (weekStartsOn: string) =>
  apiDelete<void>(programmeWeekPath(weekStartsOn));

// Open calls

/** GET /admin/cinema/open-calls (deadline descending). */
export const getAdminCinemaOpenCalls = () =>
  apiGet<AdminCinemaOpenCall[]>(`${ADMIN_PATH}/open-calls`);

/** POST /admin/cinema/open-calls (201, a draft). */
export const createAdminCinemaOpenCall = (body: CinemaOpenCallBody) =>
  apiPost<AdminCinemaOpenCall>(`${ADMIN_PATH}/open-calls`, body);

/** PATCH /admin/cinema/open-calls/:id */
export const updateAdminCinemaOpenCall = (
  openCallId: string,
  body: CinemaOpenCallBody,
) => apiPatch<AdminCinemaOpenCall>(openCallPath(openCallId), body);

/** POST /admin/cinema/open-calls/:id/publish */
export const publishAdminCinemaOpenCall = (openCallId: string) =>
  apiPost<AdminCinemaOpenCall>(`${openCallPath(openCallId)}/publish`);

/** POST /admin/cinema/open-calls/:id/unpublish (submissions that name it stay). */
export const unpublishAdminCinemaOpenCall = (openCallId: string) =>
  apiPost<AdminCinemaOpenCall>(`${openCallPath(openCallId)}/unpublish`);

/** DELETE /admin/cinema/open-calls/:id (drafts only, 204). */
export const deleteAdminCinemaOpenCall = (openCallId: string) =>
  apiDelete<void>(openCallPath(openCallId));
