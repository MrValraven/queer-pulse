import { useQueryClient } from "@tanstack/react-query";
import { Link } from "react-router-dom";
import { FiX } from "react-icons/fi";
import { FadeIn, IconButton } from "../../shared/components/ui";
import { useTranslation } from "../../shared/i18n/useTranslation";
import { linkToPath, routes } from "../../app/routeMap";
import { MemberStaffBadge } from "../../shared/staff/MemberStaffBadge";
import { cinemaAccessKeys } from "../cinema/api/cinemaAccess.keys";
import { studioKeys } from "../studio/api/studioQueryKeys";
import { communityBadgeRowVerbKey } from "./communityBadgeNotifications";
import { NotificationItemActions } from "./NotificationItemActions";
import {
  NotificationItemLead,
  NotificationItemLeadFrame,
  type NotificationLeadShape,
} from "./NotificationItemLead";
import {
  NotificationItemMetaLine,
  NotificationItemSentence,
} from "./NotificationItemSentence";
import type { Notification } from "./data";
import styles from "./NotificationsPage.module.css";

/** Opaque row id: a uuid in live mode, a number in the demo mock. */
type NotificationId = Notification["id"];

/** The X's accessible name per surface: the bell's hides, the page's deletes. */
const DISMISS_LABEL_KEYS = {
  hideFromBell: "notifications:actions.hideFromBell",
  delete: "notifications:actions.delete",
} as const;

/** What the row's X does, which sets its accessible name. */
export type NotificationDismissAction = keyof typeof DISMISS_LABEL_KEYS;

/** The verb a badge row's overlay link names: a community badge opens its
 *  sheet, and a platform or quiz badge opens the Badges page drawer. */
function badgeRowVerbKey(sourceHref: string | undefined): string | undefined {
  return (
    communityBadgeRowVerbKey(sourceHref) ??
    (sourceHref?.startsWith(`${routes.badges}?badge=`)
      ? "notifications:actions.openBadges"
      : undefined)
  );
}

/** Closes a spoken phrase with a full stop unless it already ends a sentence. */
function asSentence(phrase: string): string {
  return /[.!?…]$/.test(phrase) ? phrase : `${phrase}.`;
}

