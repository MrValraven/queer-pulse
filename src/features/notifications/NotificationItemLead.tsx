import { useState } from "react";
import { FiClock } from "react-icons/fi";
import type { IconType } from "react-icons";
import { Link } from "react-router-dom";
import { Avatar } from "../../shared/components/ui";
import { linkToPath } from "../../app/routeMap";
import type { Notification } from "./data";
import type {
  NotificationIconTone,
  NotificationPicture,
  NotificationPictureBadge,
} from "./notifications.types";
import { NotificationCelebrationBadge } from "./NotificationCelebrationBadge";
import styles from "./NotificationsPage.module.css";

/**
 * The shape of a row's leading picture. `round` is the classic row's 40px
 * circle (36px in a compact row); `rect` is the content row's 4:5 portrait
 * picture, 64px wide by 80px tall, which the notifications page and the bell
 * popover use.
 */
export type NotificationLeadShape = "round" | "rect";

/**
 * The size each shape asks <Avatar> for, so the photo is fetched at the
 * resolution it is drawn at. The portrait picture asks for its height: the
 * square crop it gets back is cut down to the row's `--lead-w` by
 * `object-fit: cover`.
 */
const AVATAR_SIZE_BY_SHAPE = {
  round: 40,
  rect: 80,
} as const satisfies Record<NotificationLeadShape, number>;

/**
 * The drawn size of a leading photo in each shape, which its <img> also
 * declares so the row never shifts while the photo loads. The compact round
 * lead draws at 36px, as its avatar does.
 */
const PHOTO_SIZE_BY_SHAPE = {
  round: { width: 40, height: 40 },
  rect: { width: 64, height: 80 },
} as const satisfies Record<
  NotificationLeadShape,
  { width: number; height: number }
>;
const COMPACT_ROUND_PHOTO_SIZE = 36;

/** The glyph each picture badge draws on its coral disc. */
const BADGE_GLYPH_BY_BADGE: Record<NotificationPictureBadge, IconType> = {
  clock: FiClock,
};

/** The CSS-module class that draws the larger portrait shape. */
const SHAPE_CLASS_BY_SHAPE: Record<NotificationLeadShape, string | undefined> =
  {
    round: undefined,
    rect: styles.leadRect,
  };

/**
 * The CSS-module class that paints a toned icon tile: a soft wash of the
 * area's colour and a glyph in its ink, both following the theme.
 */
const TONE_CLASS_BY_TONE: Record<NotificationIconTone, string | undefined> = {
  coral: styles.toneCoral,
  violet: styles.toneViolet,
  rose: styles.toneRose,
  jade: styles.toneJade,
  amber: styles.toneAmber,
  plum: styles.tonePlum,
};

/** Joins the class names that apply, skipping the falsy ones. */
function joinClasses(...classNames: (string | false | undefined)[]): string {
  return classNames.filter(Boolean).join(" ");
}

/**
 * The leading visual of a notification row: the actor's avatar (a link to
 * their profile when the row names a member), a bare avatar, or the kind's
 * icon tile. Every branch carries `.lead`, which is what the narrow-row grid
 * in NotificationsPage.module.css places in the first column.
 *
 * A good-news row (`isCelebration`) on the classic round shape sits in its
 * own positioned frame, which also carries `.lead`, so the celebration star
 * and sparkles have a corner to pin to. The portrait shape gets those marks
 * from `NotificationItemLeadFrame`, which already is such a frame.
 */
export function NotificationItemLead({
  notification,
  isCompact,
  shape = "round",
  isUnread = false,
}: {
  notification: Notification;
  isCompact: boolean;
  /** Defaults to the classic row's round avatar. */
  shape?: NotificationLeadShape;
  /** An unread celebration row twinkles its sparkles once. */
  isUnread?: boolean;
}) {
  const picture = (
    <NotificationLeadPicture
      notification={notification}
      isCompact={isCompact}
      shape={shape}
    />
  );
  if (!notification.isCelebration || shape !== "round") return picture;

  return (
    <div className={joinClasses(styles.celebrationFrame, styles.lead)}>
      {picture}
      <NotificationCelebrationBadge
        hasSparkles={!notification.avatar}
        isUnread={isUnread}
      />
    </div>
  );
}

/**
 * The avatar, avatar link, photo or icon tile itself. Only a photo carries
 * its own decoration (the badge on its corner), since the badge has to go
 * when the photo fails and the tile takes its place.
 */
