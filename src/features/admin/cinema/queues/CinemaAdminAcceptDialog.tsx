import { useId, useState } from "react";
import { useToast } from "../../../../shared/components/feedback/useToast";
import {
  Button,
  CheckLine,
  Collapse,
  Modal,
  Select,
} from "../../../../shared/components/ui";
import { useTranslation } from "../../../../shared/i18n/useTranslation";
import {
  CINEMA_LIMITS,
  CINEMA_TITLE_KINDS,
  type AcceptCinemaSubmissionBody,
  type AdminCinemaSubmission,
  type CinemaTitleKind,
} from "../../../cinema/api/cinema.types";
import {
  CINEMA_TITLE_KIND_LABEL_KEY,
  cinemaFailureLine,
  defaultKindForRuntime,
} from "../cinemaAdmin.model";
import { useAcceptCinemaAdminSubmission } from "../hooks/useCinemaAdminSubmissions";
import { CinemaAdminAcceptedDraftPanel } from "./CinemaAdminAcceptedDraftPanel";
import css from "./CinemaAdminQueues.module.css";

/** Accept a submission, with a draft film made from it when asked. The note
 *  is optional and reaches the filmmaker. */
export function CinemaAdminAcceptDialog({
  submission,
  onClose,
}: {
  submission: AdminCinemaSubmission;
  onClose: () => void;
}) {
  const { t } = useTranslation();
  const { showToast } = useToast();
  const accept = useAcceptCinemaAdminSubmission();
  const kindLabelId = useId();
  const noteId = useId();
  // A ready file can only go on to a draft film, so the draft is locked on.
  const isDraftLocked =
    submission.video.status === "ready" && !submission.video.hasMovedToFilm;
  const [isDraftChosen, setIsDraftChosen] = useState(true);
  const isDraftCreated = isDraftLocked || isDraftChosen;
  const [kind, setKind] = useState<CinemaTitleKind>(
    defaultKindForRuntime(submission.runtimeMinutes),
  );
  const [note, setNote] = useState("");
  const [failureLine, setFailureLine] = useState<string | null>(null);
  const [acceptedTitleId, setAcceptedTitleId] = useState<string | null>(null);

  function confirm() {
    if (accept.isPending) return;
    const trimmedNote = note.trim();
    const body: AcceptCinemaSubmissionBody = {
      createDraftTitle: isDraftCreated,
      decisionNote: trimmedNote === "" ? null : trimmedNote,
      ...(isDraftCreated ? { kind } : {}),
    };
    setFailureLine(null);
    accept.mutate(
      { submissionId: submission.id, body },
      {
        onSuccess: (accepted) => {
          if (accepted.createdTitle) {
            setAcceptedTitleId(accepted.createdTitle.id);
            return;
          }
          showToast(t("admin:cinema.accept.accepted"), "success");
          onClose();
        },
        onError: (cause) =>
          setFailureLine(
            cinemaFailureLine(t, "admin:cinema.accept.failed", cause),
          ),
      },
    );
  }

  return (
    <Modal
      title={t("admin:cinema.accept.title", { film: submission.title })}
      onClose={onClose}
      footer={
        acceptedTitleId === null ? (
          <>
            <Button variant="ghost" onClick={onClose}>
              {t("admin:common.cancel")}
            </Button>
            <Button
              variant="jade"
              aria-disabled={accept.isPending || undefined}
              aria-busy={accept.isPending || undefined}
              onClick={confirm}
            >
              {t("admin:cinema.accept.confirm")}
            </Button>
          </>
        ) : (
          <Button variant="ghost" onClick={onClose}>
            {t("admin:common.close")}
          </Button>
        )
      }
    >
      {acceptedTitleId !== null ? (
        <CinemaAdminAcceptedDraftPanel
          submission={submission}
          createdTitleId={acceptedTitleId}
        />
      ) : (
        <div className={css.dialogForm}>
          {/* A disabled fieldset disables the CheckLine button inside it. */}
          <fieldset className={css.lockedField} disabled={isDraftLocked}>
            <CheckLine
              checked={isDraftCreated}
              onChange={setIsDraftChosen}
              title={t("admin:cinema.accept.createDraft")}
            />
          </fieldset>
          <Collapse isOpen={isDraftLocked}>
            <p className={css.fieldHint}>
              {t("admin:cinema.accept.fileNeedsDraft")}
            </p>
          </Collapse>
          <Collapse isOpen={isDraftCreated}>
            <span id={kindLabelId} className={css.fieldLabel}>
              {t("admin:cinema.accept.kind")}
            </span>
            <Select
              labelledBy={kindLabelId}
              searchable={false}
              value={kind}
              options={CINEMA_TITLE_KINDS.map((titleKind) => ({
                value: titleKind,
                label: t(CINEMA_TITLE_KIND_LABEL_KEY[titleKind]),
              }))}
              onChange={(next) => {
                const chosen = CINEMA_TITLE_KINDS.find(
                  (titleKind) => titleKind === next,
                );
                if (chosen) setKind(chosen);
              }}
            />
            <p className={css.fieldHint}>
              {t("admin:cinema.accept.draftTitle", { film: submission.title })}
            </p>
          </Collapse>
          <label htmlFor={noteId} className={css.fieldLabel}>
            {t("admin:cinema.accept.note")}
          </label>
          <textarea
            id={noteId}
            className={css.textarea}
            rows={4}
            value={note}
            maxLength={CINEMA_LIMITS.decisionNoteMax}
            onChange={(event) => setNote(event.target.value)}
          />
          <p className={css.fieldHint}>{t("admin:cinema.accept.noteHint")}</p>
          <Collapse isOpen={failureLine !== null}>
            <p className={css.error} role="alert">
              {failureLine}
            </p>
          </Collapse>
        </div>
      )}
    </Modal>
  );
}
