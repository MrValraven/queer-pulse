import { BrandMark } from "../../ui/BrandMark";
import { SkeletonAvatar, SkeletonLine } from "../../ui/Skeleton";
import styles from "./SkeletonScreenNav.module.css";

/**
 * The mark's side in the bar. `compact` is the drawing BrandMark documents
 * for 24px to 40px, so its single ring stays crisp at this size.
 */
const MARK_SIZE = 30;

/** The wordmark beside the mark, about as wide as "QueerPulse" at 23px. */
const WORDMARK_WIDTH = 104;

/** The MegaNav row: six triggers of slightly different lengths. */
const NAV_ITEM_WIDTHS = [62, 78, 56, 84, 70, 64];

/** The right cluster: search, messages, notifications and the account avatar. */
const ACTION_KEYS = ["search", "messages", "notifications", "account"];

/** The bottom tab bar's five tabs. */
const TAB_KEYS = ["home", "discover", "create", "messages", "you"];

/** The plum rail's nav rows in sidebar mode. */
const RAIL_ROW_KEYS = ["feed", "events", "communities", "people", "cinema"];

/**
 * Every piece of nav chrome the real shell can show, each placed exactly where
 * its real counterpart sits; the stylesheet shows the one that matches the
 * viewport and the member's nav mode. Decorative throughout.
 */
export function SkeletonScreenNav() {
  return (
    <div aria-hidden>
      <SkeletonScreenTopBar />
      <SkeletonScreenRail />
      <div className={styles.tabBar}>
        {TAB_KEYS.map((tabKey) => (
          <div key={tabKey} className={styles.tab}>
            <SkeletonAvatar size={24} />
          </div>
        ))}
      </div>
    </div>
  );
}

/** The floating pill on desktop, the slim app bar strip on a phone. */
function SkeletonScreenTopBar() {
  return (
    <div className={styles.bar}>
      <div className={styles.brand}>
        <BrandMark state="compact" motion="none" size={MARK_SIZE} />
        <SkeletonLine width={WORDMARK_WIDTH} height={14} />
      </div>
      <div className={styles.items}>
        {NAV_ITEM_WIDTHS.map((itemWidth) => (
          <SkeletonLine key={itemWidth} width={itemWidth} height={10} />
        ))}
      </div>
      <div className={styles.compactMenu}>
        <SkeletonLine
          width={76}
          height={32}
          style={{ borderRadius: "var(--radius-pill)" }}
        />
      </div>
      <div className={styles.actions}>
        {ACTION_KEYS.map((actionKey) => (
          <div key={actionKey} className={styles.action}>
            <SkeletonAvatar size={38} />
          </div>
        ))}
      </div>
    </div>
  );
}

/** The left rail that replaces the top bar in desktop sidebar nav mode. */
function SkeletonScreenRail() {
  return (
    <div className={styles.rail}>
      <span className={styles.railBrand}>
        <BrandMark state="compact" motion="none" size={MARK_SIZE} />
        <span className={styles.railWordmark} />
      </span>
      {RAIL_ROW_KEYS.map((rowKey) => (
        <span key={rowKey} className={styles.railRow}>
          <span className={styles.railIcon} />
          <span className={styles.railLabel} />
        </span>
      ))}
    </div>
  );
}
