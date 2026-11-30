import type { ReactNode } from "react";
import { Translation } from "../../shared/i18n/Translation";
import { useTranslation } from "../../shared/i18n/useTranslation";
import { PROMISE_ROWS } from "./cinemaSubmit.data";
import styles from "./CinemaSubmitPage.module.css";

interface CinemaSubmitHeaderProps {
  /** Catalog key of the subtitle line. */
  subKey?: string;
  /** Optional right-hand panel (the demo passes `SubmitPromisePanel`). */
  aside?: ReactNode;
}

/** Light header band of the submit pages: eyebrow, title, subtitle, and an
 * optional aside panel on the right. */
export function CinemaSubmitHeader({
  subKey = "cinema:submit.header.sub",
  aside,
}: CinemaSubmitHeaderProps) {
  const { t } = useTranslation();
  return (
    <section className={styles.subHeader}>
      <div className={`wrap ${styles.shInner}`}>
        <div>
          <div className={styles.shEb}>{t("cinema:submit.header.eyebrow")}</div>
          <h1 className={styles.shTitle}>
            <Translation
              i18nKey="cinema:submit.header.title"
              components={{ em: <em /> }}
            />
          </h1>
          <p className={styles.shSub}>{t(subKey)}</p>
        </div>
        {aside}
      </div>
    </section>
  );
}

/** The "promise in numbers" panel (demo only: it carries the revenue terms). */
export function SubmitPromisePanel() {
  const { t } = useTranslation();
  return (
    <div className={styles.promise}>
      <div className={styles.spHead}>{t("cinema:submit.promise.heading")}</div>
      {PROMISE_ROWS.map((r) => (
        <div key={r.labelKey} className={styles.spRow}>
          <span className="k">{t(r.labelKey)}</span>
          <span className="v">
            {r.valueKey ? (
              <Translation i18nKey={r.valueKey} components={{ em: <em /> }} />
            ) : (
              <>
                {r.pre}
                <em>{r.em}</em>
                {r.post}
              </>
            )}
          </span>
        </div>
      ))}
      <div className={styles.spNote}>{t("cinema:submit.promise.note")}</div>
    </div>
  );
}
