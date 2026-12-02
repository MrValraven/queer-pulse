import { useCallback, useSyncExternalStore } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { useDemoMode } from "../../../app/providers/DemoModeProvider";
import type { CinemaSubmissionMine } from "../api/cinema.types";
import { cinemaQueryKeys } from "../api/cinemaQueryKeys";
import {
  readCinemaSubmissionUpload,
  startCinemaSubmissionUpload,
  subscribeCinemaSubmissionUploads,
  type CinemaSubmissionUploadSettledPhase,
  type CinemaSubmissionUploadState,
} from "./cinemaSubmissionUploads";

/** What a demo row's film file reads once the demo upload finishes. */
const DEMO_READY_VIDEO: CinemaSubmissionMine["video"] = {
  status: "ready",
  failureReason: null,
  durationSeconds: 5400,
  hasMovedToFilm: false,
};

/** The submission's upload in this tab, or `null` when none was started. */
export function useCinemaSubmissionUpload(
  submissionId: string,
): CinemaSubmissionUploadState | null {
  return useSyncExternalStore(subscribeCinemaSubmissionUploads, () =>
    readCinemaSubmissionUpload(submissionId),
  );
}

/**
 * Starts a submission's film file upload. Once it finishes or fails, live
 * reads the member's submissions again so the row shows where the file
 * stands. Demo has nothing to read, so a finished demo upload writes the
 * cached row's film file as ready.
 */
export function useStartCinemaSubmissionUpload(): (
  submissionId: string,
  file: File,
) => void {
  const { demoMode } = useDemoMode();
  const queryClient = useQueryClient();
  return useCallback(
    (submissionId: string, file: File) => {
      const listKey = cinemaQueryKeys.submissionsMine(demoMode);
      const onSettled = (phase: CinemaSubmissionUploadSettledPhase) => {
        if (!demoMode) {
          void queryClient.invalidateQueries({ queryKey: listKey });
          return;
        }
        if (phase !== "finished") return;
        queryClient.setQueryData<CinemaSubmissionMine[]>(listKey, (current) =>
          current?.map((row) =>
            row.id === submissionId ? { ...row, video: DEMO_READY_VIDEO } : row,
          ),
        );
      };
      startCinemaSubmissionUpload({
        submissionId,
        file,
        isDemoMode: demoMode,
        onSettled,
      });
    },
    [demoMode, queryClient],
  );
}
