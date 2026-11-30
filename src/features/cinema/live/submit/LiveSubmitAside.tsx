import { FiArrowRight, FiCheck } from "react-icons/fi";
import { routes } from "../../../../app/routeMap";
import { Button } from "../../../../shared/components/ui";
import { useTranslation } from "../../../../shared/i18n/useTranslation";
import styles from "../../CinemaSubmitPage.module.css";
import liveStyles from "./LiveSubmit.module.css";

const ASIDE_POINT_KEYS = [
  "cinema:live.submit.aside.point1",
  "cinema:live.submit.aside.point2",
  "cinema:live.submit.aside.point3",
];

/** What happens after sending: three plain points and a way to the open calls. */
export function LiveSubmitAside() {
  const { t } = useTranslation();
  return (
    <aside className={styles.aside}>
      <div className={styles.saCard}>
        <h2 className={styles.saHead}>{t("cinema:live.submit.aside.title")}</h2>
        {ASIDE_POINT_KEYS.map((pointKey) => (
          <div key={pointKey} className={styles.saPoint}>
            <FiCheck size={16} aria-hidden />
            <div>{t(pointKey)}</div>
          </div>
        ))}
        <Button
          variant="ghost"
          size="sm"
          to={routes.cinemaOpenCalls}
          className={liveStyles.asideLink}
        >
          {t("cinema:live.submit.aside.openCallsCta")}{" "}
          <FiArrowRight aria-hidden />
        </Button>
      </div>
    </aside>
  );
}
