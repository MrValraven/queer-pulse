import { useMutation, type UseMutationResult } from "@tanstack/react-query";
import type { CinemaPlaybackSession } from "../../../cinema/api/cinema.types";
import { useCinemaAdminWorkspace } from "../source/useCinemaAdminWorkspace";

/** A staff playback session of a submission's uploaded file (`isPreview: true`:
 *  no progress, no view). The session is signed and short lived, so it is never
 *  written to the cache and the mutation result is dropped at once. Nothing
 *  here logs the submission. */
export function useCinemaAdminSubmissionPlayback(
  submissionId: string,
): UseMutationResult<CinemaPlaybackSession, unknown, void> {
  const { source } = useCinemaAdminWorkspace();
  return useMutation<CinemaPlaybackSession, unknown, void>({
    gcTime: 0,
    meta: { silentError: true },
    mutationFn: () => source.createSubmissionPlayback(submissionId),
  });
}
