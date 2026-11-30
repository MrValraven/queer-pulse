import type { ReactNode } from "react";
import { Translation } from "../../shared/i18n/Translation";
import { useFormat } from "../../shared/i18n/format";
import { useTranslation } from "../../shared/i18n/useTranslation";
import { heroStats } from "./openCalls.data";
import styles from "./CinemaOpenCalls.module.css";

interface CinemaOpenCallsHeroProps {
  /** Open calls. Omitted while unknown: the eyebrow line is left out. */
  count?: number;
  /** Catalog key of the sub line. Defaults to the demo copy. */
  subKey?: string;
  /** Right-hand aside. Omitted: no aside. */
  sidebar?: ReactNode;
}

export function CinemaOpenCallsHero({
  count,
  subKey = "cinema:openCalls.hero.sub",
  sidebar,
}: CinemaOpenCallsHeroProps) {
  const { t } = useTranslation();
  return (
    <section className={styles.hero}>
      <div
        className={`wrap ${styles.heroInner} ${sidebar ? "" : styles.heroInnerSingle}`}
      >
        <div>
          {count === undefined ? null : (
            <div className={styles.heroEb}>
              <span className={styles.live} aria-hidden />
              {t("cinema:openCallsStrip.eyebrow", { count })}
            </div>
          )}
          <h1 className={styles.heroTitle}>
            <Translation
              i18nKey="cinema:openCallsStrip.title"
              components={{ em: <em /> }}
            />
          </h1>
          <p className={styles.heroSub}>
            <Translation i18nKey={subKey} components={{ em: <em /> }} />
          </p>
        </div>
        {sidebar}
      </div>
    </section>
  );
}

/** The demo season stats aside. */
export function OpenCallsSeasonSidebar() {
  const { t } = useTranslation();
  const fmt = useFormat();
  return (
    <aside className={styles.sidebar}>
      <div className={styles.sidebarHead}>
        <span className={styles.live} aria-hidden />
        {t("cinema:openCalls.hero.seasonLabel")}
      </div>
      {heroStats.map((row) => (
        <div key={row.labelKey} className={styles.sidebarRow}>
          <span className={styles.k}>{t(row.labelKey)}</span>
          <span className={styles.v}>{row.v}</span>
        </div>
      ))}
      <p className={styles.sidebarNote}>
        {t("cinema:openCalls.hero.sidebarNote", {
          amount: fmt.currency(1.4),
        })}
      </p>
    </aside>
  );
}
