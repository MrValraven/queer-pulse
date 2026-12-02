import { useState } from "react";
import { ConfirmDialog, Collapse } from "../../../../shared/components/ui";
import { useToast } from "../../../../shared/components/feedback/useToast";
import { useTranslation } from "../../../../shared/i18n/useTranslation";
import type { SubmissionRowView } from "../../api/cinemaListings.adapters";
import { useWithdrawCinemaSubmission } from "../../api/useCinemaSubmissions";
import { cinemaErrorMessageKeyOf } from "../../cinemaErrors.data";
import { cancelCinemaSubmissionUpload } from "../../upload/cinemaSubmissionUploads";
import styles from "../cinemaLiveLists.module.css";

/** The line naming why a withdraw failed, folded in and out. It holds the last
 *  cause in state while it folds away, so the text never blanks mid-motion. */
function CauseLine({ error }: { error: unknown }) {
  const { t } = useTranslation();
  const [heldError, setHeldError] = useState<unknown>(null);
  if (error && error !== heldError) setHeldError(error);
  const copy = heldError ? cinemaErrorMessageKeyOf(heldError) : null;
  return (
    <Collapse isOpen={Boolean(error)}>
      {copy && (
        <p role="alert" className={styles.cause}>
          {t(copy.key, copy.values)}
        </p>
      )}
    </Collapse>
  );
}

/** Confirms a withdraw. An accepted submission is a film that members can
 *  watch, so its body says plainly that the film comes down at once. A failure
 *  keeps the dialog open with the named cause. Mount it only while open. */
export function WithdrawSubmissionDialog({
  view,
  onClose,
}: {
  view: SubmissionRowView;
  onClose: () => void;
}) {
  const { t } = useTranslation();
  const { showToast } = useToast();
  const { mutateAsync, isPending, error } = useWithdrawCinemaSubmission();

  // The toast and the close run on the promise, so they still fire if the
  // dialog unmounts mid-request. Dismissing is blocked while it is in flight.
  // A withdrawn submission takes no film, so a file still uploading in this
  // tab stops sending.
  const withdraw = () => {
    mutateAsync(view.id).then(
      () => {
        cancelCinemaSubmissionUpload(view.id);
        showToast(t("cinema:live.submissions.withdrawnToast"), "success");
        onClose();
      },
      () => {
        // The cause line reads the mutation's error.
      },
    );
  };
  const closeUnlessPending = () => {
    if (!isPending) onClose();
  };

  return (
    <ConfirmDialog
      open
      tone="destructive"
      title={t("cinema:live.submissions.withdrawTitle", { film: view.title })}
      description={
        view.isAccepted
          ? t("cinema:live.submissions.withdrawAcceptedBody", {
              film: view.title,
            })
          : t("cinema:live.submissions.withdrawBody")
      }
      confirmLabel={t("cinema:live.submissions.withdrawConfirmCta")}
      loading={isPending}
      onConfirm={withdraw}
      onClose={closeUnlessPending}
    >
      <CauseLine error={error} />
    </ConfirmDialog>
  );
}
