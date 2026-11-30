import { Translation } from "../../shared/i18n/Translation";
import { useTranslation } from "../../shared/i18n/useTranslation";
import styles from "./CinemaShortsPage.module.css";

export interface ShortsHeaderStat {
  k: string;
  v: string;
  note?: string;
}

/** Plum "Made here." banner. The live page passes no stats, so the text runs
 *  alone in one left-aligned column; the demo still passes its stat tiles. The
 *  sub line defaults to the demo copy. */
export function CinemaShortsHeader({
  stats = [],
  subKey = "cinema:shorts.header.sub",
}: {
  stats?: ShortsHeaderStat[];
  subKey?: string;
}) {
  const { t } = useTranslation();
  const hasStats = stats.length > 0;
  const innerClassName = hasStats
    ? styles.shInner
    : `${styles.shInner} ${styles.shInnerSingle}`;
  return (
    <section className={styles.header}>
      <div className={`wrap ${innerClassName}`}>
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
        {hasStats && (
          <div className={styles.shStats}>
            {stats.map((s) => (
              <div key={s.k} className={styles.shStat}>
                <div className={styles.k}>{s.k}</div>
                <div className={styles.v}>{s.v}</div>
                {s.note && <div className={styles.note}>{s.note}</div>}
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
