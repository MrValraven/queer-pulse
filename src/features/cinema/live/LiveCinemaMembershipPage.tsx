import { FiCheck } from "react-icons/fi";
import { routes } from "../../../app/routeMap";
import { Button } from "../../../shared/components/ui";
import { Translation } from "../../../shared/i18n/Translation";
import { useTranslation } from "../../../shared/i18n/useTranslation";
import { PageMeta } from "../../../shared/seo";
import { useCinemaAccess } from "../api/useCinemaAccess";
import { CinemaShell } from "../CinemaShell";
import styles from "../CinemaMembershipPage.module.css";
import { LIVE_MEMBERSHIP_STEP_KEYS } from "./legal/liveInfo.data";

/** The Membership page in live mode: a short "how access works" page. Cinema
 *  is free for invited members, so there is a status line for members who
 *  already have access and the four steps of how access is granted. */
export function LiveCinemaMembershipPage() {
  const { t } = useTranslation();
  const { hasAccess } = useCinemaAccess();

  return (
    <CinemaShell>
      <PageMeta
        title={t("cinema:live.membership.metaTitle")}
        description={t("cinema:live.membership.hero.sub")}
        noIndex
      />
      <section className={styles.hero}>
        <div className="wrap">
          <div className={styles.eb}>
            <span className={styles.live} aria-hidden />{" "}
            {t("cinema:live.membership.hero.eyebrow")}
          </div>
          <h1 className={styles.title}>
            <Translation
              i18nKey="cinema:live.membership.hero.title"
              components={{ em: <em /> }}
            />
          </h1>
          <p className={styles.sub}>{t("cinema:live.membership.hero.sub")}</p>
        </div>
      </section>

      {hasAccess && (
        <section className={styles.statusSection}>
          <div className="wrap">
            <div className={styles.accessPanel}>
              <div className={styles.accessIcon}>
                <FiCheck aria-hidden />
              </div>
              <div className={styles.accessText}>
                <h2 className={styles.accessTitle}>
                  {t("cinema:live.membership.status.hasAccess")}
                </h2>
                <p className={styles.accessBody}>
                  {t("cinema:live.membership.status.hasAccessBody")}
                </p>
              </div>
              <Button
                variant="ghost-dark"
                to={routes.cinemaBrowse}
                className={styles.accessCta}
              >
                {t("cinema:live.membership.status.browseCta")}
              </Button>
            </div>
          </div>
        </section>
      )}

      <section className={styles.steps}>
        <div className={`wrap ${styles.stepsLayout}`}>
          <h2 className={styles.stepsTitle}>
            <Translation
              i18nKey="cinema:live.membership.stepsTitle"
              components={{ em: <em /> }}
            />
          </h2>
          <ol className={styles.stepList}>
            {LIVE_MEMBERSHIP_STEP_KEYS.map((stepKey, index) => (
              <li key={stepKey} className={styles.step}>
                <span className={styles.stepNum} aria-hidden>
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className={styles.stepText}>{t(stepKey)}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </CinemaShell>
  );
}
