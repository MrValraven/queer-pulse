import { Link } from "react-router-dom";
import { FiArrowRight } from "react-icons/fi";
import { useTranslation } from "../../../../shared/i18n/useTranslation";
import { routes } from "../../../../app/routeMap";
import styles from "../../CinemaCuratorPage.module.css";

/** The live curator aside: a plain link on to every collection. The persona
 * page link sits in the hero; no notebook, contact or propose cards, those
 * stay demo only. */
export function LiveCuratorAside() {
  const { t } = useTranslation();
  return (
    <aside className={styles.aside}>
      <Link to={routes.cinemaCollections} className={styles.asideLink}>
        {t("cinema:live.curator.aside.collectionsCta")}
        <FiArrowRight aria-hidden />
      </Link>
    </aside>
  );
}
