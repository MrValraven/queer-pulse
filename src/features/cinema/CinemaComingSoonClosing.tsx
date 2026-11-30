import { useId } from "react";
import { FiArrowLeft, FiArrowRight } from "react-icons/fi";
import { routes } from "../../app/routeMap";
import { useAuth } from "../../app/providers/authContext";
import { JoinCta } from "../auth/JoinCta";
import { Button } from "../../shared/components/ui";
import { Translation } from "../../shared/i18n/Translation";
import { useTranslation } from "../../shared/i18n/useTranslation";
import { CinemaComingSoonAccessRequest } from "./CinemaComingSoonAccessRequest";
import styles from "./CinemaComingSoonClosing.module.css";

/**
 * Closing scene of the Cinema teaser: a marquee panel with two rows of dim
 * bulbs, lit from behind by the last of the projector's glow. It carries the
 * ask for a place in Cinema's hand-picked opening: a signed-in member
 * requests access (or sees they are on the list), a signed-out visitor
 * requests an invite. The magazine, the neighbouring surface that already
 * publishes, and back home sit in one row beneath it. No offer is made here:
 * the cinema has nothing on sale.
 */
export function CinemaComingSoonClosing() {
  const { t } = useTranslation();
  const { loggedIn } = useAuth();
  const titleId = useId();
  return (
    <section className={styles.closing} aria-labelledby={titleId}>
      <div className={styles.glow} aria-hidden="true" />
      <div className={styles.marquee}>
        <span
          className={`${styles.bulbs} ${styles.bulbsTop}`}
          aria-hidden="true"
        />
        <h2 id={titleId} className={styles.title}>
          <Translation
            i18nKey="cinema:comingSoon.closing.title"
            components={{ em: <em /> }}
          />
        </h2>
        <p className={styles.body}>{t("cinema:access.teaser.body")}</p>
        <div className={styles.primary}>
          {loggedIn ? (
            <CinemaComingSoonAccessRequest />
          ) : (
            <JoinCta
              source="cinema_landing"
              size="lg"
              className={`${styles.action} ${styles.primaryAction}`}
              wrapperClassName={styles.primaryWrapper}
              hasArrow
              hasNextStepLine
            />
          )}
        </div>
        <div className={styles.actions}>
          <Button
            variant="ghost-dark"
            size="lg"
            to={routes.magazine}
            className={styles.action}
          >
            {t("cinema:comingSoon.magazineCta")}
            <FiArrowRight aria-hidden="true" />
          </Button>
          <Button
            variant="ghost-dark"
            size="lg"
            to={routes.homepage}
            className={styles.action}
          >
            <FiArrowLeft aria-hidden="true" />
            {t("cinema:comingSoon.backHome")}
          </Button>
        </div>
        <span
          className={`${styles.bulbs} ${styles.bulbsBottom}`}
          aria-hidden="true"
        />
      </div>
    </section>
  );
}
