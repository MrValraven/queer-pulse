import { CINEMA_LIMITS } from "../api/cinema.types";

/** The two reasons a chosen film file is refused before any request. */
export type CinemaVideoFileProblem =
  "cinema_video_wrong_type" | "cinema_video_too_large";

/**
 * Why a chosen film file cannot be uploaded, checked on the device before the
 * server mints an upload: the file must be a video and at most 20 GB (a file
 * of exactly 20 GB passes). The server runs the same checks on the mint, so
 * these codes map to the same catalog lines. `null` when the file can go.
 */
export function cinemaVideoFileProblem(
  file: Pick<File, "type" | "size">,
): CinemaVideoFileProblem | null {
  if (!file.type.startsWith("video/")) return "cinema_video_wrong_type";
  if (file.size > CINEMA_LIMITS.submissionVideoMaxBytes)
    return "cinema_video_too_large";
  return null;
}
