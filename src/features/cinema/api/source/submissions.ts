import type { QueryClient } from "@tanstack/react-query";
import {
  createCinemaSubmission,
  getCinemaSubmissionTerms,
  getMyCinemaSubmissions,
  setCinemaSubmissionScreener,
  withdrawCinemaSubmission,
} from "../cinema.api";
import {
  NO_CINEMA_SUBMISSION_VIDEO,
  type CinemaSubmissionMine,
  type CreateCinemaSubmissionBody,
} from "../cinema.types";
import {
  DEMO_CINEMA_OPEN_CALLS,
  DEMO_CINEMA_SUBMISSIONS,
  DEMO_CINEMA_TERMS,
} from "../cinemaDemo.data";
import { cinemaQueryKeys, demoNotFound } from "../cinemaQueryKeys";
import type { CinemaSourceEnv, CinemaSubmissionsPort } from "../cinemaSource";

/**
 * Live: each call reaches its Cinema endpoint. A write lands on an unread
 * list as nothing, so the first read fetches all of it.
 */
export function httpCinemaSubmissions(
  _env: CinemaSourceEnv,
): CinemaSubmissionsPort {
  return {
    readSubmissionTerms: (signal) => getCinemaSubmissionTerms(signal),
    readMySubmissions: (signal) => getMyCinemaSubmissions(signal),
    createSubmission: (body) => createCinemaSubmission(body),
    withdrawSubmission: (id) => withdrawCinemaSubmission(id),
    setSubmissionScreener: (submissionId, screenerUrl) =>
      setCinemaSubmissionScreener(submissionId, { screenerUrl }),
    submissionsBeforeFirstRead: () => undefined,
  };
}

/** The row a demo submit shows: status `received`, the call named by the body. */
function demoSubmissionOf(
  body: CreateCinemaSubmissionBody,
): CinemaSubmissionMine {
  const openCall = DEMO_CINEMA_OPEN_CALLS.find(
    (call) => call.id === body.openCallId,
  );
  return {
    id: `demo-${Date.now()}`,
    status: "received",
    title: body.title,
    format: body.format,
    posterUrl: null,
    openCall: openCall
      ? { id: openCall.id, slug: openCall.slug, title: openCall.title }
      : null,
    persona: null,
    createdAt: new Date().toISOString(),
    decidedAt: null,
    decisionNote: null,
    video: {
      ...NO_CINEMA_SUBMISSION_VIDEO,
      status: body.filmDelivery === "upload" ? "awaiting_upload" : "none",
    },
    hasScreenerLink: Boolean(body.screenerUrl),
  };
}

/**
 * The submission a demo write acts on: the cached row, else the fixture's.
 * An unknown id rejects with the API's 404 (`cinema_submission_not_found`).
 */
function demoSubmissionById(
  queryClient: QueryClient,
  id: string,
): Promise<CinemaSubmissionMine> {
  const cachedRows = queryClient.getQueryData<CinemaSubmissionMine[]>(
    cinemaQueryKeys.submissionsMine(true),
  );
  const row = (cachedRows ?? DEMO_CINEMA_SUBMISSIONS).find(
    (candidate) => candidate.id === id,
  );
  return row
    ? Promise.resolve(row)
    : Promise.reject(demoNotFound("cinema_submission_not_found"));
}

/**
 * Demo: terms and the list answer the fixtures, a submit fabricates a
 * `received` row, and withdraw and screener writes change the row the cache
 * or the fixtures hold. Nothing leaves the page. Demo never fetches, so a
 * write on an unread list lands on the fixtures.
 */
export function demoCinemaSubmissions(
  env: CinemaSourceEnv,
): CinemaSubmissionsPort {
  return {
    readSubmissionTerms: () => Promise.resolve(DEMO_CINEMA_TERMS),
    readMySubmissions: () => Promise.resolve(DEMO_CINEMA_SUBMISSIONS),
    createSubmission: (body) => Promise.resolve(demoSubmissionOf(body)),
    withdrawSubmission: (id) =>
      demoSubmissionById(env.queryClient, id).then((row) => ({
        ...row,
        status: "withdrawn" as const,
      })),
    setSubmissionScreener: (submissionId) =>
      demoSubmissionById(env.queryClient, submissionId).then((row) => ({
        ...row,
        hasScreenerLink: true,
      })),
    submissionsBeforeFirstRead: () => DEMO_CINEMA_SUBMISSIONS,
  };
}
