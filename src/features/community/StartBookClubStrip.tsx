import { routes } from "../../app/routeMap";
import { Button } from "../../shared/components/ui";
import { useTranslation } from "../../shared/i18n/useTranslation";
import styles from "./ReadingGroupsPage.module.css";

/**
 * The plum card at the foot of the directory that sends a member to the
 * "Start a book club" form. The club opens the moment the form is saved, so
 * this card carries no form of its own.
 */
export function StartBookClubStrip() {
  const { t } = useTranslation();

  return (
    <section className={styles.startStrip} aria-labelledby="rg-start-title">
      <div className={styles.ssText}>
        <h3 id="rg-start-title">{t("community:readingGroups.start.title")}</h3>
        <p>{t("community:readingGroups.start.body")}</p>
      </div>
      <Button
        to={routes.startBookClub}
        variant="primary"
        size="lg"
        className={styles.ssCta}
      >
        {t("community:readingGroups.start.cta")}
      </Button>
    </section>
  );
}
