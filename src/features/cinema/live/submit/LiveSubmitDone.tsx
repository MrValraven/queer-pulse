import { useNavigate } from "react-router-dom";
import { routes } from "../../../../app/routeMap";
import { Button, SuccessPanel } from "../../../../shared/components/ui";
import { useTranslation } from "../../../../shared/i18n/useTranslation";
import styles from "../../CinemaSubmitPage.module.css";

/** After a submission lands: what happens next, a way to the member's
 * submissions, and a way to send another film. */
export function LiveSubmitDone({ onAnother }: { onAnother: () => void }) {
  const navigate = useNavigate();
  const { t } = useTranslation();
  return (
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
  );
}
