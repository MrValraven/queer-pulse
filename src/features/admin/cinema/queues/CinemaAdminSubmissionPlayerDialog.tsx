import {
  Button,
  Collapse,
  Modal,
  SkeletonBlock,
} from "../../../../shared/components/ui";
import { useTranslation } from "../../../../shared/i18n/useTranslation";
import type {
  AdminCinemaSubmission,
  CinemaContentNote,
} from "../../../cinema/api/cinema.types";
import { CinemaPlayer } from "../../../cinema/player/CinemaPlayer";
import { cinemaFailureLine } from "../cinemaAdmin.model";
import { useCinemaAdminSessionMint } from "../hooks/useCinemaAdminSessionMint";
import { useCinemaAdminSubmissionPlayback } from "../hooks/useCinemaAdminSubmissionPlayback";
import { useCinemaAdminWorkspace } from "../source/useCinemaAdminWorkspace";
import css from "./CinemaAdminQueues.module.css";

/**
 * The staff player for a submission's uploaded file: mints a playback session
 * on open and plays it with the filmmaker's content notes. When the signed
 * session runs out it mints a fresh one at the same position; a refused mint
 * names its cause with "Start playback again". Without streaming playback it
 * paints the poster still.
 */
export function CinemaAdminSubmissionPlayerDialog({
  submission,
  onClose,
}: {
  submission: AdminCinemaSubmission;
  onClose: () => void;
}) {
  const { t } = useTranslation();
  const { source } = useCinemaAdminWorkspace();
  const playback = useCinemaAdminSubmissionPlayback(submission.id);
  // Only the newest mint applies, and nothing applies after close (ENG-709).
  const { session, start, remintAfterExpiry, retry } =
    useCinemaAdminSessionMint(playback.mutateAsync);

  const contentNotes: CinemaContentNote[] = submission.contentNotes.map(
    (note, index) => ({ ...note, id: `note-${index}`, position: index }),
  );
  const failureLine = cinemaFailureLine(
    t,
    "admin:cinema.submissionPlayer.mintFailed",
    playback.error,
  );
  const isWaiting = session === null && playback.isPending;

  return (
    <Modal
      wide
      title={t("admin:cinema.submissionPlayer.title", {
        film: submission.title,
      })}
      onClose={onClose}
    >
      <p className={css.dialogBody}>
        {t("admin:cinema.submissionPlayer.note")}
      </p>
      <Collapse isOpen={isWaiting}>
        <SkeletonBlock className={css.playerSkeleton} />
      </Collapse>
      <Collapse isOpen={session !== null}>
        {session && (
          <CinemaPlayer
            session={session}
            title={submission.title}
            contentNotes={contentNotes}
            hasPhotosensitivityWarning={false}
            startPositionSeconds={start.positionSeconds}
            isGatePassed={start.isGatePassed}
            isStill={!source.capabilities.hasStreamingPlayback}
            onSessionExpired={remintAfterExpiry}
          />
        )}
      </Collapse>
      <Collapse isOpen={failureLine !== null && !playback.isPending}>
        <div className={css.playerFailure} role="alert">
          <p className={css.playerFailureLine}>{failureLine}</p>
          <Button variant="ghost" onClick={retry}>
            {t("admin:cinema.submissionPlayer.retryCta")}
          </Button>
        </div>
      </Collapse>
    </Modal>
  );
}
