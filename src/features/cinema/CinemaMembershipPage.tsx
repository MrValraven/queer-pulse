import { CinemaShell } from "./CinemaShell";
import { Translation } from "../../shared/i18n/Translation";
import { useTranslation } from "../../shared/i18n/useTranslation";
import { useCinemaSource } from "./api/useCinemaSource";
import { LiveCinemaMembershipPage } from "./live/LiveCinemaMembershipPage";
import {
  CinemaMembershipTiers,
  CinemaMembershipPays,
  CinemaMembershipLedger,
} from "./CinemaMembershipPays";
import styles from "./CinemaMembershipPage.module.css";

/**
 * The showcase keeps the full mock page; live renders the live Membership
 * page.
 */
export function CinemaMembershipPage() {
  const { capabilities } = useCinemaSource();
  if (!capabilities.hasShowcasePages) return <LiveCinemaMembershipPage />;
  return <DemoCinemaMembershipPage />;
}

export function DemoCinemaMembershipPage() {
  const { t } = useTranslation();
  return (
    <CinemaShell>
      <section className={styles.hero}>
        <div className="wrap">
          <div className={styles.eb}>
            <span className={styles.live} aria-hidden />{" "}
            {t("cinema:membership.hero.eyebrow")}
          </div>
          <h1 className={styles.title}>
            <Translation
              i18nKey="cinema:membership.hero.title"
              components={{ em: <em /> }}
            />
          </h1>
          <p className={styles.sub}>{t("cinema:membership.hero.sub")}</p>
        </div>
      </section>

      <CinemaMembershipTiers />
      <CinemaMembershipPays />
      <CinemaMembershipLedger />
    </CinemaShell>
  );
}
