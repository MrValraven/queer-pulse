import type { ReactNode } from "react";
import type { IconType } from "react-icons";
import type { AvatarTint } from "../../shared/components/ui/Avatar";
import type { TranslateOptions } from "../../shared/i18n/types";

// "messages" was retired: private-message alerts live only in the message-icon
// unread badge and push notifications, never in the in-app notifications centre.
export type NotifType = "events" | "community" | "platform";

/**
 * The colour family of a notification's icon tile, one per area of the app:
 * coral for events, violet for people and communities, rose for culture and
 * Studio, jade for housing and the directory, amber for recognition, and
 * plum for account and staff mail. A toned tile draws its wash and glyph
 * colour from CSS (both flip in dark mode), and `background` is only the
 * fallback for a tile without a tone.
 */
export type NotificationIconTone =
  "coral" | "violet" | "rose" | "jade" | "amber" | "plum";

/**
 * The mark a `Notification.picture` wears on its corner. `clock` is the
 * event reminder's: the event is almost here.
 */
export type NotificationPictureBadge = "clock";

/** A row's leading photo and the badge on its corner. */
export interface NotificationPicture {
  /** An absolute, ready-to-use image URL. */
  src: string;
  badge: NotificationPictureBadge;
}

export interface NotifAction {
  label: string;
  variant: "primary" | "ghost";
  href: string;
  /**
   * When set, the action resolves the notification in place (removes it from the
   * list) instead of navigating, showing this confirmation toast.
   */
  resolve?: { toast: string };
  /**
   * When set, the action ANSWERS a connection request from the row itself
   * (PRD-15): `PATCH /connections/:id`, then resolve the row with `toast`.
   *
   * "Someone wants to connect" used to deep-link to a profile and nothing else,
   * so answering meant finding `/account/connections` on your own. This is the
   * same mechanism the persona-credit row proved out, with a mutation behind it
   * rather than a destination.
   *
   * `href` stays required and points at the member's profile, so a row whose
   * mutation cannot run (no connection id) still reaches somewhere real.
   */
  connectionResponse?: {
    connectionId: string;
    memberSlug: string;
    action: "accept" | "decline";
    toast: string;
  };
  /**
   * When set, the action WEARS the earned community badge from the row itself
   * (`PUT /communities/:slug/flair`), then toasts `toast`. The row stays: the
   * member may still open the sheet from it. `href` is the sheet link, so a
   * row whose mutation cannot run still reaches somewhere real.
   */
  wearBadge?: {
    communitySlug: string;
    badgeId: string;
    toast: string;
  };
  /**
   * When set, the action opens the report dialog for the community gift the
   * row is about (`subjectType` `community_gift`, `subjectId` the gift id).
   * `giftName` names the gift in the dialog. The row stays.
   */
  reportGift?: {
    giftId: string;
    giftName: string;
  };
}