export function NotificationItem({
  notification,
  index,
  isUnread,
  onMarkRead,
  onResolve,
  onDismiss,
  dismissAction,
  isCompact = false,
  leadShape = "round",
}: {
  notification: Notification;
  index: number;
  isUnread: boolean;
  onMarkRead: (id: NotificationId) => void;
  onResolve: (id: NotificationId, toast: string) => void;
  /** The X: hide the row from the bell, or ask to delete it (page). */
  onDismiss: (id: NotificationId) => void;
  /** Names what the X does: `hideFromBell` in the bell, `delete` on the page. */
  dismissAction: NotificationDismissAction;
  /** Tighter classic row for a 400px panel. Applies to the `round` row only:
   *  the content row keeps its own spacing. */
  isCompact?: boolean;
  /** `round` (default) is the classic row. `rect` takes the content-first row
   *  the page and the bell popover use: a 4:5 portrait picture, the sentence
   *  on top and one meta line holding the kind and the time. */
  leadShape?: NotificationLeadShape;
}) {
  const { t } = useTranslation();
  const queryClient = useQueryClient();
  const isContentRow = leadShape === "rect";

  // The Studio or Cinema page a grant opens must read the access again, so a
  // stale "not on the list yet" answer never greets a member who was just let in.
  function refreshGrantedAccess() {
    if (notification.shouldRefreshStudioAccess)
      void queryClient.invalidateQueries({ queryKey: studioKeys.meAll });
    if (notification.shouldRefreshCinemaAccess)
      void queryClient.invalidateQueries({ queryKey: cinemaAccessKeys.meAll });
  }

  // Where the whole row navigates on click/keypress. A specific source
  // deep-link (thread/post/event) wins; otherwise an actor-driven row
  // (invite accepted, connection accepted, …) falls back to the actor's
  // profile so tapping anywhere on the row reaches the person.
  const rowHref = notification.sourceHref ?? notification.actor?.href;
  const rowGoesToProfile = !notification.sourceHref && Boolean(rowHref);

  // How many members beyond the one named did the same thing to the same
  // subject. A bundled row is one row for one conversation: forty replies to a
  // thread used to be forty rows, forty unread, and forty taps to clear.
  //
  // `hasOwnBundleCount` rows are excluded because they bundle on a QUEUE
  // where others bundle on an actor, and their own copy already carries the count.
  // Appending "and 3 others" to "4 items are waiting for a look" would both
  // double-count and speak about people where there are none named.
  const otherActorCount = notification.otherActorCount ?? 0;
  const hasOwnBundleCount = notification.hasOwnBundleCount ?? false;
  const othersLabel =
    otherActorCount > 0 && !hasOwnBundleCount
      ? t("notifications:bundle.others", { count: otherActorCount })
      : "";

  // DES-400. The coral dot is sighted-only, so an unread row also says
  // "Unread" to a screen reader: first in the overlay link's name when the row
  // has one, and as hidden text beside the dot when it does not.
  const unreadLabel = isUnread ? t("notifications:row.unread") : "";

  // The written reason behind a decision, shown in full under the sentence.
  // Absent on every row whose payload carried no reason. Staff wrote most of
  // them; the lead-in names a member as the author when a member wrote it.
  const reason = notification.reason?.trim() ?? "";
  const reasonLead = t(
    notification.reasonLeadKey ??
      (notification.isReasonFromMember
        ? "notifications:row.reasonLeadMember"
        : "notifications:row.reasonLead"),
  );
  const spokenReason = reason ? ` ${reasonLead} ${asSentence(reason)}` : "";

  // The row's accessible name for the overlay link below. The bundle count is
  // part of it: a screen reader must hear "and 39 others", since that is the
  // difference between one reply and a conversation. The reason follows the
  // sentence, so the overlay link carries everything the row shows.
  const spokenText = `${
    typeof notification.text === "string"
      ? notification.text
      : notification.meta
  }${othersLabel ? ` ${othersLabel}` : ""}`;
  // A badge row opens the sheet or the Badges drawer, so its link names that
  // verb and its sentence takes a full stop only when the copy lacks one.
  const badgeVerbKey = badgeRowVerbKey(notification.sourceHref);
  const rowLabel = `${unreadLabel ? `${unreadLabel}. ` : ""}${
    badgeVerbKey ? asSentence(spokenText) : `${spokenText}.`
  }${spokenReason} ${t(
    badgeVerbKey ??
      (rowGoesToProfile
        ? "notifications:actions.viewProfile"
        : "notifications:actions.viewThread"),
  )}`;

  return (
    <FadeIn
      key={notification.id}
      delay={Math.min(index, 8) * 60}
      className={[
        styles.item,
        isContentRow ? styles.contentRow : styles.notificationRow,
        isCompact && !isContentRow && styles.itemCompact,
        isUnread && styles.unread,
      ]
        .filter(Boolean)
        .join(" ")}
      // The container is plain, non-interactive markup: it holds real links
      // (avatar, actor name) and action buttons, and ARIA forbids interactive
      // content inside a role="button". Row-level navigation lives on the
      // overlay link below instead; clicking or keyboard-activating anything
      // in the row bubbles here and marks it read.
      onClick={() => {
        refreshGrantedAccess();
        onMarkRead(notification.id);
      }}
    >
      {rowHref && (
        <Link to={linkToPath(rowHref)} className={styles.rowLink}>
          <span className="visuallyHidden">{rowLabel}</span>
        </Link>
      )}
      {isUnread && !isContentRow && (
        <span className={styles.unreadDot} aria-hidden />
      )}
      {isUnread && !rowHref && (
        <span className="visuallyHidden">{unreadLabel}</span>
      )}
      {isContentRow ? (
        <NotificationItemLeadFrame
          notification={notification}
          shape={leadShape}
          isUnread={isUnread}
        />
      ) : (
        <NotificationItemLead
          notification={notification}
          isCompact={isCompact}
          isUnread={isUnread}
        />
      )}
      <div className={styles.body}>
        {/* Its own line above the sentence: the actor's name sits inside
            translated copy, so the badge cannot go beside it, and as a row
            sibling it took a whole column from the text. Collapses when the
            actor is not staff. */}
        <div className={styles.staffBadges}>
          <MemberStaffBadge slug={notification.actorSlug} />
        </div>
        <NotificationItemSentence
          notification={notification}
          othersLabel={othersLabel}
        />
        {isContentRow ? (
          <NotificationItemMetaLine notification={notification} />
        ) : (
          <div className={styles.meta}>{notification.meta}</div>
        )}
        {/* The whole reason as a plain text node, so the member reads every
            word of the moderators' free text exactly as it was written. */}
        {reason && (
          <p className={styles.reason}>
            <span className={styles.reasonLead}>{reasonLead}</span> {reason}
          </p>
        )}
        {notification.actions && (
          <NotificationItemActions
            notificationId={notification.id}
            actions={notification.actions}
            onResolve={onResolve}
            onBeforeNavigate={refreshGrantedAccess}
            onMarkRead={onMarkRead}
            senderName={notification.actor?.name}
          />
        )}
      </div>
      {!isContentRow && <div className={styles.time}>{notification.time}</div>}
      {/* PRD-224. Every row has an X, so a member is never stuck looking at
          something they have already dealt with. Sits above the overlay row
          link and stops the click there, so the X never also navigates into
          the row. */}
      <IconButton
        size="sm"
        className={styles.dismiss}
        aria-label={t(DISMISS_LABEL_KEYS[dismissAction])}
        onClick={(event) => {
          event.stopPropagation();
          onDismiss(notification.id);
        }}
      >
        <FiX aria-hidden />
      </IconButton>
    </FadeIn>
  );
}
