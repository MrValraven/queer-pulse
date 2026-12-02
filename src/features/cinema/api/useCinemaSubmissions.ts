import { useSyncExternalStore } from "react";
import {
  useMutation,
  useQuery,
  useQueryClient,
  type QueryClient,
  type UseMutationResult,
  type UseQueryResult,
} from "@tanstack/react-query";
import { useDemoMode } from "../../../app/providers/DemoModeProvider";
import {
  NO_CINEMA_SUBMISSION_VIDEO,
  type CinemaSubmissionMine,
  type CinemaTerms,
  type CreateCinemaSubmissionBody,
} from "./cinema.types";
import {
  createCinemaSubmission,
  getCinemaSubmissionTerms,
  getMyCinemaSubmissions,
  setCinemaSubmissionScreener,
  withdrawCinemaSubmission,
} from "./cinema.api";
import { cinemaSubmissionPollMs } from "../upload/cinemaSubmissionPolling";
import {
  finishedCinemaSubmissionUploadIds,
  subscribeCinemaSubmissionUploads,
} from "../upload/cinemaSubmissionUploads";
import {
  DEMO_CINEMA_OPEN_CALLS,
  DEMO_CINEMA_SUBMISSIONS,
  DEMO_CINEMA_TERMS,
} from "./cinemaDemo.data";
import {
  INLINE_ERROR_READ_META,
  cinemaQueryKeys,
  demoNotFound,
  retryUnlessNotFound,
} from "./cinemaQueryKeys";

// The wizard and the submissions list show the failure's named cause next to
// the action, so the global toast stays off.
const SILENT = { silentError: true } as const;

/**
 * The current screening terms (GET /cinema/submissions/terms). Always stale,
 * so the review step reads the version the server holds right now and a 409
 * `cinema_terms_version_outdated` is rare. Demo answers the fixture.
 */
export function useCinemaSubmissionTerms(): UseQueryResult<CinemaTerms> {
  const { demoMode } = useDemoMode();
  return useQuery({
    queryKey: cinemaQueryKeys.terms(demoMode),
    queryFn: ({ signal }) =>
      demoMode
        ? Promise.resolve(DEMO_CINEMA_TERMS)
        : getCinemaSubmissionTerms(signal),
    staleTime: 0,
    retry: retryUnlessNotFound,
    meta: INLINE_ERROR_READ_META,
  });
}

/**
 * The member's own submissions, newest first (GET /cinema/submissions/mine).
 * Demo keeps what the mutations wrote to the cache, so it never goes stale.
 * Live reads it again every 15 seconds while a film file is processing, or
 * while a file this tab finished sending still waits for the provider
 * (`cinemaSubmissionPollMs`); demo never polls.
 */
export function useMyCinemaSubmissions(): UseQueryResult<
  CinemaSubmissionMine[]
