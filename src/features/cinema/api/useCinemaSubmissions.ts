import { useSyncExternalStore } from "react";
import {
  useMutation,
  useQuery,
  useQueryClient,
  type UseMutationResult,
  type UseQueryResult,
} from "@tanstack/react-query";
import type {
  CinemaSubmissionMine,
  CinemaTerms,
  CreateCinemaSubmissionBody,
} from "./cinema.types";
import { cinemaSubmissionPollMs } from "../upload/cinemaSubmissionPolling";
import {
  finishedCinemaSubmissionUploadIds,
  subscribeCinemaSubmissionUploads,
} from "../upload/cinemaSubmissionUploads";
import {
  INLINE_ERROR_READ_META,
  cinemaKeysFor,
  retryUnlessNotFound,
} from "./cinemaQueryKeys";
import { useCinemaSource } from "./useCinemaSource";

// The wizard and the submissions list show the failure's named cause next to
// the action, so the global toast stays off.
const SILENT = { silentError: true } as const;

/**
 * The current screening terms (GET /cinema/submissions/terms). Always stale,
 * so the review step reads the version the server holds right now and a 409
 * `cinema_terms_version_outdated` is rare. The demo adapter answers the
 * fixture.
 */
export function useCinemaSubmissionTerms(): UseQueryResult<CinemaTerms> {
  const source = useCinemaSource();
  const keys = cinemaKeysFor(source.scope);
  return useQuery({
    queryKey: keys.terms(),
    queryFn: ({ signal }) => source.readSubmissionTerms(signal),
    staleTime: 0,
    retry: retryUnlessNotFound,
    meta: INLINE_ERROR_READ_META,
  });
}

/**
 * The member's own submissions, newest first (GET /cinema/submissions/mine).
 * A source that is not server kept (`capabilities.isServerKept`) holds what
 * the mutations wrote to the cache, so the list never goes stale and never
 * polls. A server-kept list reads again every 15 seconds while a film file is
 * processing, or while a file this tab finished sending still waits for the
 * provider (`cinemaSubmissionPollMs`).
 */
export function useMyCinemaSubmissions(): UseQueryResult<
  CinemaSubmissionMine[]
> {
  const source = useCinemaSource();
  const keys = cinemaKeysFor(source.scope);
  const isServerKept = source.capabilities.isServerKept;
  const finishedUploadIds = useSyncExternalStore(
    subscribeCinemaSubmissionUploads,
    finishedCinemaSubmissionUploadIds,
  );
  return useQuery({
    queryKey: keys.submissionsMine(),
    queryFn: ({ signal }) => source.readMySubmissions(signal),
    staleTime: isServerKept ? undefined : Infinity,
    refetchInterval: isServerKept
      ? (query) => cinemaSubmissionPollMs(query.state.data, finishedUploadIds)
      : false,
    retry: retryUnlessNotFound,
    meta: INLINE_ERROR_READ_META,
  });
}

/**
 * Sends the wizard's answers (POST /cinema/submissions). The success row goes
 * to the top of the cached list. A list that was never read takes the
 * adapter's `submissionsBeforeFirstRead`: live leaves it unread so the first
 * read fetches all of it, and the demo adapter seeds it from the fixtures.
 * The demo adapter fabricates a `received` row and sends nothing.
 */
export function useCreateCinemaSubmission(): UseMutationResult<
  CinemaSubmissionMine,
  Error,
  CreateCinemaSubmissionBody
> {
  const source = useCinemaSource();
  const keys = cinemaKeysFor(source.scope);
  const queryClient = useQueryClient();
  return useMutation<CinemaSubmissionMine, Error, CreateCinemaSubmissionBody>({
    meta: SILENT,
    mutationFn: (body) => source.createSubmission(body),
    onSuccess: (created) => {
      queryClient.setQueryData<CinemaSubmissionMine[]>(
        keys.submissionsMine(),
        (current) => {
          if (current) return [created, ...current];
          const seedRows = source.submissionsBeforeFirstRead();
          return seedRows ? [created, ...seedRows] : current;
        },
      );
    },
  });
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
  const source = useCinemaSource();
  const keys = cinemaKeysFor(source.scope);
  const queryClient = useQueryClient();
  return useMutation<CinemaSubmissionMine, Error, string>({
    meta: SILENT,
    mutationFn: (id) => source.withdrawSubmission(id),
    onSuccess: (withdrawn) => {
      queryClient.setQueryData<CinemaSubmissionMine[]>(
        keys.submissionsMine(),
        (current) =>
          current?.map((row) => (row.id === withdrawn.id ? withdrawn : row)),
      );
      void queryClient.invalidateQueries({ queryKey: keys.home() });
      void queryClient.invalidateQueries({ queryKey: ["cinema", "titles"] });
      void queryClient.invalidateQueries({ queryKey: keys.titlePrefix });
      void queryClient.invalidateQueries({ queryKey: keys.madeHere() });
    },
  });
}

/**
 * Sets or replaces a submission's screener link
 * (PATCH /cinema/submissions/:id/screener). The answered row replaces the
 * cached one. The submit page and the submissions list show a refusal's named
 * cause next to the field, so the global toast stays off. The demo adapter
 * marks the cached row as having a link and sends nothing. A list that was
 * never read takes the adapter's `submissionsBeforeFirstRead`.
 */
export function useSetCinemaSubmissionScreener(): UseMutationResult<
  CinemaSubmissionMine,
  Error,
  { submissionId: string; screenerUrl: string }
> {
  const source = useCinemaSource();
  const keys = cinemaKeysFor(source.scope);
  const queryClient = useQueryClient();
  return useMutation<
    CinemaSubmissionMine,
    Error,
    { submissionId: string; screenerUrl: string }
  >({
    meta: SILENT,
    mutationFn: ({ submissionId, screenerUrl }) =>
      source.setSubmissionScreener(submissionId, screenerUrl),
    onSuccess: (updated) => {
      const replaceRow = (row: CinemaSubmissionMine) =>
        row.id === updated.id ? updated : row;
      queryClient.setQueryData<CinemaSubmissionMine[]>(
        keys.submissionsMine(),
        (current) => {
          if (current) return current.map(replaceRow);
          const seedRows = source.submissionsBeforeFirstRead();
          return seedRows ? seedRows.map(replaceRow) : current;
        },
      );
    },
  });
}
