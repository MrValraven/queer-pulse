import { useNavigate } from "react-router-dom";
import { SuccessPanel } from "../../shared/components/ui";
import { useTranslation } from "../../shared/i18n/useTranslation";
import { useCinemaSource } from "./api/useCinemaSource";
import { routes } from "../../app/routeMap";
import { CinemaShell } from "./CinemaShell";
import { CinemaSubmitHeader } from "./CinemaSubmitHeader";
import { DemoCinemaSubmitPage } from "./CinemaSubmitDemo";
import styles from "./CinemaSubmitPage.module.css";

/** The showcase renders the mock wizard. Live renders the honest coming-soon
 * state until the live wizard (`LiveCinemaSubmitPage`) is mounted by the
 * routes. */
export function CinemaSubmitPage() {
  const { capabilities } = useCinemaSource();
  if (capabilities.hasShowcasePages) return <DemoCinemaSubmitPage />;
  return (
    <CinemaShell>
      <div className={styles.surface}>
        <CinemaSubmitHeader />
        <section className={styles.subBody}>
          <div className={`wrap ${styles.sbInner}`}>
            <SubmitComingSoon />
          </div>
        </section>
      </div>
    </CinemaShell>
  );
}

/** Live-mode honest state: there is no submission endpoint yet, so we never
 *  render the stepper. Mirrors the DonateComingSoon plum-panel pattern. */
function SubmitComingSoon() {
  const navigate = useNavigate();
  const { t } = useTranslation();
  return (
    <div className={styles.statusFrame}>
      <SuccessPanel
        title={t("cinema:submit.comingSoon.title")}
        em={t("cinema:submit.comingSoon.em")}
        onClose={() => void navigate(routes.cinema)}
        closeLabel={t("cinema:submit.comingSoon.closeLabel")}
      >
        {t("cinema:submit.comingSoon.body")}
      </SuccessPanel>
    </div>
  );
}
