import { FiArrowDown } from "react-icons/fi";
import { BrandMark } from "../../../../shared/components/ui/BrandMark";
import { Reveal } from "../../../../shared/components/ui/Reveal";
import { Translation } from "../../../../shared/i18n/Translation";
import { useTranslation } from "../../../../shared/i18n/useTranslation";
import { AudienceSection } from "../shared/AudienceSection";
import { AUDIENCE_WALKTHROUGH_ID } from "../shared/audiences.data";
import { SCATTER_SCRAPS } from "./communitiesLanding.data";
import styles from "./CommunitiesScatter.module.css";
import { CommunitiesScatterVignette } from "./CommunitiesScatterVignettes";

/** Delay between one card's entrance and the next. */
const REVEAL_STAGGER_MS = 80;

/**
 * "Where it all lives today": the tools a collective juggles, as four even
 * cards on a straight grid. Each card opens on a small drawing of that tool
 * (a busy group chat, a locked spreadsheet, a join request left waiting, a
 * photo link that expired), then its title and a line in the organizers' own
 * words. Under the cards, on wide screens, straight hairlines drop from every
 * card and meet in one stem that ends on a pill linking to the walkthrough.
 * No platform is named.
 */
export function CommunitiesScatter() {
  const { t } = useTranslation();
  return (
    <AudienceSection
      sectionId="scatter"
      eyebrow={t("audiences:scatter.eyebrow")}
      title={
        <Translation
          i18nKey="forCommunities:scatter.title"
          components={{ em: <em /> }}
        />
      }
      lede={t("forCommunities:scatter.lede")}
      tone="paper"
    >
      <ul className={styles.notes}>
        {SCATTER_SCRAPS.map(({ scrapId, labelKey, quoteKey }, index) => (
          <Reveal
            as="li"
            key={scrapId}
            delay={index * REVEAL_STAGGER_MS}
            className={styles.noteSlot}
          >
            <div className={styles.note}>
              <CommunitiesScatterVignette vignetteId={scrapId} />
              <div className={styles.copy}>
                <h3 className={styles.title}>{t(labelKey)}</h3>
                <p className={styles.body}>{t(quoteKey)}</p>
              </div>
            </div>
          </Reveal>
        ))}
      </ul>
      <Reveal
        className={styles.together}
        delay={SCATTER_SCRAPS.length * REVEAL_STAGGER_MS}
      >
        <div className={styles.bracket} aria-hidden>
          {SCATTER_SCRAPS.map(({ scrapId }) => (
            <span key={scrapId} className={styles.drop} />
          ))}
        </div>
        <span className={styles.stem} aria-hidden />
        <a className={styles.togetherLink} href={`#${AUDIENCE_WALKTHROUGH_ID}`}>
          <span className={styles.togetherMark}>
            <BrandMark state="compact" size={24} />
          </span>
          <span className={styles.togetherText}>
            {t("forCommunities:scatter.together")}
          </span>
          <span className={styles.togetherArrow}>
            <FiArrowDown aria-hidden />
          </span>
        </a>
      </Reveal>
    </AudienceSection>
  );
}
