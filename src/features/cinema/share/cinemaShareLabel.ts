import { shared as enShared } from "../../../shared/i18n/catalogs/en/shared";
import { shared as ptShared } from "../../../shared/i18n/catalogs/pt/shared";
import { detectLanguage, intlLocale } from "../../../shared/i18n/locale";
import { resolveEntry } from "../../../shared/i18n/translate";
import type { Catalog, Language } from "../../../shared/i18n/types";

const LABEL_PATH = "cinemaShare.film";

const SHARED_CATALOGS: Readonly<Record<Language, Catalog>> = {
  en: enShared,
  pt: ptShared,
};

/** The label of a shared film card, as an i18n key. */
export const CINEMA_SHARE_LABEL_KEY = `shared:${LABEL_PATH}`;

/** The same label without a hook, for paths with no translator in scope.
 *  English is the fallback, as everywhere else. */
export function cinemaShareLabelText(
  language: Language = detectLanguage(),
): string {
  return (
    resolveEntry(SHARED_CATALOGS[language], LABEL_PATH, intlLocale(language)) ??
    resolveEntry(enShared, LABEL_PATH, "en") ??
    CINEMA_SHARE_LABEL_KEY
  );
}
