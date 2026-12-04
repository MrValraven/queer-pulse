import {
  Button,
  Collapse,
  Modal,
  SkeletonBlock,
} from "../../../../shared/components/ui";
import { useTranslation } from "../../../../shared/i18n/useTranslation";
import type { AdminCinemaTitle } from "../../../cinema/api/cinema.types";
import { CinemaPlayer } from "../../../cinema/player/CinemaPlayer";
import { cinemaFailureLine } from "../cinemaAdmin.model";
import { useCinemaAdminPreview } from "../hooks/useCinemaAdminPreview";
import { useCinemaAdminSessionMint } from "../hooks/useCinemaAdminSessionMint";
import { useCinemaAdminWorkspace } from "../source/useCinemaAdminWorkspace";
import styles from "./CinemaAdminFilmEditor.module.css";

/**
 * The staff preview: mints a preview session on open and plays it with the
 * film's content notes and warning. When the signed session runs out it mints
 * a fresh one at the same position; a refused mint names its cause with
 * "Start preview again". Without streaming playback it paints the poster
 * still.
 */
export function CinemaAdminPreviewDialog({
  title,
  onClose,
}: {
  title: AdminCinemaTitle;
  onClose: () => void;
}) {
  const { t } = useTranslation();
  const { source } = useCinemaAdminWorkspace();
  const preview = useCinemaAdminPreview(title.id);
  // Only the newest mint applies, and nothing applies after close (ENG-709).
  const { session, start, remintAfterExpiry, retry } =
    useCinemaAdminSessionMint(preview.mutateAsync);

  const failureLine = cinemaFailureLine(
    t,
    "admin:cinema.preview.mintFailed",
    preview.error,
  );
  const isWaiting = session === null && preview.isPending;

  return (
    <Modal
      wide
      title={t("admin:cinema.preview.title", { film: title.title })}
      onClose={onClose}
    >
      <p className={styles.dialogBody}>{t("admin:cinema.preview.note")}</p>
      <Collapse isOpen={isWaiting}>
        <SkeletonBlock className={styles.previewSkeleton} />
      </Collapse>
      <Collapse isOpen={session !== null}>
        {session && (
          <CinemaPlayer
            session={session}
            title={title.title}
            contentNotes={title.contentNotes}
            hasPhotosensitivityWarning={title.hasPhotosensitivityWarning}
            startPositionSeconds={start.positionSeconds}
            isGatePassed={start.isGatePassed}
            isStill={!source.capabilities.hasStreamingPlayback}
            onSessionExpired={remintAfterExpiry}
          />
        )}
      </Collapse>
      <Collapse isOpen={failureLine !== null && !preview.isPending}>
        <div className={styles.previewFailure} role="alert">
          <p className={styles.fieldError}>{failureLine}</p>
          <Button variant="ghost" onClick={retry}>
            {t("admin:cinema.preview.retryCta")}
          </Button>
        </div>
      </Collapse>
    </Modal>
  );
}
