import {
  keepPreviousData,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";
import { useDemoMode } from "../../../../app/providers/DemoModeProvider";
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
import {
  acceptAdminCinemaSubmission,
  declineAdminCinemaSubmission,
  getAdminCinemaSubmission,
  getAdminCinemaSubmissions,
  setAdminCinemaSubmissionStatus,
} from "../../api/cinemaAdminSubmissions.api";
import { cinemaAdminKeys } from "../../api/cinemaAdmin.keys";
import { useDemoAwareMutation } from "../../api/demoAwareMutation";

const loadDemo = () => import("../demo/cinemaAdminDemoQueues");

/** Every console mutation shows its own line, so the global toast stays quiet.
 *  None of these mutations sets `logLabel` or `logContext`: the screener URL
 *  and notes in a submission never reach a log. */
const SILENT_META = { silentError: true } as const;

/** One page of the staff submissions list. The previous page stays on screen
 *  while the next one loads, so changing the status filter does not blank it. */
export function useCinemaAdminSubmissions(query: AdminCinemaSubmissionsQuery) {
  const { demoMode } = useDemoMode();
  return useQuery<Paginated<AdminCinemaSubmissionRow>>({
    queryKey: cinemaAdminKeys.submissions(demoMode, query),
    placeholderData: keepPreviousData,
    staleTime: demoMode ? Number.POSITIVE_INFINITY : 30_000,
    queryFn: async () =>
      demoMode
        ? (await loadDemo()).demoGetAdminCinemaSubmissions(query)
        : getAdminCinemaSubmissions(query),
  });
}

/** One submission in full, read when the sheet opens (`null` reads nothing). */
export function useCinemaAdminSubmission(submissionId: string | null) {
  const { demoMode } = useDemoMode();
  return useQuery<AdminCinemaSubmission>({
    queryKey: cinemaAdminKeys.submission(demoMode, submissionId ?? ""),
    enabled: submissionId !== null,
    staleTime: demoMode ? Number.POSITIVE_INFINITY : 30_000,
    queryFn: async () => {
      if (submissionId === null)
        throw new Error("No submission is open, so there is nothing to read.");
      return demoMode
        ? (await loadDemo()).demoGetAdminCinemaSubmission(submissionId)
        : getAdminCinemaSubmission(submissionId);
    },
  });
}

/** What a decision changes elsewhere: the written submission, every list page
 *  and filter (the row's status moved), and the received count on the tab. */
function useSubmissionSync() {
  const { demoMode } = useDemoMode();
  const queryClient = useQueryClient();
  const refreshLists = () => {
    void queryClient.invalidateQueries({
      queryKey: cinemaAdminKeys.submissionsAll(demoMode),
    });
    void queryClient.invalidateQueries({
      queryKey: cinemaAdminKeys.counts(demoMode),
    });
  };
  const writeSubmission = (submission: AdminCinemaSubmission) => {
    queryClient.setQueryData(
      cinemaAdminKeys.submission(demoMode, submission.id),
      submission,
    );
    refreshLists();
  };
  /** Another console already decided it: read it again so the sheet shows the
   *  status it really has, and the refusal still reaches the caller. */
  const readAgainWhenDecided = (error: unknown, submissionId: string) => {
    if (!isCinemaErrorCode(error, "cinema_submission_not_open")) return;
    void queryClient.invalidateQueries({
      queryKey: cinemaAdminKeys.submission(demoMode, submissionId),
    });
    refreshLists();
  };
  return { demoMode, queryClient, writeSubmission, readAgainWhenDecided };
}

export interface SetCinemaAdminSubmissionStatusVariables {
  submissionId: string;
  status: SetCinemaSubmissionStatusBody["status"];
}

/** POST /admin/cinema/submissions/:id/status: received or in review. */
export function useSetCinemaAdminSubmissionStatus() {
  const { demoMode, writeSubmission, readAgainWhenDecided } =
    useSubmissionSync();
  return useDemoAwareMutation<
    AdminCinemaSubmission,
    unknown,
    SetCinemaAdminSubmissionStatusVariables
  >({
    demoMode,
    demoLatencyMs: 0,
    meta: SILENT_META,
    demoResult: async ({ submissionId, status }) =>
      (await loadDemo()).demoSetAdminCinemaSubmissionStatus(submissionId, {
        status,
      }),
    live: ({ submissionId, status }) =>
      setAdminCinemaSubmissionStatus(submissionId, { status }),
    onSuccess: (submission) => writeSubmission(submission),
    onError: (error, { submissionId }) =>
      readAgainWhenDecided(error, submissionId),
  });
}

export interface AcceptCinemaAdminSubmissionVariables {
  submissionId: string;
  body: AcceptCinemaSubmissionBody;
}

/** POST /admin/cinema/submissions/:id/accept. With `createDraftTitle` the
 *  server also creates a draft film, so the film list reads again. */
export function useAcceptCinemaAdminSubmission() {
  const { demoMode, queryClient, writeSubmission, readAgainWhenDecided } =
    useSubmissionSync();
  return useDemoAwareMutation<
    AdminCinemaSubmission,
    unknown,
    AcceptCinemaAdminSubmissionVariables
  >({
    demoMode,
    demoLatencyMs: 0,
    meta: SILENT_META,
    demoResult: async ({ submissionId, body }) =>
      (await loadDemo()).demoAcceptAdminCinemaSubmission(submissionId, body),
    live: ({ submissionId, body }) =>
      acceptAdminCinemaSubmission(submissionId, body),
    onSuccess: (submission, { body }) => {
      writeSubmission(submission);
      if (body.createDraftTitle)
        void queryClient.invalidateQueries({
          queryKey: cinemaAdminKeys.titlesAll(demoMode),
        });
    },
    onError: (error, { submissionId }) =>
      readAgainWhenDecided(error, submissionId),
  });
}

export interface DeclineCinemaAdminSubmissionVariables {
  submissionId: string;
  body: DeclineCinemaSubmissionBody;
}

/** POST /admin/cinema/submissions/:id/decline: the note reaches the submitter. */
export function useDeclineCinemaAdminSubmission() {
  const { demoMode, writeSubmission, readAgainWhenDecided } =
    useSubmissionSync();
  return useDemoAwareMutation<
    AdminCinemaSubmission,
    unknown,
    DeclineCinemaAdminSubmissionVariables
  >({
    demoMode,
    demoLatencyMs: 0,
    meta: SILENT_META,
    demoResult: async ({ submissionId, body }) =>
      (await loadDemo()).demoDeclineAdminCinemaSubmission(submissionId, body),
    live: ({ submissionId, body }) =>
      declineAdminCinemaSubmission(submissionId, body),
    onSuccess: (submission) => writeSubmission(submission),
    onError: (error, { submissionId }) =>
      readAgainWhenDecided(error, submissionId),
  });
}
