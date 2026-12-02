import { useNavigate } from "react-router-dom";
import { routes } from "../../../../app/routeMap";
import { Button, SuccessPanel } from "../../../../shared/components/ui";
import { useTranslation } from "../../../../shared/i18n/useTranslation";
import styles from "../../CinemaSubmitPage.module.css";
import { CinemaUploadProgress } from "../../upload/CinemaUploadProgress";
import { useCinemaSubmissionUpload } from "../../upload/useCinemaSubmissionUpload";
import liveStyles from "./LiveSubmit.module.css";

interface LiveSubmitDoneProps {
  onAnother: () => void;
  /** The submission whose film file uploads from this tab, or null when the
   * film came as a screener link. */
  uploadSubmissionId: string | null;
}

/** The note and the live progress of the film file, shown only while this tab
 * holds an upload for the submission. */
function DoneUpload({ submissionId }: { submissionId: string }) {
  const { t } = useTranslation();
  const upload = useCinemaSubmissionUpload(submissionId);
  if (upload === null) return null;
  return (
    <div className={liveStyles.doneUpload}>
      <p className={liveStyles.afterSendNote}>
        {t("cinema:live.submit.done.uploadNote")}
      </p>
      <CinemaUploadProgress submissionId={submissionId} />
    </div>
  );
}

/** After a submission lands: the film file's upload when there is one, what
 * happens next, a way to the member's submissions, and a way to send another
 * film. */
export function LiveSubmitDone({
  onAnother,
  uploadSubmissionId,
}: LiveSubmitDoneProps) {
  const navigate = useNavigate();
  const { t } = useTranslation();
  return (
    <>
      {uploadSubmissionId !== null && (
        <DoneUpload submissionId={uploadSubmissionId} />
      )}
      <div className={styles.statusFrame}>
        <SuccessPanel
          title={t("cinema:live.submit.done.title")}
          em={t("cinema:live.submit.done.em")}
          onClose={() => void navigate(routes.cinemaSubmitMine)}
          closeLabel={t("cinema:live.submit.done.mySubmissionsCta")}
          steps={[
            t("cinema:live.submit.done.step1"),
            t("cinema:live.submit.done.step2"),
            t("cinema:live.submit.done.step3"),
          ]}
          footer={
            <Button variant="ghost-dark" onClick={onAnother}>
              {t("cinema:live.submit.done.anotherCta")}
            </Button>
          }
        >
          {t("cinema:live.submit.done.body")}
        </SuccessPanel>
      </div>
    </>
  );
}
