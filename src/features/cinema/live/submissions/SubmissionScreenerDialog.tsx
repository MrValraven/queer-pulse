import { useId, useState, type FormEvent } from "react";
import {
  Button,
  Collapse,
  FormField,
  Modal,
} from "../../../../shared/components/ui";
import { useToast } from "../../../../shared/components/feedback/useToast";
import { useTranslation } from "../../../../shared/i18n/useTranslation";
import {
  CINEMA_LIMITS,
  type CinemaSubmissionMine,
} from "../../api/cinema.types";
import { useSetCinemaSubmissionScreener } from "../../api/useCinemaSubmissions";
import { cinemaErrorMessageKeyOf } from "../../cinemaErrors.data";
import { isHttpsScreener } from "../submit/liveSubmitForm";
import styles from "../cinemaLiveLists.module.css";

/** The line naming why the save failed: the save-failed sentence, then the
 *  cause. It keeps the last cause while it folds away, so the text never
 *  blanks mid-motion. */
function SaveFailureLine({ error }: { error: unknown }) {
  const { t } = useTranslation();
  const [heldError, setHeldError] = useState<unknown>(null);
  if (error && error !== heldError) setHeldError(error);
  const copy = heldError ? cinemaErrorMessageKeyOf(heldError) : null;
  return (
    <Collapse isOpen={Boolean(error)}>
      {copy && (
        <p role="alert" className={styles.cause}>
          {t("cinema:live.submissions.film.screenerSaveFailed")}{" "}
          {t(copy.key, copy.values)}
        </p>
      )}
    </Collapse>
  );
}

/** Adds or changes the screener link of one open submission. A failure keeps
 *  the dialog open and names its cause (a decided submission answers
 *  cinema_submission_video_locked). Mount it only while open. */
export function SubmissionScreenerDialog({
  submission,
  onClose,
}: {
  submission: CinemaSubmissionMine;
  onClose: () => void;
}) {
  const { t } = useTranslation();
  const { showToast } = useToast();
  const formId = useId();
  const { mutateAsync, isPending, error, reset } =
    useSetCinemaSubmissionScreener();
  const [screenerUrl, setScreenerUrl] = useState("");
  const [hasTriedSave, setHasTriedSave] = useState(false);

  // The same rule the submit wizard checks before it sends.
  const isLinkInvalid = !isHttpsScreener(screenerUrl);

  // The toast and the close run on the promise, so they still fire if the
  // dialog unmounts mid-request. Dismissing is blocked while it is in flight.
  const save = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (isPending) return;
    setHasTriedSave(true);
    if (isLinkInvalid) return;
    mutateAsync({
      submissionId: submission.id,
      screenerUrl: screenerUrl.trim(),
    }).then(
      () => {
        showToast(t("cinema:live.submissions.film.screenerSaved"), "success");
        onClose();
      },
      () => {
        // The failure line reads the mutation's error.
      },
    );
  };
  const closeUnlessPending = () => {
    if (!isPending) onClose();
  };

  return (
    <Modal
      title={t("cinema:live.submissions.film.screenerDialogTitle", {
        film: submission.title,
      })}
      onClose={closeUnlessPending}
      footer={
        <Button
          type="submit"
          form={formId}
          variant="primary"
          disabled={isPending}
        >
          {t("cinema:live.submissions.film.screenerSaveCta")}
        </Button>
      }
    >
      <form id={formId} onSubmit={save} noValidate>
        <FormField
          label={t("cinema:live.submissions.film.screenerLabel")}
          helper={t("cinema:live.submissions.film.screenerHint")}
          error={
            hasTriedSave && isLinkInvalid
              ? t("cinema:live.submit.blocker.screener")
              : undefined
          }
          required
        >
          <input
            type="url"
            inputMode="url"
            autoComplete="off"
            maxLength={CINEMA_LIMITS.submissionScreenerUrlMax}
            value={screenerUrl}
            onChange={(event) => {
              reset();
              setScreenerUrl(event.target.value);
            }}
          />
        </FormField>
      </form>
      <SaveFailureLine error={error} />
    </Modal>
  );
}
