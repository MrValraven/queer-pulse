import { useFormat } from "../../../../shared/i18n/format";
import { useTranslation } from "../../../../shared/i18n/useTranslation";
import type { CinemaTerms } from "../../api/cinema.types";
import { TERMS_TRANSLATION_KEYS } from "../../cinemaLabels";
import styles from "./LiveSubmit.module.css";

const DATE_ONLY = /^\d{4}-\d{2}-\d{2}$/;

/**
 * The screening agreement exactly as the server holds it: its version and
 * effective date, then the English text, which is the record. In Portuguese a
 * catalog translation of that same version follows, marked as a reference; a
 * version with no translation shows the English record alone.
 */
export function LiveTermsText({
  terms,
  isOnDark = false,
}: {
  terms: CinemaTerms;
  /** True on the dark Rights page, where the version line and note need cream text. */
  isOnDark?: boolean;
}) {
  const { t, language } = useTranslation();
  const fmt = useFormat();
  // A plain date reads as UTC midnight, so it is formatted in UTC to keep the day.
  const effectiveDate = fmt.date(new Date(terms.effectiveFrom), {
    dateStyle: "long",
    ...(DATE_ONLY.test(terms.effectiveFrom) ? { timeZone: "UTC" } : {}),
  });
  const translationKey = TERMS_TRANSLATION_KEYS[terms.version];
  const isTranslationShown = language === "pt" && translationKey !== undefined;

  return (
    <div>
      <p
        className={`${styles.termsMeta} ${isOnDark ? styles.termsMetaOnDark : ""}`}
      >
        {t("cinema:live.submit.review.termsVersion", {
          version: terms.version,
          date: effectiveDate,
        })}
      </p>
      <div className={styles.termsText} lang="en">
        {terms.text}
      </div>
      {isTranslationShown && (
        <>
          <p
            className={`${styles.termsNote} ${isOnDark ? styles.termsNoteOnDark : ""}`}
          >
            {t("cinema:live.terms.translationNote")}
          </p>
          <div className={styles.termsText}>{t(translationKey)}</div>
        </>
      )}
    </div>
  );
}
