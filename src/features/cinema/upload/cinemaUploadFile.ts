import { CINEMA_LIMITS } from "../api/cinema.types";
import type { VideoSignatureVerdict } from "./videoSignature";

/** The reasons a chosen film file is refused before any request. */
export type CinemaVideoFileProblem =
  | "cinema_video_wrong_type"
  | "cinema_video_not_a_video"
  | "cinema_video_too_large";

/**
 * Why a chosen film file cannot be uploaded, checked on the device before the
 * server mints an upload: the file must be typed as a video and be at most
 * 20 GB (a file of exactly 20 GB passes). The server runs the same checks on
 * the mint, so these codes map to the same catalog lines. `null` when the file
 * can go. The leading bytes are checked apart, by
 * `cinemaVideoFileProblemWithSignature`, because reading them is async.
 */
export function cinemaVideoFileProblem(
  file: Pick<File, "type" | "size">,
): Exclude<CinemaVideoFileProblem, "cinema_video_not_a_video"> | null {
  if (!file.type.startsWith("video/")) return "cinema_video_wrong_type";
  if (file.size > CINEMA_LIMITS.submissionVideoMaxBytes)
    return "cinema_video_too_large";
  return null;
}

/**
 * Every device check on a chosen film file once its leading bytes are read,
 * in the order the member fixes them: the type, then the bytes, then the size.
 * An "unreadable" verdict passes, so a read glitch never blocks a real film;
 * the video service still refuses a file it cannot process.
 */
export function cinemaVideoFileProblemWithSignature(
  file: Pick<File, "type" | "size">,
  signature: VideoSignatureVerdict,
): CinemaVideoFileProblem | null {
  const problem = cinemaVideoFileProblem(file);
  if (problem === "cinema_video_wrong_type") return problem;
  if (signature === "not_video") return "cinema_video_not_a_video";
  return problem;
}
