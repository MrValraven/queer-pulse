import { ApiError } from "../../../shared/api/client";
import { cinemaErrorCodeOf } from "../cinemaErrors.data";
import type { CinemaLinkTarget } from "./cinemaLinkTarget";

/** What one film card shows. Loading: the grant or the film is still being
 *  read. Teaser: the reader has no Cinema grant (or the server refused it),
 *  so no film title, poster or credit is ever requested or drawn. Ready: the
 *  film. PlainLink: the film is gone or hidden from this reader (404), so the
 *  card shows the link as plain text. Error: a transient read failure that
 *  names its cause and offers a retry; a failed GET /cinema/me read lands
 *  here too, since the reader may well hold a grant. */
export type CinemaShareCardStatus =
  "loading" | "teaser" | "ready" | "plainLink" | "error";

/** Where a card sits; each surface has its own fixed frame height. */
export type CinemaShareCardSurface = "chat" | "post";

export interface CinemaShareCardProps {
  target: CinemaLinkTarget;
  /** The link as the author wrote it; the plain link's text and address. */
  url: string;
  surface: CinemaShareCardSurface;
}

const SECONDS_PER_MINUTE = 60;

/** Which read a card's error names and retries: the grant (GET /cinema/me)
 *  or the film. */
export type CinemaShareCardFailedRead = "access" | "film";

export function cinemaShareCardStatus(
  access: { hasAccess: boolean; isPending: boolean; isReadFailed?: boolean },
  read: { hasData: boolean; error: unknown },
): CinemaShareCardStatus {
  if (access.isPending) return "loading";
  // The grant read failed for a reason that says nothing about the grant
  // (offline, timeout, 5xx, 429): the card names that cause with a Retry.
  if (access.isReadFailed === true) return "error";
  if (!access.hasAccess) return "teaser";
  if (read.hasData) return "ready";
  const { error } = read;
  if (error instanceof ApiError) {
    if (
      error.status === 403 &&
      cinemaErrorCodeOf(error) === "cinema_access_required"
    ) {
      return "teaser";
    }
    if (error.status === 404) return "plainLink";
  }
  if (error !== null && error !== undefined) return "error";
  return "loading";
}

/** The read an error card names and retries: the grant read when it failed,
 *  else the film read. */
export function cinemaShareCardFailedRead(access: {
  isReadFailed?: boolean;
}): CinemaShareCardFailedRead {
  return access.isReadFailed === true ? "access" : "film";
}

/** The runtime in whole minutes (at least 1), or null when it is unknown. */
export function cinemaShareCardRuntimeMinutes(
  durationSeconds: number | null,
): number | null {
  if (
    durationSeconds === null ||
    !Number.isFinite(durationSeconds) ||
    durationSeconds <= 0
  ) {
    return null;
  }
  return Math.max(1, Math.round(durationSeconds / SECONDS_PER_MINUTE));
}
