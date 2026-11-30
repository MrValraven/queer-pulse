import { Translation } from "../../shared/i18n/Translation";
import { useFormat } from "../../shared/i18n/format";
import { useTranslation } from "../../shared/i18n/useTranslation";
import styles from "./FilmPage.module.css";

/** Demo-only: the revenue split explainer band between the body and related films. */
export function FilmSplitBand() {
  const { t } = useTranslation();
  const fmt = useFormat();
  return (
    <section className={styles.splitBand}>
      <div className={`wrap ${styles.splitInner}`}>
        <div>
          <div className={styles.eb}>{t("cinema:film.split.eyebrow")}</div>
          <h2>
            <Translation
              i18nKey="cinema:film.split.title"
              components={{ em: <em /> }}
            />
          </h2>
          <p>{t("cinema:film.split.body")}</p>
        </div>
        <div className={styles.splitBar}>
          <div className={styles.sbTitle}>
            {t("cinema:film.split.breakdownHeading", {
              price: fmt.currency(3),
            })}
          </div>
          <div className={styles.sbAmount}>
            {t("cinema:film.split.amountTo", {
              amount: fmt.currency(2.4),
              name: "Maria",
            })}
          </div>
          <div className={styles.sbBar}>
            <div className={`${styles.sbSeg} ${styles.fm}`}>
              {t("cinema:about.split.legend.filmmaker")}
            </div>
            <div className={`${styles.sbSeg} ${styles.pay}`}>12%</div>
            <div className={`${styles.sbSeg} ${styles.host}`}>8%</div>
          </div>
          <div className={styles.sbLegend}>
            <div>
              <span className={styles.v}>{fmt.currency(2.4)}</span>
              {t("cinema:about.split.legend.filmmaker")}
            </div>
            <div>
              <span className={styles.v}>{fmt.currency(0.36)}</span>
              {t("cinema:about.split.legend.paymentFees")}
            </div>
            <div>
              <span className={styles.v}>{fmt.currency(0.24)}</span>
              {t("cinema:about.split.legend.hosting")}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
