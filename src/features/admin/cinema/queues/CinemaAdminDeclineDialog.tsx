import { useId, useState } from "react";
import { Button, Collapse, Modal } from "../../../../shared/components/ui";
import { useTranslation } from "../../../../shared/i18n/useTranslation";
import {
  CINEMA_LIMITS,
  type AdminCinemaSubmission,
} from "../../../cinema/api/cinema.types";
import { cinemaFailureLine } from "../cinemaAdmin.model";
import { useDeclineCinemaAdminSubmission } from "../hooks/useCinemaAdminSubmissions";
import css from "./CinemaAdminQueues.module.css";

/** Decline a submission. The note is required and the filmmaker reads it, so
 *  the dialog says so beside the field and counts the characters. */
export function CinemaAdminDeclineDialog({
  submission,
  onClose,
}: {
  submission: AdminCinemaSubmission;
  onClose: () => void;
}) {
  const { t } = useTranslation();
  const decline = useDeclineCinemaAdminSubmission();
  const noteId = useId();
  const hintId = useId();
  const [note, setNote] = useState("");
  const [isNoteMissing, setIsNoteMissing] = useState(false);
  const [failureLine, setFailureLine] = useState<string | null>(null);

  function confirm() {
    if (decline.isPending) return;
    const trimmedNote = note.trim();
    setIsNoteMissing(trimmedNote === "");
    if (trimmedNote === "") return;
    setFailureLine(null);
    decline.mutate(
      { submissionId: submission.id, body: { decisionNote: trimmedNote } },
      {
        onSuccess: () => onClose(),
        onError: (cause) =>
          setFailureLine(
            cinemaFailureLine(t, "admin:cinema.decline.failed", cause),
          ),
      },
    );
  }

  return (
    <Modal
      title={t("admin:cinema.decline.title", { film: submission.title })}
      onClose={onClose}
      footer={
        <>
          <Button variant="ghost" onClick={onClose}>
            {t("admin:common.cancel")}
          </Button>
          <Button
            variant="danger"
            aria-disabled={decline.isPending || undefined}
            aria-busy={decline.isPending || undefined}
            onClick={confirm}
          >
            {t("admin:cinema.decline.confirm")}
          </Button>
        </>
      }
    >
      <div className={css.dialogForm}>
        <label htmlFor={noteId} className={css.fieldLabel}>
          {t("admin:cinema.decline.note")}
        </label>
        <textarea
          id={noteId}
          className={css.textarea}
          rows={5}
          value={note}
          maxLength={CINEMA_LIMITS.decisionNoteMax}
          aria-invalid={isNoteMissing ? true : undefined}
          aria-describedby={hintId}
          onChange={(event) => setNote(event.target.value)}
        />
        <Collapse isOpen={isNoteMissing}>
          <p className={css.error}>{t("admin:cinema.decline.noteRequired")}</p>
        </Collapse>
        <p id={hintId} className={css.fieldHint}>
          {t("admin:cinema.decline.noteHint", { count: note.length })}
        </p>
        <Collapse isOpen={failureLine !== null}>
          <p className={css.error} role="alert">
            {failureLine}
          </p>
        </Collapse>
      </div>
    </Modal>
  );
}
