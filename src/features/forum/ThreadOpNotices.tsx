import { FiGlobe, FiLock, FiMapPin } from "react-icons/fi";
import { useFormat } from "../../shared/i18n/format";
import { useTranslation } from "../../shared/i18n/useTranslation";
import { NEIGHBOURHOOD_OTHER_ID } from "./compose/composeNeighbourhoods.data";
import { DATE_AND_TIME } from "./threadNoticeFormats";
import styles from "./ThreadPage.module.css";

/** The catalog key for each language the composer can state. Anything else,
 *  including the null the older threads carry, has no label and renders as
 *  nothing, so the page never guesses. */
const LANGUAGE_KEY: Record<string, string> = {
  pt: "forum:opMeta.languagePt",
  en: "forum:opMeta.languageEn",
  both: "forum:opMeta.languageBoth",
};

/**
 * Where the thread is about and what it is written in.
 *
 * QUIET METADATA, deliberately: a line of small ink under the post, beside the
 * tags, kept quieter than the title. Neighbourhood names are
 * proper nouns and print verbatim; only the composer's trailing "Other" is UI
 * copy, so only it carries a key.
 */
export function ThreadOpMeta({
  neighbourhood,
  language,
}: {
  neighbourhood: string | null | undefined;
  language: string | null | undefined;
}) {
  const { t } = useTranslation();
  const languageKey = language ? LANGUAGE_KEY[language] : undefined;
  if (!neighbourhood && !languageKey) return null;
  return (
    <p className={styles.opMeta}>
      {neighbourhood && (
        <span className={styles.opMetaItem}>
          <FiMapPin aria-hidden="true" />
          {t("forum:opMeta.neighbourhood", {
            name:
              neighbourhood === NEIGHBOURHOOD_OTHER_ID
                ? t("forum:composePage.neighbourhood.other")
                : neighbourhood,
          })}
        </span>
      )}
      {languageKey && (
        <span className={styles.opMetaItem}>
          <FiGlobe aria-hidden="true" />
          {t("forum:opMeta.language", { language: t(languageKey) })}
        </span>
      )}
    </p>
  );
}

/**
 * Stands in for the reply composer once the AUTHOR's own deadline has passed.
 *
 * A moderator's lock and an author's closing date are different facts, so they
 * are two banners saying two things: this one carries no reprimand, because
 * nobody did anything wrong. Same plum-panel shape as the locked banner, and
 * the conversation above it stays fully readable.
 */
export function ThreadClosedBanner({
  closesAt,
}: {
  closesAt: string | null | undefined;
}) {
  const { t } = useTranslation();
  const format = useFormat();
  return (
    <div className={styles.lockedBanner} role="status">
      <FiLock className={styles.lockedIcon} aria-hidden="true" />
      <div>
        <p className={styles.lockedTitle}>{t("forum:closed.title")}</p>
        <p className={styles.lockedBody}>
          {closesAt
            ? t("forum:closed.bodyOn", {
                date: format.date(new Date(closesAt), DATE_AND_TIME),
              })
            : t("forum:closed.body")}
        </p>
      </div>
    </div>
  );
}