> {
  const { demoMode } = useDemoMode();
  const finishedUploadIds = useSyncExternalStore(
    subscribeCinemaSubmissionUploads,
    finishedCinemaSubmissionUploadIds,
  );
  return useQuery({
    queryKey: cinemaQueryKeys.submissionsMine(demoMode),
    queryFn: ({ signal }) =>
      demoMode
        ? Promise.resolve(DEMO_CINEMA_SUBMISSIONS)
        : getMyCinemaSubmissions(signal),
    staleTime: demoMode ? Infinity : undefined,
    refetchInterval: demoMode
      ? false
      : (query) => cinemaSubmissionPollMs(query.state.data, finishedUploadIds),
    retry: retryUnlessNotFound,
    meta: INLINE_ERROR_READ_META,
  });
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
 * Sends the wizard's answers (POST /cinema/submissions). The success row goes
 * to the top of the cached list; a list that was never read stays unread so
 * the first read fetches all of it (demo seeds it from the fixtures). Demo
 * fabricates a `received` row and sends nothing.
 */
export function useCreateCinemaSubmission(): UseMutationResult<
  CinemaSubmissionMine,
  Error,
  CreateCinemaSubmissionBody
> {
  const { demoMode } = useDemoMode();
  const queryClient = useQueryClient();
  return useMutation<CinemaSubmissionMine, Error, CreateCinemaSubmissionBody>({
    meta: SILENT,
    mutationFn: (body) =>
      demoMode
        ? Promise.resolve(demoSubmissionOf(body))
        : createCinemaSubmission(body),
    onSuccess: (created) => {
      queryClient.setQueryData<CinemaSubmissionMine[]>(
        cinemaQueryKeys.submissionsMine(demoMode),
        (current) => {
          if (current) return [created, ...current];
          // Demo never fetches, so an unread list starts from the fixtures.
          return demoMode ? [created, ...DEMO_CINEMA_SUBMISSIONS] : current;
        },
      );
    },
  });
}

/** The submission a demo withdraw acts on: the cached row, else the fixture's. */
function demoSubmissionById(
  queryClient: QueryClient,
  id: string,
): CinemaSubmissionMine {
  const cachedRows = queryClient.getQueryData<CinemaSubmissionMine[]>(
    cinemaQueryKeys.submissionsMine(true),
  );
  const row = (cachedRows ?? DEMO_CINEMA_SUBMISSIONS).find(
    (candidate) => candidate.id === id,
  );
  if (!row) throw demoNotFound("cinema_submission_not_found");
  return row;
}

/**
 * Withdraws one submission (POST /cinema/submissions/:id/withdraw). An accepted
 * submission's film comes down in the same transaction, so every cache that can
 * hold that film is invalidated: the hub, browse, single titles and made here.
 */
export function useWithdrawCinemaSubmission(): UseMutationResult<
  CinemaSubmissionMine,
  Error,
  string
> {
  const { demoMode } = useDemoMode();
  const queryClient = useQueryClient();
  return useMutation<CinemaSubmissionMine, Error, string>({
    meta: SILENT,
    mutationFn: (id) =>
      demoMode
        ? Promise.resolve({
            ...demoSubmissionById(queryClient, id),
            status: "withdrawn" as const,
          })
        : withdrawCinemaSubmission(id),
    onSuccess: (withdrawn) => {
      queryClient.setQueryData<CinemaSubmissionMine[]>(
        cinemaQueryKeys.submissionsMine(demoMode),
        (current) =>
          current?.map((row) => (row.id === withdrawn.id ? withdrawn : row)),
      );
      void queryClient.invalidateQueries({
        queryKey: cinemaQueryKeys.home(demoMode),
      });
      void queryClient.invalidateQueries({ queryKey: ["cinema", "titles"] });
      void queryClient.invalidateQueries({
        queryKey: cinemaQueryKeys.titlePrefix,
      });
      void queryClient.invalidateQueries({
        queryKey: cinemaQueryKeys.madeHere(demoMode),
      });
    },
  });
}

/**
 * Sets or replaces a submission's screener link
 * (PATCH /cinema/submissions/:id/screener). The answered row replaces the
 * cached one. The submit page and the submissions list show a refusal's named
 * cause next to the field, so the global toast stays off. Demo marks the
 * cached row as having a link and sends nothing.
 */
export function useSetCinemaSubmissionScreener(): UseMutationResult<
  CinemaSubmissionMine,
  Error,
  { submissionId: string; screenerUrl: string }
> {
  const { demoMode } = useDemoMode();
  const queryClient = useQueryClient();
  return useMutation<
    CinemaSubmissionMine,
    Error,
    { submissionId: string; screenerUrl: string }
  >({
    meta: SILENT,
    mutationFn: ({ submissionId, screenerUrl }) =>
      demoMode
        ? Promise.resolve({
            ...demoSubmissionById(queryClient, submissionId),
            hasScreenerLink: true,
          })
        : setCinemaSubmissionScreener(submissionId, { screenerUrl }),
    onSuccess: (updated) => {
      const replaceRow = (row: CinemaSubmissionMine) =>
        row.id === updated.id ? updated : row;
      queryClient.setQueryData<CinemaSubmissionMine[]>(
        cinemaQueryKeys.submissionsMine(demoMode),
        (current) => {
          if (current) return current.map(replaceRow);
          // Demo never fetches, so an unread list starts from the fixtures.
          return demoMode ? DEMO_CINEMA_SUBMISSIONS.map(replaceRow) : current;
        },
      );
    },
  });
}
