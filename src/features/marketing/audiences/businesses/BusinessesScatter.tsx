import { FiArrowDown } from "react-icons/fi";
import { BrandMark } from "../../../../shared/components/ui/BrandMark";
import { Reveal } from "../../../../shared/components/ui/Reveal";
import { Translation } from "../../../../shared/i18n/Translation";
import { useTranslation } from "../../../../shared/i18n/useTranslation";
import { AudienceSection } from "../shared/AudienceSection";
import { AUDIENCE_WALKTHROUGH_ID } from "../shared/audiences.data";
import { BUSINESS_SCATTER_ITEMS } from "./businessesLanding.data";
import styles from "./BusinessesScatter.module.css";
import { ScatterVignette } from "./ScatterVignettes";

/**
 * "Where it all lives today": the bits of a small business spread across the
 * web, as four even cards on a straight grid. Each card opens on a small
 * drawing of that bit (a profile, a map pin, message alerts, review scores),
 * then its title and a short note. Under the cards, on wide screens, straight
 * hairlines drop from every card and meet in one stem that ends on a pill
 * linking to the walkthrough: all of it, in one listing. No platform is named.
 */
export function BusinessesScatter() {
  const { t } = useTranslation();
  return (
    <AudienceSection
      sectionId="scatter"
      eyebrow={t("audiences:scatter.eyebrow")}
      title={
        <Translation
          i18nKey="forBusinesses:scatter.title"
          components={{ em: <em /> }}
        />
      }
      lede={t("forBusinesses:scatter.lede")}
      tone="paper"
    >
      <ul className={styles.notes}>
        {BUSINESS_SCATTER_ITEMS.map(({ itemId, titleKey, bodyKey }, index) => (
          <Reveal
            as="li"
            key={itemId}
            delay={index * 80}
            className={styles.noteSlot}
          >
            <div className={styles.note}>
              <ScatterVignette vignetteId={itemId} />
              <div className={styles.copy}>
                <h3 className={styles.title}>{t(titleKey)}</h3>
                <p className={styles.body}>{t(bodyKey)}</p>
              </div>
            </div>
          </Reveal>
        ))}
      </ul>
      <Reveal
        className={styles.together}
        delay={BUSINESS_SCATTER_ITEMS.length * 80}
      >
        <div className={styles.bracket} aria-hidden>
          {BUSINESS_SCATTER_ITEMS.map(({ itemId }) => (
            <span key={itemId} className={styles.drop} />
          ))}
        </div>
        <span className={styles.stem} aria-hidden />
        <a className={styles.togetherLink} href={`#${AUDIENCE_WALKTHROUGH_ID}`}>
          <span className={styles.togetherMark}>
            <BrandMark state="compact" size={24} />
          </span>
          <span className={styles.togetherText}>
            {t("forBusinesses:scatter.together")}
          </span>
          <span className={styles.togetherArrow}>
            <FiArrowDown aria-hidden />
          </span>
        </a>
      </Reveal>
    </AudienceSection>
  );
}
