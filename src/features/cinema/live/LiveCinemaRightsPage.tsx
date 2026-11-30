import { useMemo } from "react";
import { SkeletonBlock } from "../../../shared/components/ui";
import { Translation } from "../../../shared/i18n/Translation";
import { useTranslation } from "../../../shared/i18n/useTranslation";
import { PageMeta } from "../../../shared/seo";
import { useCinemaSubmissionTerms } from "../api/useCinemaSubmissions";
import type { RightsSection } from "../cinemaRights.data";
import { CinemaShell } from "../CinemaShell";
import rightsStyles from "../CinemaRightsPage.module.css";
import { RightsHero } from "../RightsHero";
import { FaqSection } from "../RightsFaqParts";
import { RightsSideNav } from "../RightsSideNav";
import { CinemaQueryState } from "./CinemaQueryState";
import { LiveRightsContact } from "./legal/LiveRightsContact";
import {
  LIVE_RIGHTS_FAQ_KEYS,
  LIVE_RIGHTS_NAV,
  LIVE_RIGHTS_ROWS,
} from "./legal/liveInfo.data";
import styles from "./legal/liveInfo.module.css";
import { LiveTermsText } from "./submit/LiveTermsText";

/** The Rights page in live mode: the free, revocable screening agreement. The
 *  filmmaker confirms they hold the rights and allows free streaming to invited
 *  members until they withdraw the film. The agreement text is the version the
 *  server holds right now. */
export function LiveCinemaRightsPage() {
  const { t } = useTranslation();
  const termsQuery = useCinemaSubmissionTerms();

  const faqSection = useMemo<RightsSection>(
    () => ({
      id: "faq",
      labelKey: "cinema:live.rights.nav.faq",
      titleKey: "cinema:live.rights.faqTitle",
      items: LIVE_RIGHTS_FAQ_KEYS.map(({ questionKey, answerKey }) => ({
        q: t(questionKey),
        a: t(answerKey),
      })),
    }),
    [t],
  );

  return (
    <CinemaShell>
      <PageMeta
        title={t("cinema:live.rights.metaTitle")}
        description={t("cinema:live.rights.hero.sub")}
        noIndex
      />
      <RightsHero
        rows={LIVE_RIGHTS_ROWS}
        eyebrowKey="cinema:live.rights.hero.eyebrow"
        titleKey="cinema:live.rights.hero.title"
        subKey="cinema:live.rights.hero.sub"
        shortHeadingKey="cinema:live.rights.shortHeading"
      />
      <section className={rightsStyles.body}>
        <div className={`wrap ${rightsStyles.bodyGrid}`}>
          <RightsSideNav items={LIVE_RIGHTS_NAV} />
          <div>
            <section id="terms" className={rightsStyles.faqSection}>
              <div className={rightsStyles.faqHead}>
                <Translation
                  i18nKey="cinema:live.rights.termsTitle"
                  components={{ em: <em /> }}
                />
              </div>
              <CinemaQueryState
                query={termsQuery}
                skeleton={<SkeletonBlock className={styles.termsSkeleton} />}
                errorTitleKey="cinema:live.rights.errorTitle"
              >
                {(terms) => (
                  <div className={styles.termsCard}>
                    <LiveTermsText terms={terms} isOnDark />
                  </div>
                )}
              </CinemaQueryState>
            </section>
            <FaqSection section={faqSection} />
            <LiveRightsContact />
          </div>
        </div>
      </section>
    </CinemaShell>
  );
}
