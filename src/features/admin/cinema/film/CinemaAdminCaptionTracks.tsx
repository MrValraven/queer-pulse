import { useId, useState } from "react";
import { AnimatePresence } from "motion/react";
import { FiPlus } from "react-icons/fi";
import {
  Button,
  Collapse,
  CollapseListItem,
} from "../../../../shared/components/ui";
import { useTranslation } from "../../../../shared/i18n/useTranslation";
import {
  CINEMA_LIMITS,
  type AdminCinemaCaptionTrack,
  type AdminCinemaTitle,
} from "../../../cinema/api/cinema.types";
import { AdminPanel } from "../../ui";
import { CinemaAdminCaptionTrackDialog } from "./CinemaAdminCaptionTrackDialog";
import { CinemaAdminCaptionTrackRow } from "./CinemaAdminCaptionTrackRow";
import css from "./CinemaAdminFilmParts.module.css";

/** The film's caption tracks, each with where it stands at Mux, and a way to
 *  add one up to the 20 a film holds. Tracks attach once the video is
 *  ready, so a track added earlier waits as pending. */
export function CinemaAdminCaptionTracks({
  title,
}: {
  title: AdminCinemaTitle;
}) {
  const { t } = useTranslation();
  const fullReasonId = useId();
  const [dialogTarget, setDialogTarget] = useState<
    AdminCinemaCaptionTrack | "new" | null
  >(null);
  const isFull = title.captionTracks.length >= CINEMA_LIMITS.captionTracksMax;

  return (
    <AdminPanel
      title={t("admin:cinema.captions.heading")}
      description={t("admin:cinema.captions.hint")}
      actions={
        <Button
          variant="primary"
          size="sm"
          aria-disabled={isFull || undefined}
          aria-describedby={isFull ? fullReasonId : undefined}
          onClick={() => {
            if (!isFull) setDialogTarget("new");
          }}
        >
          <FiPlus aria-hidden /> {t("admin:cinema.captions.addCta")}
        </Button>
      }
    >
      <Collapse isOpen={isFull}>
        <p id={fullReasonId} className={css.fieldHint}>
          {t("admin:cinema.captions.full")}
        </p>
      </Collapse>
      <ul className={css.list}>
        <AnimatePresence initial={false}>
          {title.captionTracks.map((track) => (
            <CollapseListItem key={track.id}>
              <CinemaAdminCaptionTrackRow
                titleId={title.id}
                track={track}
                onEdit={() => setDialogTarget(track)}
              />
            </CollapseListItem>
          ))}
        </AnimatePresence>
      </ul>
      <AnimatePresence>
        {dialogTarget && (
          <CinemaAdminCaptionTrackDialog
            title={title}
            track={dialogTarget === "new" ? null : dialogTarget}
            onClose={() => setDialogTarget(null)}
          />
        )}
      </AnimatePresence>
    </AdminPanel>
  );
}
