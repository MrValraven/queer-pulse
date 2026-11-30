import {
  useMutation,
  useQuery,
  useQueryClient,
  type QueryClient,
  type UseMutationResult,
  type UseQueryResult,
} from "@tanstack/react-query";
import { useDemoMode } from "../../../app/providers/DemoModeProvider";
import type {
  CinemaSubmissionMine,
  CinemaTerms,
  CreateCinemaSubmissionBody,
} from "./cinema.types";
import {
  createCinemaSubmission,
  getCinemaSubmissionTerms,
  getMyCinemaSubmissions,
  withdrawCinemaSubmission,
} from "./cinema.api";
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
 */
export function useMyCinemaSubmissions(): UseQueryResult<
  CinemaSubmissionMine[]
> {
  const { demoMode } = useDemoMode();
  return useQuery({
    queryKey: cinemaQueryKeys.submissionsMine(demoMode),
    queryFn: ({ signal }) =>
      demoMode
        ? Promise.resolve(DEMO_CINEMA_SUBMISSIONS)
        : getMyCinemaSubmissions(signal),
    staleTime: demoMode ? Infinity : undefined,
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