export interface Notification {
  /**
   * A uuid in live mode, a small number in the demo mock. Opaque either way —
   * only ever compared and used as a React key, never arithmetic.
   */
  id: string | number;
  type: NotifType;
  unread: boolean;
  /**
   * The member hid this row from the nav bell's dropdown with its X. The bell
   * leaves it out; the notifications page still lists it, read. `false` when
   * an older backend omits the field.
   */
  isHiddenFromBell: boolean;
  /** Either an avatar (initials + tint, optionally a real photo) or an emoji
   *  icon with a background. */
  avatar?: { initials: string; tint: AvatarTint; src?: string };
  icon?: { Glyph: IconType; background: string; tone?: NotificationIconTone };
  /**
   * A photo that leads the row in place of the icon tile, with a small badge
   * pinned to its bottom-right corner. Set on an `event_reminder` row whose
   * payload carries the event's cover (`eventCoverUrl`), where the clock
   * badge says the event is almost here. `icon` stays set alongside it, so a
   * photo that fails to load falls back to the kind's tile. An avatar wins
   * over it. Absent on every other row.
   */
  picture?: NotificationPicture;
  /**
   * The row is good news for the reader (approved, accepted, earned, live,
   * joined). The lead then celebrates: an icon tile turns into the warm
   * coral-to-amber tile, and any lead (tile or avatar) wears a small filled
   * star on its corner. Absent on every other row.
   */
  isCelebration?: boolean;
  /** Member slug of the person named inside `text`, when `text` names one and
   *  that person has a real member account. `text` is a `ReactNode` blob (an
   *  interpolated `<Translation>` or plain string) with no separate name
   *  field, so this is the only handle a staff badge can hang off. Omitted
   *  for org/system/anonymous rows. */
  actorSlug?: string;
  /**
   * The member behind a person-based notification (connection, vouch, intro,
   * event invite), resolved live. When present, the row renders their name as a
   * link and their avatar links to the same profile. `textKey` is the
   * personalized `notifications:type.<kind>.textNamed` copy with a
   * `<profile>{name}</profile>` slot; absent when no personalized copy exists.
   * `textValues` carries the row's other tokens (`{listingName}`, …) into that
   * copy; `name` always comes from the actor.
   */
  actor?: {
    name: string;
    href: string;
    textKey?: string;
    textValues?: TranslateOptions;
  };
  /**
   * Deep-link to the discussion the notification originated from (a forum
   * thread or a community post), derived from the backend payload's `source`
   * + slug fields. Absent when the payload carries no usable source (e.g. a
   * non-mention row, or a community flat-post/reply payload that has no
   * `communitySlug`) — the row then falls back to just the actor link, same
   * as before this field existed.
   */
  sourceHref?: string;
  text: ReactNode;
  /**
   * How many members beyond the one named in `text` did the same thing to the
   * same subject. `0` (or absent) on an ordinary row; a positive count turns the
   * row into "Ana and 39 others replied", which is one row for one conversation
   * rather than forty rows for forty replies. See the backend's
   * `notification-bundling.ts` for which notifications collapse and which never
   * do.
   */
  otherActorCount?: number;
  /**
   * Whether this row's own copy already carries a count, so `NotificationItem`
   * must suppress the generic `otherActorCount` bundle suffix rather than
   * append it on top. Set for `admin_queue_item`, which bundles on a QUEUE
   * rather than on an actor: its copy already reads "4 items are waiting for
   * a look", and appending "and 3 others" to that would both double-count and
   * speak about people where none are named. `false` (or absent) for every
   * other kind, which keeps the generic suffix.
   */
  hasOwnBundleCount?: boolean;
  /** The kind's short label ("Group listing", "Housing"). */
  meta: string;
  /**
   * The free text someone wrote to explain a decision on this row: a
   * moderator's note, a reviewer's or admin's reason (PRD-402). Trimmed, and
   * present only when the payload carries a non-empty one. The row shows it
   * in full under the sentence, as a text node.
   */
  reason?: string;
  /**
   * Whether a member wrote `reason` (a request for staff to review a
   * community's owner). Staff wrote every other reason. Lets the row pick a
   * lead-in naming the right author.
   */
  isReasonFromMember?: boolean;
  /**
   * The catalog key of this kind's own reason lead-in, when the reason is not
   * a decision's reason: `listing_suggestion_needs_info` carries the
   * moderators' question (PRD-433). Wins over `isReasonFromMember`.
   */
  reasonLeadKey?: string;
  time: string;
  /**
   * Raw ISO creation time behind the display `time` label. The page's
   * "Today & recent" / "Earlier" headers bucket on this; without it they were
   * a positional slice (first seven rows = "recent") that filed today's eighth
   * notification under "Earlier". Absent rows stay in the first bucket rather
   * than being filed under a header nothing justifies.
   */
  createdAtIso?: string;
  actions?: NotifAction[];
  /**
   * Opening this row or using its action reads the member's Studio access
   * again (`studio_access_granted`), so the page it lands on never trusts an
   * answer cached from before the grant.
   */
  shouldRefreshStudioAccess?: boolean;
  /**
   * Opening this row or using its action reads the member's Cinema access
   * again (`cinema_access_granted`), so the page it lands on never trusts an
   * answer cached from before the grant.
   */
  shouldRefreshCinemaAccess?: boolean;
}
