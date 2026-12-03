import { Translation } from "../../shared/i18n/Translation";
import { useTranslation } from "../../shared/i18n/useTranslation";
import { type Promise as SafeSpacePromise } from "./safeSpaces";
import { SafeSpaceTickIcon } from "./SafeSpaceTickIcon";
import styles from "./SafeSpaceTrust.module.css";

/**
 * "What you can rely on here": the promises list of a verified safe space,
 * rendered by the directory detail page's inline trust section
 * (`DirectorySpaceTrust`).
 */
export function SafeSpacePromisesList({
  promises,
}: {
  promises: SafeSpacePromise[];
}) {
  const { t } = useTranslation();
  return (
    <section className={styles.sec}>
      <h2>
        <Translation
          i18nKey="safety:spaces.detail.relyTitle"
          components={{ em: <em /> }}
        />
      </h2>
      <p className={styles.secSub}>{t("safety:spaces.detail.relySub")}</p>
      <div className={styles.promises}>
        {promises.map((promise) => (
          <div className={styles.promise} key={promise.title}>
            <div className={styles.check}>
              <SafeSpaceTickIcon />
            </div>
            <div>
              <b>{promise.title}</b>
              <span>{promise.desc}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
