import { useCallback, useEffect, useRef, useState } from "react";
import type { CauseErrorCopy } from "../../../../shared/api/causeErrorKey";
import { useUnsavedChangesGuard } from "../../../../shared/hooks/useUnsavedChangesGuard";
import { useTranslation } from "../../../../shared/i18n/useTranslation";
import {
  cinemaMuxUploadFailureCopy,
  type CinemaMuxUploadHandle,
} from "../../api/cinemaMuxUpload";
import { useCinemaAdminWorkspace } from "../source/useCinemaAdminWorkspace";
import { useCinemaAdminTitleWriter } from "./useCinemaAdminTitleMutations";

export type CinemaVideoUploadState =
  | { phase: "idle" }
  | { phase: "uploading"; percent: number }
  | { phase: "finishing" }
  | { phase: "failed"; failure: CauseErrorCopy };

const IDLE: CinemaVideoUploadState = { phase: "idle" };

/**
 * Sends a film file to Mux for the editor. `start` mints the one-time URL and
 * PUTs the bytes (`uploading`), then asks for the film's new state
 * (`finishing`, `readTitleAfterUpload`) and returns to `idle`; the title's
 * own polling takes over from there. A failure names its cause and leaves
 * the film `awaiting_upload`, so `start` works again. `cancel` and unmount
 * abort the request. While bytes are in flight a leave prompt guards the
 * page.
 */
export function useCinemaAdminVideoUpload(titleId: string): {
  state: CinemaVideoUploadState;
  start: (file: File) => void;
  cancel: () => void;
} {
  const { t } = useTranslation();
  const { source } = useCinemaAdminWorkspace();
  const { keepTitle } = useCinemaAdminTitleWriter();
  const [state, setState] = useState<CinemaVideoUploadState>(IDLE);
  const handleRef = useRef<CinemaMuxUploadHandle | null>(null);
  const isRunningRef = useRef(false);
  const isMountedRef = useRef(true);
  const keepTitleRef = useRef(keepTitle);
  useEffect(() => {
    keepTitleRef.current = keepTitle;
  });

  useEffect(() => {
    isMountedRef.current = true;
    return () => {
      isMountedRef.current = false;
      handleRef.current?.abort();
    };
  }, []);

  useUnsavedChangesGuard({
    active: state.phase === "uploading" || state.phase === "finishing",
    confirmMessage: t("admin:cinema.video.leaveGuard"),
  });

  const showState = useCallback((next: CinemaVideoUploadState) => {
    if (isMountedRef.current) setState(next);
  }, []);

  const start = useCallback(
    (file: File) => {
      if (isRunningRef.current) return;
      isRunningRef.current = true;
      showState({ phase: "uploading", percent: 0 });
      const handle = source.uploadTitleVideo({
        titleId,
        file,
        onProgress: (percent) => showState({ phase: "uploading", percent }),
      });
      handleRef.current = handle;
      void (async () => {
        try {
          await handle.promise;
          showState({ phase: "finishing" });
          const title = await source.readTitleAfterUpload(titleId);
          if (isMountedRef.current) keepTitleRef.current(title);
          showState(IDLE);
        } catch (error) {
          showState({
            phase: "failed",
            failure: cinemaMuxUploadFailureCopy(error),
          });
        } finally {
          handleRef.current = null;
          isRunningRef.current = false;
        }
      })();
    },
    [source, showState, titleId],
  );

  const cancel = useCallback(() => {
    handleRef.current?.abort();
  }, []);

  return { state, start, cancel };
}
