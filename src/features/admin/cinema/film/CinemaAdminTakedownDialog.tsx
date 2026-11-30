import { useState } from "react";
import {
  Button,
  Collapse,
  FormField,
  Modal,
} from "../../../../shared/components/ui";
import { useTranslation } from "../../../../shared/i18n/useTranslation";
import {
  CINEMA_LIMITS,
  CINEMA_TAKEDOWN_REASONS,
  type AdminCinemaTitle,
  type CinemaTakedownReason,
} from "../../../cinema/api/cinema.types";
import {
  CINEMA_TAKEDOWN_REASON_LABEL_KEY,
  cinemaFailureLine,
} from "../cinemaAdmin.model";
import { useTakeDownCinemaAdminTitle } from "../hooks/useCinemaAdminTitleMutations";
import styles from "./CinemaAdminFilmEditor.module.css";

/** Only the filmmaker's own withdrawal sets `filmmaker_withdrawn`. */
const STAFF_TAKEDOWN_REASONS = CINEMA_TAKEDOWN_REASONS.filter(
  (reason) => reason !== "filmmaker_withdrawn",
);

function staffReasonOf(value: string): CinemaTakedownReason | "" {
  return STAFF_TAKEDOWN_REASONS.find((reason) => reason === value) ?? "";
}

/**
 * Take a film down: a reason (required), an optional note for our team and
 * the destructive confirm. The film leaves every member surface and playback
 * stops at once; the video, credits and captions stay for a restore.
 */
export function CinemaAdminTakedownDialog({
  title,
  onClose,
}: {
  title: AdminCinemaTitle;
  onClose: () => void;
}) {
  const { t } = useTranslation();
  const takeDown = useTakeDownCinemaAdminTitle(title.id);
  const [reason, setReason] = useState<CinemaTakedownReason | "">("");
  const [note, setNote] = useState("");
  const failureLine = cinemaFailureLine(
    t,
    "admin:cinema.takedown.failed",
    takeDown.error,
  );

  function confirm() {
    if (reason === "" || takeDown.isPending) return;
    const trimmedNote = note.trim();
    takeDown.mutate(
      { reasonCode: reason, note: trimmedNote === "" ? null : trimmedNote },
      { onSuccess: onClose },
    );
  }

  return (
    <Modal
      title={t("admin:cinema.takedown.title", { film: title.title })}
      onClose={onClose}
      footer={
        <div className={styles.dialogActions}>
          <Button
            variant="ghost"
            onClick={onClose}
            disabled={takeDown.isPending}
          >
            {t("shared:confirmDialog.cancel")}
          </Button>
          <Button
            variant="danger"
            onClick={confirm}
            disabled={reason === "" || takeDown.isPending}
          >
            {t("admin:cinema.takedown.confirm")}
          </Button>
        </div>
      }
    >
      <p className={styles.dialogBody}>{t("admin:cinema.takedown.body")}</p>
      <FormField label={t("admin:cinema.takedown.reason")} required>
        <select
          value={reason}
          onChange={(event) => setReason(staffReasonOf(event.target.value))}
        >
          <option value="" disabled>
            {t("admin:cinema.takedown.reason")}
          </option>
          {STAFF_TAKEDOWN_REASONS.map((reasonCode) => (
            <option key={reasonCode} value={reasonCode}>
              {t(CINEMA_TAKEDOWN_REASON_LABEL_KEY[reasonCode])}
            </option>
          ))}
        </select>
      </FormField>
      <FormField
        label={t("admin:cinema.takedown.note")}
        helper={t("admin:cinema.takedown.noteHint", { count: note.length })}
      >
        <textarea
          rows={4}
          value={note}
          maxLength={CINEMA_LIMITS.takedownNoteMax}
          onChange={(event) => setNote(event.target.value)}
        />
      </FormField>
      <Collapse isOpen={failureLine !== null}>
        <p className={styles.fieldError} role="alert">
          {failureLine}
        </p>
      </Collapse>
    </Modal>
  );
}
