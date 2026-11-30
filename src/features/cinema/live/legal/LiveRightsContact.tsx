import { routes } from "../../../../app/routeMap";
import { Button } from "../../../../shared/components/ui";
import { useTranslation } from "../../../../shared/i18n/useTranslation";
import styles from "../../CinemaRightsPage.module.css";

/** The contact card at the foot of the live Rights page: write to our team, or
 *  send a film. The section id lets the side nav scroll to it. */
export function LiveRightsContact() {
  const { t } = useTranslation();
  return (
    <section id="contact" className={styles.contactCard}>
      <div className={styles.contactTitle}>
        {t("cinema:live.rights.contact.title")}
      </div>
      <div className={styles.contactBody}>
        {t("cinema:live.rights.contact.body")}
      </div>
      <div className={styles.contactActions}>
        <Button to={routes.contact}>
          {t("cinema:live.rights.contact.contactCta")}
        </Button>
        <Button variant="ghost-dark" to={routes.cinemaSubmit}>
          {t("cinema:live.rights.contact.submitCta")}
        </Button>
      </div>
    </section>
  );
}
