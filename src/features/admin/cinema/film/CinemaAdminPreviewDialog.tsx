import { useCallback, useEffect, useRef, useState } from "react";
import { useDemoMode } from "../../../../app/providers/DemoModeProvider";
import {
  Button,
  Collapse,
  Modal,
  SkeletonBlock,
} from "../../../../shared/components/ui";
import { useTranslation } from "../../../../shared/i18n/useTranslation";
import type {
  AdminCinemaTitle,
  CinemaPlaybackSession,
} from "../../../cinema/api/cinema.types";
import { CinemaPlayer } from "../../../cinema/player/CinemaPlayer";
import { cinemaFailureLine } from "../cinemaAdmin.model";
import { useCinemaAdminPreview } from "../hooks/useCinemaAdminPreview";
import styles from "./CinemaAdminFilmEditor.module.css";

/** Where the player starts and whether the content gate was already passed. */
interface PreviewStart {
  positionSeconds: number;
  isGatePassed: boolean;
}

const FIRST_START: PreviewStart = { positionSeconds: 0, isGatePassed: false };

/**
 * The staff preview: mints a preview session on open and plays it with the
 * film's content notes and warning. When the signed session runs out it mints
 * a fresh one at the same position; a refused mint names its cause with
 * "Start preview again". Demo paints the poster still.
 */
export function CinemaAdminPreviewDialog({
  title,
  onClose,
}: {
  title: AdminCinemaTitle;
  onClose: () => void;
}) {
  const { t } = useTranslation();
  const { demoMode } = useDemoMode();
  const preview = useCinemaAdminPreview(title.id);
  const { mutate: mintPreview } = preview;
  const [session, setSession] = useState<CinemaPlaybackSession | null>(null);
  const [start, setStart] = useState<PreviewStart>(FIRST_START);
  // The start the next mint uses, so "Start preview again" resumes where an
  // expired session left off.
  const nextStartRef = useRef<PreviewStart>(FIRST_START);
  const hasMintedRef = useRef(false);

  const mint = useCallback(
    (nextStart: PreviewStart) => {
      nextStartRef.current = nextStart;
      mintPreview(undefined, {
        onSuccess: (freshSession) => {
          setStart(nextStart);
          setSession(freshSession);
        },
      });
    },
    [mintPreview],
  );

  useEffect(() => {
    if (hasMintedRef.current) return;
    hasMintedRef.current = true;
    mint(FIRST_START);
  }, [mint]);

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
            isStill={demoMode}
            onSessionExpired={(positionSeconds) =>
              mint({ positionSeconds, isGatePassed: true })
            }
          />
        )}
      </Collapse>
      <Collapse isOpen={failureLine !== null && !preview.isPending}>
        <div className={styles.previewFailure} role="alert">
          <p className={styles.fieldError}>{failureLine}</p>
          <Button variant="ghost" onClick={() => mint(nextStartRef.current)}>
            {t("admin:cinema.preview.retryCta")}
          </Button>
        </div>
      </Collapse>
    </Modal>
  );
}
