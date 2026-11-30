import { FiCheck } from "react-icons/fi";
import { routes } from "../../../app/routeMap";
import { Button } from "../../../shared/components/ui";
import { PageShell } from "../../../shared/components/layout";
import { Translation } from "../../../shared/i18n/Translation";
import { useTranslation } from "../../../shared/i18n/useTranslation";
import { PageMeta } from "../../../shared/seo";
import { useCinemaAccess } from "../api/useCinemaAccess";
import heroStyles from "../CinemaMembershipPage.module.css";
import { LIVE_MEMBERSHIP_STEP_KEYS } from "./legal/liveInfo.data";
import styles from "./legal/liveInfo.module.css";

/** Splits a heading so its last word can carry the coral italic accent. */
function splitLastWord(heading: string): { lead: string; accent: string } {
  const lastSpace = heading.lastIndexOf(" ");
  if (lastSpace === -1) return { lead: "", accent: heading };
  return {
    lead: heading.slice(0, lastSpace + 1),
    accent: heading.slice(lastSpace + 1),
  };
}

/** The Membership page in live mode: a short "how access works" page. Cinema
 *  is free for invited members, so there is a status line for members who
 *  already have access and the four steps of how access is granted. */
export function LiveCinemaMembershipPage() {
  const { t } = useTranslation();
  const { hasAccess } = useCinemaAccess();
  const accessTitle = splitLastWord(
    t("cinema:live.membership.status.hasAccess"),
  );

  return (
    <PageShell>
      <PageMeta
        title={t("cinema:live.membership.metaTitle")}
        description={t("cinema:live.membership.hero.sub")}
        noIndex
      />
      <section className={heroStyles.hero}>
        <div className="wrap">
          <div className={heroStyles.eb}>
            <span className="live" /> {t("cinema:live.membership.hero.eyebrow")}
          </div>
          <h1 className={heroStyles.title}>
            <Translation
              i18nKey="cinema:live.membership.hero.title"
              components={{ em: <em /> }}
            />
          </h1>
          <p className={heroStyles.sub}>
            {t("cinema:live.membership.hero.sub")}
          </p>
        </div>
      </section>

      {hasAccess && (
        <section className={styles.statusSection}>
          <div className={`wrap ${styles.statusWrap}`}>
            <div className={styles.accessPanel}>
              <div className={styles.accessIcon}>
                <FiCheck aria-hidden />
              </div>
              <h2 className={styles.accessTitle}>
                {accessTitle.lead}
                <em>{accessTitle.accent}</em>
              </h2>
              <p className={styles.accessBody}>
                {t("cinema:live.membership.status.hasAccessBody")}
              </p>
              <Button size="lg" variant="ghost-dark" to={routes.cinemaBrowse}>
                {t("cinema:live.membership.status.browseCta")}
              </Button>
            </div>
          </div>
        </section>
      )}

      <section className={styles.steps}>
        <div className="wrap">
          <div className={styles.stepsHead}>
            <h2>
              <Translation
                i18nKey="cinema:live.membership.stepsTitle"
                components={{ em: <em /> }}
              />
            </h2>
          </div>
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
    </PageShell>
  );
}
