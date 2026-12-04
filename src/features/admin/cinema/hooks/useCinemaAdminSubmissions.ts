import {
  keepPreviousData,
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";
import type {
  AcceptCinemaSubmissionBody,
  AdminCinemaSubmission,
  AdminCinemaSubmissionRow,
  AdminCinemaSubmissionsQuery,
  DeclineCinemaSubmissionBody,
  Paginated,
  SetCinemaSubmissionStatusBody,
} from "../../../cinema/api/cinema.types";
import { isCinemaErrorCode } from "../../../cinema/cinemaErrors.data";
import { useCinemaAdminWorkspace } from "../source/useCinemaAdminWorkspace";

/** Every console mutation shows its own line, so the global toast stays quiet.
 *  None of these mutations sets `logLabel` or `logContext`: the screener URL
 *  and notes in a submission never reach a log. */
const SILENT_META = { silentError: true } as const;

/** One page of the staff submissions list. The previous page stays on screen
 *  while the next one loads, so changing the status filter does not blank it. */
export function useCinemaAdminSubmissions(query: AdminCinemaSubmissionsQuery) {
  const { source, keys, storeStaleTimeMs } = useCinemaAdminWorkspace();
  return useQuery<Paginated<AdminCinemaSubmissionRow>>({
    queryKey: keys.submissions(query),
    placeholderData: keepPreviousData,
    staleTime: storeStaleTimeMs,
    queryFn: () => source.readSubmissions(query),
  });
}

/** One submission in full, read when the sheet opens (`null` reads nothing). */
export function useCinemaAdminSubmission(submissionId: string | null) {
  const { source, keys, storeStaleTimeMs } = useCinemaAdminWorkspace();
  return useQuery<AdminCinemaSubmission>({
    queryKey: keys.submission(submissionId ?? ""),
    enabled: submissionId !== null,
    staleTime: storeStaleTimeMs,
    queryFn: async () => {
      if (submissionId === null)
        throw new Error("No submission is open, so there is nothing to read.");
      return source.readSubmission(submissionId);
    },
  });
}

/** What a decision changes elsewhere: the written submission, every list page
 *  and filter (the row's status moved), and the received count on the tab. */
function useSubmissionSync() {
  const { source, keys } = useCinemaAdminWorkspace();
  const queryClient = useQueryClient();
  const refreshLists = () => {
    void queryClient.invalidateQueries({
      queryKey: keys.submissionsAll(),
    });
    void queryClient.invalidateQueries({
      queryKey: keys.counts(),
    });
  };
  const writeSubmission = (submission: AdminCinemaSubmission) => {
    queryClient.setQueryData(keys.submission(submission.id), submission);
    refreshLists();
  };
  /** Another console already decided it: read it again so the sheet shows the
   *  status it really has, and the refusal still reaches the caller. */
  const readAgainWhenDecided = (error: unknown, submissionId: string) => {
    if (!isCinemaErrorCode(error, "cinema_submission_not_open")) return;
    void queryClient.invalidateQueries({
      queryKey: keys.submission(submissionId),
    });
    refreshLists();
  };
  return { source, keys, queryClient, writeSubmission, readAgainWhenDecided };
}

export interface SetCinemaAdminSubmissionStatusVariables {
  submissionId: string;
  status: SetCinemaSubmissionStatusBody["status"];
}

/** POST /admin/cinema/submissions/:id/status: received or in review. */
export function useSetCinemaAdminSubmissionStatus() {
  const { source, writeSubmission, readAgainWhenDecided } = useSubmissionSync();
  return useMutation<
    AdminCinemaSubmission,
    unknown,
    SetCinemaAdminSubmissionStatusVariables
  >({
    meta: SILENT_META,
    mutationFn: ({ submissionId, status }) =>
      source.setSubmissionStatus(submissionId, { status }),
    onSuccess: (submission) => {
      writeSubmission(submission);
    },
    onError: (error, { submissionId }) => {
      readAgainWhenDecided(error, submissionId);
    },
  });
}

export interface AcceptCinemaAdminSubmissionVariables {
  submissionId: string;
  body: AcceptCinemaSubmissionBody;
}

/** POST /admin/cinema/submissions/:id/accept. With `createDraftTitle` the
 *  server also creates a draft film, so the film list reads again. */
export function useAcceptCinemaAdminSubmission() {
  const { source, keys, queryClient, writeSubmission, readAgainWhenDecided } =
    useSubmissionSync();
  return useMutation<
    AdminCinemaSubmission,
    unknown,
    AcceptCinemaAdminSubmissionVariables
  >({
    meta: SILENT_META,
    mutationFn: ({ submissionId, body }) =>
      source.acceptSubmission(submissionId, body),
    onSuccess: (submission, { body }) => {
      writeSubmission(submission);
      if (body.createDraftTitle)
        void queryClient.invalidateQueries({
          queryKey: keys.titlesAll(),
        });
    },
    onError: (error, { submissionId }) => {
      readAgainWhenDecided(error, submissionId);
    },
  });
}

export interface DeclineCinemaAdminSubmissionVariables {
  submissionId: string;
  body: DeclineCinemaSubmissionBody;
}

/** POST /admin/cinema/submissions/:id/decline: the note reaches the submitter. */
export function useDeclineCinemaAdminSubmission() {
  const { source, writeSubmission, readAgainWhenDecided } = useSubmissionSync();
  return useMutation<
    AdminCinemaSubmission,
    unknown,
    DeclineCinemaAdminSubmissionVariables
  >({
    meta: SILENT_META,
    mutationFn: ({ submissionId, body }) =>
      source.declineSubmission(submissionId, body),
    onSuccess: (submission) => {
      writeSubmission(submission);
    },
    onError: (error, { submissionId }) => {
      readAgainWhenDecided(error, submissionId);
    },
  });
}
