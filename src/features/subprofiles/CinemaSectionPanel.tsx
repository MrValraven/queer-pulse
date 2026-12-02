import { Button, Collapse } from "../../shared/components/ui";
import { useTranslation } from "../../shared/i18n/useTranslation";
import { routes } from "../../app/routeMap";
import { useCinemaAccess } from "../cinema/api/useCinemaAccess";
import styles from "./CinemaSectionPanel.module.css";

/**
 * Above the filmography list of a filmmaker persona, for an owner with a
 * Cinema grant: films credited to the persona in Cinema show on the page by
 * themselves, and credits are claimed and tagged on My credits. Nothing for a
 * member without a grant.
 */
export function CinemaSectionPanel() {
  const { t } = useTranslation();
  const { hasAccess } = useCinemaAccess();
  return (
    <Collapse isOpen={hasAccess}>
      <div className={styles.block}>
        <h5 className={styles.title}>{t("subprofiles:cinema.panelTitle")}</h5>
        <p className={styles.body}>{t("subprofiles:cinema.panelBody")}</p>
        <Button variant="ghost" to={routes.cinemaMyCredits}>
          {t("subprofiles:cinema.panelCta")}
        </Button>
      </div>
    </Collapse>
  );
}
