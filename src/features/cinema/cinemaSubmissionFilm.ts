import {
  CINEMA_SUBMISSION_OPEN_STATUSES,
  type CinemaSubmissionMine,
  type CinemaSubmissionStatus,
  type CinemaVideoFailureReason,
} from "./api/cinema.types";
import { CINEMA_ERROR_MESSAGE_KEY } from "./cinemaErrors.data";

/**
 * Follow-ups contract section 4.2: a submission has a film once its uploaded
 * file is ready or it carries a screener link.
 */
export function isCinemaSubmissionWithoutFilm(
  row: Pick<CinemaSubmissionMine, "video" | "hasScreenerLink">,
): boolean {
  return row.video.status !== "ready" && !row.hasScreenerLink;
}

/** The film can change only while the submission is still open. */
export function isCinemaSubmissionFilmEditable(
  status: CinemaSubmissionStatus,
): boolean {
  return (CINEMA_SUBMISSION_OPEN_STATUSES as readonly string[]).includes(
    status,
  );
}

/** The catalog key naming why a film file failed (each reason is an error code). */
export function cinemaVideoFailureMessageKey(
  reason: CinemaVideoFailureReason,
): string {
  return CINEMA_ERROR_MESSAGE_KEY[reason];
}
