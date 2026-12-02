import { useTranslation } from "../../../../shared/i18n/useTranslation";
import type {
  AdminCinemaSubmissionRow,
  CinemaSubmissionVideo,
} from "../../../cinema/api/cinema.types";
import { isCinemaSubmissionWithoutFilm } from "../../../cinema/cinemaSubmissionFilm";
import { AdminChip } from "../../ui";
import {
  adminSubmissionFilmState,
  CINEMA_ADMIN_FILM_STATE_LABEL_KEY,
  CINEMA_ADMIN_FILM_STATE_TONE,
} from "../cinemaAdmin.model";

type FilmFacts = Pick<AdminCinemaSubmissionRow, "video" | "hasScreenerLink">;

/** The file is still uploading or processing, so nothing is missing yet. */
// eslint-disable-next-line react-refresh/only-export-components -- shared with the film section; no other listed file can hold it
export function isCinemaAdminFileBeingPrepared(
  video: CinemaSubmissionVideo,
): boolean {
  return video.status === "awaiting_upload" || video.status === "processing";
}

/** Why accepting would be refused: "preparing" while the file uploads or
 *  processes, "noFilm" when there is neither a ready file nor a screener link,
 *  `null` when accepting goes through. Mirrors the server's accept rules: a
 *  processing file always blocks, a pending upload blocks without a screener
 *  link, and with no ready file a screener link must stand in. */
export type CinemaAdminAcceptBlock = "preparing" | "noFilm" | null;

// eslint-disable-next-line react-refresh/only-export-components -- shared with the film section and the sheet; no other listed file can hold it
export function cinemaAdminAcceptBlockOf(
  row: FilmFacts,
): CinemaAdminAcceptBlock {
  const { video, hasScreenerLink } = row;
  if (video.status === "processing") return "preparing";
  if (video.status === "awaiting_upload" && !hasScreenerLink) {
    return "preparing";
  }
  if (video.status === "ready" || hasScreenerLink) return null;
  return "noFilm";
}

/** The film of a submission as chips: the state of its uploaded file, a chip
 *  for a screener link, and a danger "No film yet" chip when it has neither
 *  and no file is on its way. A decided submission no longer waits for a
 *  film, so the list passes `shouldFlagNoFilm={false}` for it. */
export function CinemaAdminSubmissionFilmChips({
  row,
  shouldFlagNoFilm = true,
}: {
  row: FilmFacts;
  shouldFlagNoFilm?: boolean;
}) {
  const { t } = useTranslation();
  const fileState = adminSubmissionFilmState(row.video);
  return (
    <>
      {fileState !== null && (
        <AdminChip tone={CINEMA_ADMIN_FILM_STATE_TONE[fileState]}>
          {t(CINEMA_ADMIN_FILM_STATE_LABEL_KEY[fileState])}
        </AdminChip>
      )}
      {row.hasScreenerLink && (
        <AdminChip tone="ghost">
          {t("admin:cinema.submissions.film.linkOnly")}
        </AdminChip>
      )}
      {shouldFlagNoFilm &&
        isCinemaSubmissionWithoutFilm(row) &&
        !isCinemaAdminFileBeingPrepared(row.video) && (
          <AdminChip tone="danger">
            {t("admin:cinema.submissions.film.noFilm")}
          </AdminChip>
        )}
    </>
  );
}
