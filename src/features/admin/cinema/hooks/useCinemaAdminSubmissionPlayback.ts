import { useMutation, type UseMutationResult } from "@tanstack/react-query";
import { useDemoMode } from "../../../../app/providers/DemoModeProvider";
import type { CinemaPlaybackSession } from "../../../cinema/api/cinema.types";
import { createAdminCinemaSubmissionPlayback } from "../../api/cinemaAdminSubmissions.api";

/** A staff playback session of a submission's uploaded file (`isPreview: true`:
 *  no progress, no view). The session is signed and short lived, so it is never
 *  written to the cache and the mutation result is dropped at once. Nothing
 *  here logs the submission. */
export function useCinemaAdminSubmissionPlayback(
  submissionId: string,
): UseMutationResult<CinemaPlaybackSession, unknown, void> {
  const { demoMode } = useDemoMode();
  return useMutation<CinemaPlaybackSession, unknown, void>({
    gcTime: 0,
    meta: { silentError: true },
    mutationFn: async () =>
      demoMode
        ? (
            await import("../demo/cinemaAdminDemoQueues")
          ).demoCreateAdminCinemaSubmissionPlayback(submissionId)
        : createAdminCinemaSubmissionPlayback(submissionId),
  });
}
