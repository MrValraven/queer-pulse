import type { CinemaSubmissionMine } from "../api/cinema.types";
import { isCinemaSubmissionFilmEditable } from "../cinemaSubmissionFilm";

/** How often My submissions reads the list again while a film file is on its
 *  way through the video provider. */
export const CINEMA_SUBMISSION_POLL_MS = 15_000;

/**
 * The refetch interval of the member's submissions list: every 15 seconds
 * while an open submission's (received or in review) film file is
 * processing, or while it still waits for its upload although this tab
 * finished sending it (the provider's webhook has not reached the server
 * yet). Otherwise no polling, so a decided or withdrawn submission, or an
 * upload left unfinished in another tab or session, never keeps the list
 * polling.
 */
export function cinemaSubmissionPollMs(
  rows: readonly CinemaSubmissionMine[] | undefined,
  finishedUploadIds: ReadonlySet<string>,
): number | false {
  const isWaitingOnProvider = (rows ?? []).some(
    (row) =>
      isCinemaSubmissionFilmEditable(row.status) &&
      (row.video.status === "processing" ||
        (row.video.status === "awaiting_upload" &&
          finishedUploadIds.has(row.id))),
  );
  return isWaitingOnProvider ? CINEMA_SUBMISSION_POLL_MS : false;
}
