import { FiArrowRight } from "react-icons/fi";
import { Button } from "../../../../shared/components/ui";
import { useTranslation } from "../../../../shared/i18n/useTranslation";
import { personaPath, routes } from "../../../../app/routeMap";
import styles from "../../CinemaCuratorPage.module.css";
import liveStyles from "../cinemaLive.module.css";

interface LiveCuratorAsideProps {
  handle: string;
}

/** The live curator aside: the curator's persona page and every collection.
 * No notebook, contact or propose cards; those stay demo only. */
export function LiveCuratorAside({ handle }: LiveCuratorAsideProps) {
  const { t } = useTranslation();
  return (
    <aside className={styles.aside}>
      <div className={styles.ca}>
        <div className={styles.caHead}>
          {t("cinema:live.curator.aside.title")}
        </div>
        <div className={liveStyles.stackTight}>
          <Button variant="ghost" to={personaPath(handle)}>
            {t("cinema:live.curator.aside.personaCta")}
          </Button>
          <Button variant="ghost" to={routes.cinemaCollections}>
            {t("cinema:live.curator.aside.collectionsCta")}{" "}
            <FiArrowRight aria-hidden />
          </Button>
        </div>
      </div>
    </aside>
  );
}
