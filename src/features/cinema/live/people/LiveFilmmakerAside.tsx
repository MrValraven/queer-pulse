import { Link } from "react-router-dom";
import { FiArrowRight } from "react-icons/fi";
import { Button } from "../../../../shared/components/ui";
import { useTranslation } from "../../../../shared/i18n/useTranslation";
import { routes } from "../../../../app/routeMap";
import { cinemaSubmitPath } from "../../cinemaPaths";
import styles from "../../CinemaFilmmakerPage.module.css";
import liveStyles from "../cinemaLive.module.css";

/** The live filmmaker aside: how to send a film, then a plain link on to
 * every film. The film count lives in the filmography head only. No tips,
 * earnings or splits; those never render in live. */
export function LiveFilmmakerAside() {
  const { t } = useTranslation();
  return (
    <aside className={styles.aside}>
      <div className={styles.asideCard}>
        <div className={styles.acHead}>
          {t("cinema:live.filmmaker.aside.submitTitle")}
        </div>
        <div className={`${styles.acBody} ${liveStyles.asideBody}`}>
          {t("cinema:live.filmmaker.aside.submitBody")}
        </div>
        <Button variant="ghost-dark" to={cinemaSubmitPath()}>
          {t("cinema:live.filmmaker.aside.submitCta")}{" "}
          <FiArrowRight aria-hidden />
        </Button>
      </div>
      <Link to={routes.cinemaBrowse} className={styles.asideLink}>
        {t("cinema:live.filmmaker.aside.browseCta")}
        <FiArrowRight aria-hidden />
      </Link>
    </aside>
  );
}
