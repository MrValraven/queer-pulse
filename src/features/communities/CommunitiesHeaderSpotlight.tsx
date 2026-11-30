import { useId } from "react";
import { FiArrowRight, FiCalendar, FiCheck } from "react-icons/fi";
import {
  Button,
  Collapse,
  FadeIn,
  ImageSlot,
  SkeletonLine,
} from "../../shared/components/ui";
import { communityPath } from "../../app/routeMap";
import { useTranslation } from "../../shared/i18n/useTranslation";
import type { Community, CommunityType } from "../../shared/types/domain";
import { useCommunityPulse } from "./api/useCommunityPulse";
import { AccessTierBadge } from "./CommunityBadges";
import styles from "./CommunitiesHeaderSpotlight.module.css";

/** Category pill colour per `CommunityType`, the same token pairs the grid
 *  cards use in CommunitiesPage.module.css. */
const CATEGORY_CLASS: Record<CommunityType, string> = {
  social: styles.social!,
  arts: styles.arts!,
  activism: styles.activism!,
  support: styles.support!,
  sports: styles.sports!,
  professional: styles.professional!,
};

interface CommunitiesHeaderSpotlightProps {
  /** The platform's featured community. Only communities with a slug can be
   *  featured, so the slug is always set. */
  community: Community;
  /** Whether the viewer already belongs to it, worked out the way the grid
   *  cards do (demo: the session membership store, live: `myRole`). */
  isJoined: boolean;
}

/**
 * The featured community in the `/communities` header, beside the page's
 * text. The cover photo leads. The card reads its own width (it is the
 * `communities-spotlight` container): a thumbnail row on a phone, cover on
 * top in the split header's narrower column, and cover beside the text once
 * the card is wide.
 */
export function CommunitiesHeaderSpotlight({
  community,
  isJoined,
}: CommunitiesHeaderSpotlightProps) {
  const { t } = useTranslation();
  const labelId = useId();
  const slug = community.slug!;
  const { events } = useCommunityPulse(slug);
  const nextEvent = events[0];
  const hasNextEvent = nextEvent !== undefined;

  return (
    <FadeIn as="section" className={styles.spotlight} aria-labelledby={labelId}>
      <p id={labelId} className={styles.label}>
        {t("communities:hubShell.spotlight.label")}
      </p>
      <article className={styles.card}>
        <div className={styles.media} aria-hidden>
          <ImageSlot
            src={community.coverImageUrl ?? undefined}
            alt=""
            placeholder={community.name}
            tint="plum"
            radius={0}
            width="100%"
            height="100%"
            loading="eager"
          />
          {hasNextEvent && (
            <FadeIn as="span" className={styles.flag}>
              <span className={styles.liveDot} />
              {t("communities:discover.featured.gatheringFlag")}
            </FadeIn>
          )}
        </div>

        <div className={styles.body}>
          <div className={styles.top}>
            <span
              className={[styles.category, CATEGORY_CLASS[community.type]].join(
                " ",
              )}
            >
              {community.typeLabel}
            </span>
            <AccessTierBadge tier={community.accessTier ?? "public"} />
            {isJoined && (
              <span className={styles.joined}>
                <FiCheck aria-hidden />
                {t("communities:discover.featured.youreIn")}
              </span>
            )}
          </div>

          <h2 className={styles.name}>{community.name}</h2>
          <p className={styles.description}>{community.description}</p>

          {/* The next event comes from the pulse request, which can land
              after the card, so the line folds in. */}
          <Collapse isOpen={hasNextEvent} className={styles.nextFold}>
            {nextEvent && (
              <p className={styles.next}>
                <FiCalendar aria-hidden />
                <span>
                  {t("communities:discover.featured.next")}{" "}
                  <b>
                    {nextEvent.title}
                    <span className={styles.nextMeta}>{nextEvent.meta}</span>
                  </b>
                </span>
              </p>
            )}
          </Collapse>

          <div className={styles.foot}>
            <span className={styles.count}>{community.count}</span>
            <Button
              variant="primary"
              to={communityPath(slug)}
              className={styles.openCta}
            >
              {t("communities:discover.featured.openCta")}
              <FiArrowRight aria-hidden />
            </Button>
          </div>
        </div>
      </article>
    </FadeIn>
  );
}

/** Holds the spotlight's place while the featured community loads, in the
 *  same label, card and container shape, so the real card lands with no
 *  shift. */
export function CommunitiesHeaderSpotlightSkeleton() {
  return (
    <div className={styles.spotlight} aria-busy="true" aria-hidden="true">
      <div className={styles.label}>
        <SkeletonLine width={140} height={11} style={{ margin: "2px 0" }} />
      </div>
      <div className={styles.card}>
        <div className={styles.media}>
          <SkeletonLine
            width="100%"
            height="100%"
            style={{ borderRadius: 0 }}
          />
        </div>
        <div className={styles.body}>
          <div className={styles.top}>
            <SkeletonLine width={84} height={20} />
            <SkeletonLine width={72} height={20} />
          </div>
          <div className={styles.name}>
            <SkeletonLine width="70%" height={26} />
          </div>
          <div className={styles.description}>
            <SkeletonLine width="100%" height={13} style={{ marginTop: 4 }} />
            <SkeletonLine width="80%" height={13} style={{ marginTop: 8 }} />
          </div>
          <div className={styles.foot}>
            <SkeletonLine width={90} height={13} />
            <SkeletonLine width={150} height={44} />
          </div>
        </div>
      </div>
    </div>
  );
}
