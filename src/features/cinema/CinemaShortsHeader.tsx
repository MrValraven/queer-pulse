import { Translation } from "../../shared/i18n/Translation";
import { useTranslation } from "../../shared/i18n/useTranslation";
import styles from "./CinemaShortsPage.module.css";

export interface ShortsHeaderStat {
  k: string;
  v: string;
  note?: string;
}

/** Plum "Made here." banner with the stat tiles. The stats block renders only
 *  when stats are passed; the sub line defaults to the demo copy. */
export function CinemaShortsHeader({
  stats = [],
  subKey = "cinema:shorts.header.sub",
}: {
  stats?: ShortsHeaderStat[];
  subKey?: string;
}) {
  const { t } = useTranslation();
  return (
    <section className={styles.header}>
      <div className={`wrap ${styles.shInner}`}>
        <div>
          <div className={styles.shEb}>
            <span className={styles.live} aria-hidden />
            {t("cinema:shorts.header.eyebrow")}
          </div>
          <h1 className={styles.shTitle}>
            <Translation
              i18nKey="cinema:madeHere.title"
              components={{ em: <em /> }}
            />
            .
          </h1>
          <p className={styles.shSub}>
            <Translation i18nKey={subKey} components={{ em: <em /> }} />
          </p>
        </div>
        {stats.length > 0 && (
          <div className={styles.shStats}>
            {stats.map((s) => (
              <div key={s.k} className={styles.shStat}>
                <div className={styles.k}>{s.k}</div>
                <div className={styles.v}>
                  <em>{s.v}</em>
                </div>
                {s.note && <div className={styles.note}>{s.note}</div>}
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
