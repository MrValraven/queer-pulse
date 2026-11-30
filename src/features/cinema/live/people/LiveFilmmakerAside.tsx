import { FiArrowRight } from "react-icons/fi";
import { Button } from "../../../../shared/components/ui";
import { useTranslation } from "../../../../shared/i18n/useTranslation";
import { routes } from "../../../../app/routeMap";
import { cinemaSubmitPath } from "../../cinemaPaths";
import styles from "../../CinemaFilmmakerPage.module.css";
import liveStyles from "../cinemaLive.module.css";

interface LiveFilmmakerAsideProps {
  filmCount: number;
}

/** The live filmmaker aside: where to find more films and how to send one. No
 * tips, earnings or splits; those never render in live. */
export function LiveFilmmakerAside({ filmCount }: LiveFilmmakerAsideProps) {
  const { t } = useTranslation();
  return (
    <aside className={styles.aside}>
      <div className={styles.asideCard}>
        <div className={styles.acHead}>
          {t("cinema:live.filmmaker.aside.filmsTitle")}
        </div>
        <div className={`${styles.acBody} ${liveStyles.asideBody}`}>
          {t("cinema:filmmaker.main.filmsTotal", { count: filmCount })}
        </div>
        <Button variant="ghost" to={routes.cinemaBrowse}>
          {t("cinema:live.filmmaker.aside.browseCta")}
        </Button>
      </div>

      <div className={styles.asideCard}>
        <div className={styles.acHead}>
          {t("cinema:live.filmmaker.aside.submitTitle")}
        </div>
        <div className={`${styles.acBody} ${liveStyles.asideBody}`}>
          {t("cinema:live.filmmaker.aside.submitBody")}
        </div>
        <Button variant="ghost" to={cinemaSubmitPath()}>
          {t("cinema:live.filmmaker.aside.submitCta")}{" "}
          <FiArrowRight aria-hidden />
        </Button>
      </div>
    </aside>
  );
}
