import { FaStar } from "react-icons/fa6";
import { LuSparkle } from "react-icons/lu";
import styles from "./NotificationsPage.module.css";

/** How many sparkle marks sit around a celebration tile. */
const SPARKLE_COUNT = 3;

/**
 * The marks a good-news row (`notification.isCelebration`) pins to its lead:
 * a small filled star in an amber disc on the bottom-right corner, clear of
 * the unread dot on the top-right, and, around an icon tile, three sparkles.
 * The sparkles twinkle once when an unread row mounts and then rest, still
 * and faint. All of it is decoration: the row's sentence carries the news,
 * so every mark is hidden from assistive technology.
 *
 * Render it inside a positioned frame (`.leadFrame`, or `.celebrationFrame`
 * on the classic row), which is what the marks are placed against.
 */
export function NotificationCelebrationBadge({
  hasSparkles,
  isUnread,
}: {
  /** The lead is the kind's icon tile, which the sparkles frame. */
  hasSparkles: boolean;
  /** An unread row plays the one-time twinkle. */
  isUnread: boolean;
}) {
  const sparklesClassName = [
    styles.celebrationSparkles,
    isUnread && styles.celebrationSparklesTwinkle,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <>
      {hasSparkles && (
        <span className={sparklesClassName} aria-hidden>
          {Array.from({ length: SPARKLE_COUNT }, (_, sparkleIndex) => (
            <LuSparkle
              key={sparkleIndex}
              className={styles.celebrationSparkle}
            />
          ))}
        </span>
      )}
      <span className={styles.celebrationStar} aria-hidden>
        <FaStar />
      </span>
    </>
  );
}
