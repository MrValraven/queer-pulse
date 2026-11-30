import { useRef, useState } from "react";
import { AnimatePresence } from "motion/react";
import { FiEdit3, FiLoader, FiTrash2, FiUpload } from "react-icons/fi";
import { useMotionPrefs } from "../../../../app/providers/motionPrefs";
import {
  Button,
  Collapse,
  ConfirmDialog,
} from "../../../../shared/components/ui";
import { useTranslation } from "../../../../shared/i18n/useTranslation";
import type {
  AdminCinemaCaptionTrack,
  CinemaCaptionTrackStatus,
} from "../../../cinema/api/cinema.types";
import {
  AdminChip,
  AdminRowActions,
  adminRowActionClasses,
  type AdminTone,
} from "../../ui";
import {
  CINEMA_CAPTION_TRACK_STATUS_LABEL_KEY,
  cinemaFailureLine,
} from "../cinemaAdmin.model";
import {
  useRemoveCinemaAdminCaptionTrack,
  useReplaceCinemaAdminCaptionFile,
} from "../hooks/useCinemaAdminCaptionMutations";
import css from "./CinemaAdminFilmParts.module.css";

/** The caption kind the `cinema-captions` upload takes. */
const CAPTION_FILE_ACCEPT = ".vtt,text/vtt";

const STATUS_TONE: Record<CinemaCaptionTrackStatus, AdminTone> = {
  pending: "amber",
  ready: "jade",
  errored: "danger",
};

/** One caption track: label, language, the closed-caption flag, where it
 *  stands at Mux (with Mux's reason when it refused the track), and its
 *  actions. */
export function CinemaAdminCaptionTrackRow({
  titleId,
  track,
  onEdit,
}: {
  titleId: string;
  track: AdminCinemaCaptionTrack;
  onEdit: () => void;
}) {
  const { t } = useTranslation();
  const { reducedMotion } = useMotionPrefs();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const replaceFile = useReplaceCinemaAdminCaptionFile(titleId);
  const remove = useRemoveCinemaAdminCaptionTrack(titleId);
  const [isRemoveOpen, setIsRemoveOpen] = useState(false);
  const [replaceError, setReplaceError] = useState<unknown>(null);
  const [removeError, setRemoveError] = useState<unknown>(null);

  function replaceWith(file: File) {
    setReplaceError(null);
    replaceFile.mutate(
      { trackId: track.id, file },
      { onError: setReplaceError },
    );
  }

  const replaceLine = cinemaFailureLine(
    t,
    "admin:cinema.captions.saveFailed",
    replaceError,
  );
  const removeLine = cinemaFailureLine(
    t,
    "admin:cinema.captions.removeFailed",
    removeError,
  );

  return (
    <div className={css.row}>
      <div className={css.rowMain}>
        <span className={css.rowName}>{track.label}</span>
        <span className={css.rowMeta}>{track.language}</span>
        <span className={css.chipRow}>
          {track.isClosedCaptions && (
            <AdminChip tone="ghost">
              {t("admin:cinema.captions.closedCaptionsChip")}
            </AdminChip>
          )}
          <AdminChip tone={STATUS_TONE[track.status]}>
            {track.status === "pending" && (
              <FiLoader
                aria-hidden
                className={reducedMotion ? undefined : css.spin}
              />
            )}
            {t(CINEMA_CAPTION_TRACK_STATUS_LABEL_KEY[track.status])}
          </AdminChip>
        </span>
        <Collapse
          isOpen={track.status === "errored" && track.errorMessage !== null}
        >
          <p className={css.rowWarning}>{track.errorMessage}</p>
        </Collapse>
        <Collapse isOpen={replaceLine !== null}>
          <p className={css.error} role="alert">
            {replaceLine}
          </p>
        </Collapse>
      </div>
      <AdminRowActions className={css.actions}>
        <input
          ref={fileInputRef}
          className={css.fileInput}
          type="file"
          accept={CAPTION_FILE_ACCEPT}
          tabIndex={-1}
          aria-hidden
          data-caption-replace
          onChange={(event) => {
            const [file] = Array.from(event.target.files ?? []);
            event.target.value = "";
            if (file) replaceWith(file);
          }}
        />
        <Button
          variant="ghost"
          size="sm"
          aria-disabled={replaceFile.isPending || undefined}
          aria-busy={replaceFile.isPending || undefined}
          onClick={() => {
            if (!replaceFile.isPending) fileInputRef.current?.click();
          }}
        >
          <FiUpload aria-hidden /> {t("admin:cinema.captions.replaceCta")}
        </Button>
        <Button variant="ghost" size="sm" onClick={onEdit}>
          <FiEdit3 aria-hidden /> {t("admin:cinema.captions.editCta")}
        </Button>
        <Button
          variant="ghost"
          size="sm"
          className={adminRowActionClasses.danger}
          onClick={() => {
            setRemoveError(null);
            setIsRemoveOpen(true);
          }}
        >
          <FiTrash2 aria-hidden /> {t("admin:cinema.captions.removeCta")}
        </Button>
      </AdminRowActions>
      <AnimatePresence>
        {isRemoveOpen && (
          <ConfirmDialog
            open
            tone="destructive"
            title={t("admin:cinema.captions.removeTitle", {
              label: track.label,
            })}
            description={t("admin:cinema.captions.removeBody")}
            confirmLabel={t("admin:cinema.captions.removeCta")}
            loading={remove.isPending}
            onClose={() => setIsRemoveOpen(false)}
            onConfirm={() =>
              remove.mutate({ trackId: track.id }, { onError: setRemoveError })
            }
          >
            <Collapse isOpen={removeLine !== null}>
              <p className={css.error} role="alert">
                {removeLine}
              </p>
            </Collapse>
          </ConfirmDialog>
        )}
      </AnimatePresence>
    </div>
  );
}
