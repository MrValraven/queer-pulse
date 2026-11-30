import { useTranslation } from "../../shared/i18n/useTranslation";
import { Translation } from "../../shared/i18n/Translation";
import styles from "./ReadingGroupsPage.module.css";

/** The book clubs directory's plum header: the title, the pitch and the
 *  three promises under it. */
export function ReadingGroupsHero() {
  const { t } = useTranslation();
  return (
    <header className={styles.hero} data-plum>
      <div className="wrap">
        <div className={styles.eye}>
          {t("community:readingGroups.hero.eye")}
        </div>
        <h1 className={styles.title}>
          {t("community:readingGroups.hero.titleLine1")}
          <br />
          <Translation
            i18nKey="community:readingGroups.hero.titleLine2"
            components={{ em: <em /> }}
          />
        </h1>
        <p className={styles.sub}>{t("community:readingGroups.hero.sub")}</p>
        <div className={styles.why}>
          <div className={styles.w}>
            <strong>{t("community:readingGroups.why.curated.title")}</strong>
            <span>{t("community:readingGroups.why.curated.desc")}</span>
          </div>
          <div className={styles.w}>
            <strong>{t("community:readingGroups.why.small.title")}</strong>
            <span>{t("community:readingGroups.why.small.desc")}</span>
          </div>
          <div className={styles.w}>
            <strong>{t("community:readingGroups.why.mixed.title")}</strong>
            <span>{t("community:readingGroups.why.mixed.desc")}</span>
          </div>
        </div>
      </div>
    </header>
  );
}
