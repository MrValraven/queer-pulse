import { useRef } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, m } from "motion/react";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
import { useMotionPrefs } from "../../app/providers/motionPrefs";
import {
  Avatar,
  IconButton,
  SkeletonBlock,
  type AvatarTint,
} from "../../shared/components/ui";
import { useTranslation } from "../../shared/i18n/useTranslation";
import { leadingInitials } from "../../shared/lib/initials";
import { communityPath } from "../../app/routeMap";
import type { MyCommunity } from "./CommunitiesHomeSidebar";
import { useStripScroll } from "./useStripScroll";
import styles from "./CommunitiesYourBand.module.css";

/** The initials marks' tints, picked per community so neighbours read apart. */
const QUICK_LINK_TINTS: AvatarTint[] = ["coral", "jade", "plum"];
/** How many placeholder pills the strip holds while memberships resolve. */
const SKELETON_LINK_COUNT = 3;

/** A stable tint per community, hashed from its slug, so a community keeps
 *  its colour wherever it sits in the strip and as the list changes. */
function tintForSlug(slug: string): AvatarTint {
  let hash = 0;
  for (const character of slug) {
    hash = (hash * 31 + character.charCodeAt(0)) >>> 0;
  }
  return QUICK_LINK_TINTS[hash % QUICK_LINK_TINTS.length] ?? "default";
}

/**
 * One light link per joined community: its mark (or initials) and its name,
 * a way back in. A single row at every width that scrolls sideways and snaps
 * to each link. On a device with hover, small prev/next buttons beside it
 * page through it once it overflows.
 */
export function CommunitiesQuickLinks({
  communities,
}: {
  communities: MyCommunity[];
}) {
  const stripRef = useRef<HTMLUListElement>(null);
  const strip = useStripScroll(stripRef, communities.length);
  return (
    <div className={styles.strip}>
      <ul ref={stripRef} className={styles.quickLinks}>
        {communities.map((community) => (
          <li key={community.slug} className={styles.quickLinkItem}>
            <Link
              to={communityPath(community.slug)}
              className={styles.quickLink}
              title={community.name}
            >
              {/* Decorative: the name sits right beside it. */}
              <Avatar
                initials={leadingInitials(community.name, { fallback: "•" })}
                tint={tintForSlug(community.slug)}
                src={community.avatarImageUrl ?? undefined}
                size={28}
                aria-hidden
              />
              <span className={styles.quickLinkName}>{community.name}</span>
            </Link>
          </li>
        ))}
      </ul>
      <StripPager
        isShown={strip.isOverflowing}
        isAtStart={strip.isAtStart}
        isAtEnd={strip.isAtEnd}
        onPage={strip.scrollByPage}
      />
    </div>
  );
}

/** The prev/next pair, fading in only while the strip overflows. Each end's
 *  button dims and ignores presses there and stays focusable, so a keyboard
 *  user paging to the end keeps their place. Hidden on touch screens, which
 *  swipe the strip. */
function StripPager({
  isShown,
  isAtStart,
  isAtEnd,
  onPage,
}: {
  isShown: boolean;
  isAtStart: boolean;
  isAtEnd: boolean;
  onPage: (step: 1 | -1) => void;
}) {
  const { t } = useTranslation();
  const { reducedMotion } = useMotionPrefs();
  return (
    <AnimatePresence initial={false}>
      {isShown && (
        <m.div
          key="pager"
          className={styles.pager}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{
            duration: reducedMotion ? 0 : 0.2,
            ease: [0.22, 1, 0.36, 1],
          }}
        >
          <IconButton
            size="sm"
            aria-label={t("communities:yourBand.strip.previous")}
            aria-disabled={isAtStart}
            onClick={() => {
              if (!isAtStart) onPage(-1);
            }}
          >
            <FiChevronLeft aria-hidden />
          </IconButton>
          <IconButton
            size="sm"
            aria-label={t("communities:yourBand.strip.next")}
            aria-disabled={isAtEnd}
            onClick={() => {
              if (!isAtEnd) onPage(1);
            }}
          >
            <FiChevronRight aria-hidden />
          </IconButton>
        </m.div>
      )}
    </AnimatePresence>
  );
}

/** The strip's placeholder while the membership map resolves: pills the
 *  height of a real link, so the swap to real links moves nothing. */
export function CommunitiesQuickLinksSkeleton() {
  return (
    <div className={styles.strip} aria-hidden>
      <ul className={styles.quickLinks}>
        {Array.from({ length: SKELETON_LINK_COUNT }, (_, position) => (
          <li key={position} className={styles.quickLinkItem}>
            <SkeletonBlock className={styles.quickLinkSkeleton} />
          </li>
        ))}
      </ul>
    </div>
  );
}