function NotificationLeadPicture({
  notification,
  isCompact,
  shape,
}: {
  notification: Notification;
  isCompact: boolean;
  shape: NotificationLeadShape;
}) {
  const avatarSize =
    isCompact && shape === "round" ? 36 : AVATAR_SIZE_BY_SHAPE[shape];
  const shapeClass = SHAPE_CLASS_BY_SHAPE[shape];

  // An actor with an empty href (a matched Go together chat's mention) has no
  // profile to open, so their avatar falls through to the bare branch below.
  if (notification.avatar && notification.actor?.href) {
    return (
      <Link
        to={linkToPath(notification.actor.href)}
        className={joinClasses(styles.avatarLink, styles.lead, shapeClass)}
        aria-label={notification.actor.name}
      >
        <Avatar
          className={shapeClass}
          initials={notification.avatar.initials}
          tint={notification.avatar.tint}
          src={notification.avatar.src}
          size={avatarSize}
        />
      </Link>
    );
  }

  if (notification.avatar) {
    return (
      <Avatar
        className={joinClasses(styles.lead, shapeClass)}
        initials={notification.avatar.initials}
        tint={notification.avatar.tint}
        src={notification.avatar.src}
        size={avatarSize}
      />
    );
  }

  if (notification.picture) {
    return (
      <NotificationLeadPhoto
        // A new photo gets a fresh try, even after the last one failed.
        key={notification.picture.src}
        notification={notification}
        picture={notification.picture}
        isCompact={isCompact}
        shape={shape}
      />
    );
  }

  return <NotificationLeadIconTile notification={notification} shape={shape} />;
}

/**
 * A row's leading photo (an event reminder's event cover), filling the lead
 * shape, with its badge pinned to the bottom-right corner: a coral disc ringed
 * in the page colour, like the celebration star. The row's sentence names the
 * event, so the photo is decorative (`alt=""`) and the badge is hidden from
 * assistive technology. A photo that fails to load gives way to the kind's
 * icon tile, badge and all.
 */
function NotificationLeadPhoto({
  notification,
  picture,
  isCompact,
  shape,
}: {
  notification: Notification;
  picture: NotificationPicture;
  isCompact: boolean;
  shape: NotificationLeadShape;
}) {
  const [hasFailedToLoad, setHasFailedToLoad] = useState(false);
  if (hasFailedToLoad) {
    return (
      <NotificationLeadIconTile notification={notification} shape={shape} />
    );
  }

  const isCompactRound = isCompact && shape === "round";
  const photoSize = isCompactRound
    ? { width: COMPACT_ROUND_PHOTO_SIZE, height: COMPACT_ROUND_PHOTO_SIZE }
    : PHOTO_SIZE_BY_SHAPE[shape];
  const BadgeGlyph = BADGE_GLYPH_BY_BADGE[picture.badge];
  return (
    <span className={joinClasses(styles.leadPhotoFrame, styles.lead)}>
      <img
        className={joinClasses(
          styles.leadPhoto,
          SHAPE_CLASS_BY_SHAPE[shape],
          isCompactRound && styles.leadPhotoCompact,
        )}
        src={picture.src}
        alt=""
        width={photoSize.width}
        height={photoSize.height}
        loading="lazy"
        decoding="async"
        onError={() => setHasFailedToLoad(true)}
      />
      <span className={styles.leadPhotoBadge} aria-hidden>
        <BadgeGlyph />
      </span>
    </span>
  );
}

/** The kind's icon tile: toned, celebrating, or on the kind's own tint. */
function NotificationLeadIconTile({
  notification,
  shape,
}: {
  notification: Notification;
  shape: NotificationLeadShape;
}) {
  const shapeClass = SHAPE_CLASS_BY_SHAPE[shape];
  const isCelebrationTile = Boolean(notification.isCelebration);
  // The celebration tile paints its own coral-to-amber ground through
  // `.celebrationTile`, and a toned tile its own wash through `.toned`, so
  // the kind's inline tint is only the ground of an untoned tile.
  const tone = notification.icon?.tone;
  const toneClass =
    !isCelebrationTile && tone
      ? joinClasses(styles.toned, TONE_CLASS_BY_TONE[tone])
      : undefined;
  const hasInlineBackground = !isCelebrationTile && !toneClass;
  return (
    <span
      className={joinClasses(
        styles.icon,
        styles.lead,
        shapeClass,
        isCelebrationTile && styles.celebrationTile,
        toneClass,
      )}
      style={
        hasInlineBackground
          ? { background: notification.icon?.background }
          : undefined
      }
    >
      {notification.icon && <notification.icon.Glyph />}
    </span>
  );
}

/**
 * The content row's larger picture with its unread dot on the top-right corner.
 * The dot stays mounted, so marking the row read fades it out. A good-news row
 * also wears the celebration star on the bottom-right corner.
 */
export function NotificationItemLeadFrame({
  notification,
  shape,
  isUnread,
}: {
  notification: Notification;
  shape: NotificationLeadShape;
  isUnread: boolean;
}) {
  return (
    <div className={styles.leadFrame}>
      <NotificationItemLead
        notification={notification}
        isCompact={false}
        shape={shape}
      />
      {notification.isCelebration && (
        <NotificationCelebrationBadge
          hasSparkles={!notification.avatar}
          isUnread={isUnread}
        />
      )}
      <span
        className={joinClasses(
          styles.leadDot,
          isUnread && styles.leadDotVisible,
        )}
        aria-hidden
      />
    </div>
  );
}
