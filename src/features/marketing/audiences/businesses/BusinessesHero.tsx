import { useMemo } from "react";
import { FiCheckCircle, FiInbox, FiUsers } from "react-icons/fi";
import { useTranslation } from "../../../../shared/i18n/useTranslation";
import { AudienceHeroCopy } from "../shared/AudienceHeroCopy";
import type { AudienceMemberAction } from "../shared/audiences.data";
import { ShowcaseFrame } from "../shared/ShowcaseFrame";
import {
  buildSampleBusiness,
  buildSampleThread,
  SAMPLE_BUSINESS_NAME,
} from "./businessesSample.data";
import { SampleBusinessCard } from "./SampleBusinessCard";
import { SampleMailboxThread } from "./SampleMailboxThread";
import styles from "./BusinessesHero.module.css";

/** The three short promises under the hero CTAs, each with its icon. */
const HERO_PROOF_ITEMS = [
  {
    itemId: "reviewed",
    labelKey: "forBusinesses:hero.proof.reviewed",
    Icon: FiCheckCircle,
  },
  { itemId: "team", labelKey: "forBusinesses:hero.proof.team", Icon: FiUsers },
  {
    itemId: "inbox",
    labelKey: "forBusinesses:hero.proof.inbox",
    Icon: FiInbox,
  },
] as const;

/**
 * The businesses hero: the copy column with a short list of promises under
 * its CTAs, and a product shot of real directory pieces with sample content.
 * Two pieces sit straight on a rounded stage, side by side: the directory
 * card on the left and the business inbox a step lower on the right. On
 * phones the card stands alone and the thread stays off the small screen.
 * The sample review lives in the safety section, beside the point it proves.
 */
export function BusinessesHero({
  memberActions,
}: {
  memberActions: readonly AudienceMemberAction[];
}) {
  const { t } = useTranslation();
  const place = useMemo(() => buildSampleBusiness(t, "place", new Date()), [t]);
  const thread = useMemo(() => buildSampleThread(t), [t]);

  return (
    <div className={styles.hero}>
      <div className={styles.inner}>
        <div className={styles.copyColumn}>
          <AudienceHeroCopy
            audience="businesses"
            eyebrow={t("forBusinesses:hero.eyebrow")}
            titleKey="forBusinesses:hero.title"
            lede={t("forBusinesses:hero.lede")}
            memberActions={memberActions}
            className={styles.copy}
          />
          <ul className={styles.proof}>
            {HERO_PROOF_ITEMS.map(({ itemId, labelKey, Icon }) => (
              <li key={itemId} className={styles.proofItem}>
                <Icon aria-hidden className={styles.proofIcon} />
                {t(labelKey)}
              </li>
            ))}
          </ul>
        </div>
        <div className={styles.window}>
          <ShowcaseFrame
            label={t("forBusinesses:hero.frame.card", {
              name: SAMPLE_BUSINESS_NAME,
            })}
            className={`${styles.frame} ${styles.cardFrame}`}
          >
            <SampleBusinessCard place={place} />
          </ShowcaseFrame>
          <ShowcaseFrame
            label={t("forBusinesses:hero.frame.thread")}
            className={`${styles.frame} ${styles.threadFrame}`}
          >
            <SampleMailboxThread
              businessName={SAMPLE_BUSINESS_NAME}
              messages={thread}
            />
          </ShowcaseFrame>
        </div>
      </div>
    </div>
  );
}
