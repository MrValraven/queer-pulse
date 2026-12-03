import { useCallback, useRef, useState, type ChangeEvent } from "react";
import {
  cinemaVideoFileProblem,
  cinemaVideoFileProblemWithSignature,
  type CinemaVideoFileProblem,
} from "./cinemaUploadFile";
import { readVideoSignature } from "./videoSignature";

/**
 * A film file picker's change handler that checks the chosen file on the
 * device before `onAccepted` gets it: the type first, then the leading bytes,
 * then the size. `problem` names the last refusal, or null once a file passed.
 * A verdict for a file the member has since replaced is dropped.
 */
export function useCheckedVideoPick(onAccepted: (file: File) => void): {
  problem: CinemaVideoFileProblem | null;
  pickFile: (event: ChangeEvent<HTMLInputElement>) => void;
} {
  const [problem, setProblem] = useState<CinemaVideoFileProblem | null>(null);
  const latestFileRef = useRef<File | null>(null);

  const pickFile = useCallback(
    (event: ChangeEvent<HTMLInputElement>) => {
      const file = event.target.files?.[0];
      // Clearing the value lets the same file be chosen again after a change.
      event.target.value = "";
      if (!file) return;
      latestFileRef.current = file;
      if (cinemaVideoFileProblem(file) === "cinema_video_wrong_type") {
        setProblem("cinema_video_wrong_type");
        return;
      }
      void readVideoSignature(file).then((signature) => {
        if (latestFileRef.current !== file) return;
        const fileProblem = cinemaVideoFileProblemWithSignature(
          file,
          signature,
        );
        setProblem(fileProblem);
        if (fileProblem === null) onAccepted(file);
      });
    },
    [onAccepted],
  );

  return { problem, pickFile };
}
