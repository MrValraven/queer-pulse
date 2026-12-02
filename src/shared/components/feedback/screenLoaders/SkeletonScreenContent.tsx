import { SkeletonAvatar, SkeletonBlock, SkeletonLine } from "../../ui/Skeleton";
import styles from "./SkeletonScreenContent.module.css";

/** One feed card: whether it carries a media block, and its body line widths. */
interface FeedCardShape {
  key: string;
  hasMedia: boolean;
  bodyWidths: string[];
}

/** Three cards, the second with a photo, so the column reads as varied posts. */
const FEED_CARDS: FeedCardShape[] = [
  { key: "first", hasMedia: false, bodyWidths: ["94%", "86%", "58%"] },
  { key: "second", hasMedia: true, bodyWidths: ["90%", "72%", "40%"] },
  { key: "third", hasMedia: false, bodyWidths: ["88%", "92%", "64%"] },
];

/** The feed tab row's labels, by width. */
const FEED_TAB_WIDTHS = [44, 70, 58, 64];

/** Rows in each sidebar card. */
const SIDEBAR_ROW_KEYS = ["first", "second", "third"];

/** The generic page's cards. */
const GENERIC_CARD_KEYS = ["first", "second", "third"];

/**
 * The feed's shape (FeedPage.module.css and FeedCard.module.css): the
 * greeting and its date line, then the two-track layout with the tab row and
 * the masonry of cards on the left and the sidebar cards on the right. The
 * sidebar drops away at the feed's own single-column cutover.
 */
export function SkeletonScreenFeed() {
  return (
    <div className={styles.feedPage}>
      <div className={styles.greeting}>
        <SkeletonBlock className={styles.greetingTitle} />
        <SkeletonLine width={150} height={12} />
      </div>
      <div className={styles.feedLayout}>
        <div>
          <div className={styles.tabs}>
            {FEED_TAB_WIDTHS.map((tabWidth) => (
              <SkeletonLine key={tabWidth} width={tabWidth} height={12} />
            ))}
          </div>
          <div className={styles.feedGrid}>
            {FEED_CARDS.map((card) => (
              <SkeletonScreenFeedCard key={card.key} card={card} />
            ))}
          </div>
        </div>
        <div className={styles.sidebar}>
          <SkeletonScreenSidebarCard avatarSize={30} />
          <SkeletonScreenSidebarCard avatarSize={28} />
        </div>
      </div>
    </div>
  );
}

function SkeletonScreenFeedCard({ card }: { card: FeedCardShape }) {
  return (
    <div className={styles.feedCard}>
      <div className={styles.identity}>
        <SkeletonAvatar size={46} />
        <div className={styles.identityLines}>
          <SkeletonLine width="46%" height={14} />
          <SkeletonLine width="28%" height={11} />
        </div>
      </div>
      {card.hasMedia && <SkeletonBlock className={styles.media} />}
      <div className={styles.body}>
        {card.bodyWidths.map((lineWidth) => (
          <SkeletonLine key={lineWidth} width={lineWidth} height={12} />
        ))}
      </div>
    </div>
  );
}

function SkeletonScreenSidebarCard({ avatarSize }: { avatarSize: number }) {
  return (
    <div className={styles.sidebarCard}>
      <SkeletonLine width="42%" height={10} />
      {SIDEBAR_ROW_KEYS.map((rowKey) => (
        <div key={rowKey} className={styles.sidebarRow}>
          <SkeletonAvatar size={avatarSize} />
          <SkeletonLine width="60%" height={12} />
        </div>
      ))}
    </div>
  );
}

/**
 * Any other page: a title, a subtitle under it and a row of three cards, the
 * outline most index pages in the app share.
 */
export function SkeletonScreenGeneric() {
  return (
    <div className={styles.genericPage}>
      <SkeletonBlock className={styles.genericTitle} />
      <SkeletonBlock className={styles.genericSubtitle} />
      <div className={styles.genericGrid}>
        {GENERIC_CARD_KEYS.map((cardKey) => (
          <div key={cardKey} className={styles.genericCard}>
            <SkeletonBlock className={styles.genericMedia} />
            <SkeletonLine width="62%" height={18} />
            <SkeletonLine height={12} />
            <SkeletonLine width="78%" height={12} />
          </div>
        ))}
      </div>
    </div>
  );
}
