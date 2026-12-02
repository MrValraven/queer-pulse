import { apiGet, apiPost } from "../../../shared/api/client";
import type {
  AcceptCinemaSubmissionBody,
  AdminCinemaSubmission,
  AdminCinemaSubmissionRow,
  AdminCinemaSubmissionsQuery,
  CinemaPlaybackSession,
  DeclineCinemaSubmissionBody,
  Paginated,
  SetCinemaSubmissionStatusBody,
} from "../../cinema/api/cinema.types";

// Staff submissions (contract 4.8). Screener URLs and notes travel in these
// bodies and responses only; they never reach a log, metric or breadcrumb.

const SUBMISSIONS_PATH = "/admin/cinema/submissions";
const submissionPath = (submissionId: string) =>
  `${SUBMISSIONS_PATH}/${encodeURIComponent(submissionId)}`;

/** GET /admin/cinema/submissions. `status` is omitted when null (every status). */
export function getAdminCinemaSubmissions(
  query: AdminCinemaSubmissionsQuery,
): Promise<Paginated<AdminCinemaSubmissionRow>> {
  const params = new URLSearchParams();
  if (query.status !== null) params.set("status", query.status);
  params.set("page", String(query.page));
  return apiGet<Paginated<AdminCinemaSubmissionRow>>(
    `${SUBMISSIONS_PATH}?${params.toString()}`,
  );
}

/** GET /admin/cinema/submissions/:id */
export const getAdminCinemaSubmission = (submissionId: string) =>
  apiGet<AdminCinemaSubmission>(submissionPath(submissionId));

/** POST /admin/cinema/submissions/:id/status */
export const setAdminCinemaSubmissionStatus = (
  submissionId: string,
  body: SetCinemaSubmissionStatusBody,
) =>
  apiPost<AdminCinemaSubmission>(
    `${submissionPath(submissionId)}/status`,
    body,
  );

/** POST /admin/cinema/submissions/:id/accept */
export const acceptAdminCinemaSubmission = (
  submissionId: string,
  body: AcceptCinemaSubmissionBody,
) =>
  apiPost<AdminCinemaSubmission>(
    `${submissionPath(submissionId)}/accept`,
    body,
  );

/** POST /admin/cinema/submissions/:id/decline */
export const declineAdminCinemaSubmission = (
  submissionId: string,
  body: DeclineCinemaSubmissionBody,
) =>
  apiPost<AdminCinemaSubmission>(
    `${submissionPath(submissionId)}/decline`,
    body,
  );

/** POST /admin/cinema/submissions/:id/playback: a staff playback session of the
 *  submission's uploaded file (`isPreview: true`: no progress, no view). The
 *  body is empty; the session is signed and short lived. */
export const createAdminCinemaSubmissionPlayback = (submissionId: string) =>
  apiPost<CinemaPlaybackSession>(`${submissionPath(submissionId)}/playback`);
