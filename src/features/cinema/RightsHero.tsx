import { Translation } from "../../shared/i18n/Translation";
import { useTranslation } from "../../shared/i18n/useTranslation";
import styles from "./CinemaRightsPage.module.css";
import { shortVersionRows, type ShortRow } from "./cinemaRights.data";

interface RightsHeroProps {
  rows?: ShortRow[];
  eyebrowKey?: string;
  titleKey?: string;
  subKey?: string;
  shortHeadingKey?: string;
}

export function RightsHero({
  rows = shortVersionRows,
  eyebrowKey = "cinema:rights.hero.eyebrow",
  titleKey = "cinema:rights.hero.title",
  subKey = "cinema:rights.hero.sub",
  shortHeadingKey = "cinema:rights.hero.shortVersionHeading",
}: RightsHeroProps) {
  const { t } = useTranslation();
  return (
    <section className={styles.header}>
      <div className={`wrap ${styles.headInner}`}>
        <div>
          <div className={styles.headEb}>{t(eyebrowKey)}</div>
          <h1 className={styles.headTitle}>
            <Translation i18nKey={titleKey} components={{ em: <em /> }} />
          </h1>
          <p className={styles.headSub}>
            <Translation i18nKey={subKey} components={{ em: <em /> }} />
          </p>
        </div>
        <div className={styles.shortCard}>
          <div className={styles.shortHead}>{t(shortHeadingKey)}</div>
          {rows.map((row) => (
            <div key={row.labelKey} className={styles.shortRow}>
              <span className={styles.shortK}>{t(row.labelKey)}</span>
              <span className={styles.shortV}>
                <Translation
                  i18nKey={row.valueKey}
                  components={{ em: <em /> }}
                />
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
