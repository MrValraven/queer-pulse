import { useMemo } from "react";
import { FiCalendar, FiCheckCircle, FiUsers } from "react-icons/fi";
import { useTranslation } from "../../../../shared/i18n/useTranslation";
import { AudienceHeroCopy } from "../shared/AudienceHeroCopy";
import type { AudienceMemberAction } from "../shared/audiences.data";
import { ShowcaseFrame } from "../shared/ShowcaseFrame";
import { buildSampleDiscussion } from "./communitiesSample.data";
import { SampleCommunityCard } from "./SampleCommunityCard";
import { SampleDiscussionPost } from "./SampleDiscussionPost";
import styles from "./CommunitiesHero.module.css";

/** The three short promises under the hero CTAs, each with its icon. */
const HERO_PROOF_ITEMS = [
  {
    itemId: "review",
    labelKey: "forCommunities:hero.proof.review",
    Icon: FiCheckCircle,
  },
  { itemId: "team", labelKey: "forCommunities:hero.proof.team", Icon: FiUsers },
  {
    itemId: "page",
    labelKey: "forCommunities:hero.proof.page",
    Icon: FiCalendar,
  },
] as const;

/**
 * The communities hero: the copy column with its first action, the walkthrough
 * link and a short list of promises under the CTAs, and a product shot of real
 * community pieces with sample content. Two pieces sit straight on a rounded
 * stage, side by side: the community card on the left and a post from its
 * page a step lower on the right. On phones the card stands alone and the
 * post stays off the small screen. The event poster stars in the Try it
 * section further down.
 */
export function CommunitiesHero({
  memberActions,
}: {
  memberActions: readonly AudienceMemberAction[];
}) {
  const { t } = useTranslation();
  const discussion = useMemo(() => buildSampleDiscussion(t), [t]);
  const heroMemberActions = useMemo(
    () => memberActions.slice(0, 1),
    [memberActions],
  );

  return (
    <section className={styles.hero}>
      <div className={styles.inner}>
        <div className={styles.copyColumn}>
          <AudienceHeroCopy
            audience="communities"
            eyebrow={t("forCommunities:hero.eyebrow")}
            titleKey="forCommunities:hero.title"
            lede={t("forCommunities:hero.lede")}
            memberActions={heroMemberActions}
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
            label={t("forCommunities:frame.communityCard")}
            className={`${styles.frame} ${styles.cardFrame}`}
          >
            <SampleCommunityCard />
          </ShowcaseFrame>
          <ShowcaseFrame
            label={t("forCommunities:frame.discussion")}
            className={`${styles.frame} ${styles.postFrame}`}
          >
            <SampleDiscussionPost discussion={discussion} />
          </ShowcaseFrame>
        </div>
      </div>
    </section>
  );
}
