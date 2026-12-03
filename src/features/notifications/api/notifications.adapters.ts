import type { IconType } from "react-icons";
import {
  FiActivity,
  FiAlertOctagon,
  FiAlertTriangle,
  FiArchive,
  FiBell,
  FiCalendar,
  FiCheckCircle,
  FiClipboard,
  FiFlag,
  FiInbox,
  FiRepeat,
  FiShield,
  FiUserCheck,
  FiUserX,
  FiUsers,
} from "react-icons/fi";
import {
  businessPath,
  communityHref,
  communityPostHref,
  personaUpdatesPath,
  routes,
  thread,
} from "../../../app/routeMap";
import { gatheringPath } from "../../gatherings/data";
import {
  collabResponseKey,
  COLLAB_RESPONSE_KIND,
} from "./communityCollabNotifications";
import {
  gatheringInviteSourceHref,
  isGatheringInviteSource,
} from "./gatheringInviteHrefs";
import { writerTabHref } from "../../magazine/writerTabs";
import { readCommunityKind } from "../../communities/communityKind";
import { kindCopyKey, withKindCopy } from "../../communities/communityKindCopy";
import { barterProposalsPath } from "../../economy/barterProposals.paths";
import { adminQueueRoute } from "./adminQueueRoutes";
import { studioReleasePath, studioTrackPath } from "../../studio/studioPaths";
import { lifecycleKeyFor } from "./notificationKindCopy";
import {
  isCelebrationNotification,
  NOTIFICATION_KIND_ICONS,
  NOTIFICATION_KIND_TONES,
} from "./notificationKindIcons";
import {
  lifecycleSourceHref,
  personaImportHref,
} from "./notificationKindHrefs";
import { COMMUNITY_INVITATIONS_PATH } from "../../communities/communityInvitations.path";
import {
  applyCommunityBadgeRow,
  communityBadgeSourceHref,
  isCommunityBadgeKind,
} from "../communityBadgeNotifications";
import { isMemberWrittenReason } from "./notificationReason";
import { reasonLeadKeyOf } from "./notificationReason";
import type { AvatarTint } from "../../../shared/components/ui/Avatar";
import type { Language, TFunction } from "../../../shared/i18n/types";
import type { Formatters } from "../../../shared/i18n/format";
import type {
  Notification,
  NotificationPicture,
  NotifType,
} from "../notifications.types";
import {
  formatNotification,
  goTogetherPairInviteIsWoken,
  type NotificationKind,
} from "./formatNotification";
import type {
  NotificationActorDTO,
  NotificationDTO,
} from "./notifications.api";

/**
 * The category glyph an unknown kind renders with (no avatar from the API).
 * Every known kind draws its own glyph from `NOTIFICATION_KIND_ICONS`.
 */
const KIND_ICONS: Record<NotifType, IconType> = {
  events: FiCalendar,
  community: FiUsers,
  platform: FiBell,
};

/** Subtle tinted background behind each kind's icon, matching the mock palette. */
const KIND_ICON_BACKGROUND: Record<NotifType, string> = {
  events: "rgba(var(--accent-rgb), .1)",
  community: "rgba(var(--plum-rgb), .07)",
  platform: "rgba(var(--plum-rgb), .07)",
};

/** The icon tile a row renders when it has no actor avatar. */
type NotificationIcon = NonNullable<Notification["icon"]>;

/**
 * The icon a row starts with: a known kind draws its own glyph in its area's
 * tone, and an unknown kind draws its category glyph on the category ground
 * with no tone.
 */
function defaultIconFor(
  kind: NotificationKind | null,
  category: NotifType,
): NotificationIcon {
  const background = KIND_ICON_BACKGROUND[category];
  if (!kind) return { Glyph: KIND_ICONS[category], background };
  return {
    Glyph: NOTIFICATION_KIND_ICONS[kind],
    background,
    tone: NOTIFICATION_KIND_TONES[kind],
  };
}

/**
 * The icon a newly-filed report renders with, or `undefined` for every other
 * kind. This is the ONE place a row overrides the three-icon category map
 * above, and it earns it: a moderator's bell is otherwise a wall of identical
 * platform bells, and an emergency report (outing or doxxing, the two reasons
 * carrying a 1-hour SLA) has to be pickable out of that wall at a glance.
 *
 * Emergency gets a warning triangle on a coral wash; every other severity gets
 * a flag on the ordinary platform ground, so the emphasis stays meaningful
 * instead of shouting on every report.
 */
/**
 * The icon an account/security row renders with, or `undefined` for every other
 * kind. The second and last override of the three-icon category map, on the
 * same reasoning as `reportIconFor`: a member scanning a wall of identical
 * platform bells has to be able to pick out the one telling them their account
 * was signed in to somewhere they do not recognise.
 *
 * A shield, not a warning triangle. The row is not an accusation — most new
 * sign-ins are the member buying a laptop — and dressing it as an alarm every
 * time is how a real one stops being noticed.
 */
function securityIconFor(
  kind: NotificationKind | null,
): NotificationIcon | undefined {
  if (
    kind !== "security_new_sign_in" &&
    kind !== "account_export_ready" &&
    kind !== "account_deletion_final_warning" &&
    kind !== "dsar_resolved"
  ) {
    return undefined;
  }
  return {
    Glyph: FiShield,
    background: KIND_ICON_BACKGROUND.platform,
    tone: "plum",
  };
}

/**
 * The icon a reviewed intake submission renders with, or `undefined` for every
 * other kind. An inbox tray, deliberately not the shield above: the member sent
 * something in and it came back with an answer, which is a different feeling
 * from anything about their account's safety. Keeping the two apart is what
 * stops the shield from becoming the generic "platform" glyph it would be if
 * every system row borrowed it.
 */
function intakeIconFor(
  kind: NotificationKind | null,
): NotificationIcon | undefined {
  if (kind !== "intake_reviewed") return undefined;
  return {
    Glyph: FiInbox,
    background: KIND_ICON_BACKGROUND.platform,
    tone: "plum",
  };
}

/**
 * The icon a persona creator handoff renders with, or `undefined` for every
 * other kind. A repeat arrow for a role that moved on to someone else, the
 * same glyph the demo row in `notificationsListActivity.data.tsx` uses, so a
 * handoff looks alike in both modes.
 */
function personaHandoffIconFor(
  kind: NotificationKind | null,
): NotificationIcon | undefined {
  if (kind !== "subprofile_creator_changed") return undefined;
  return {
    Glyph: FiRepeat,
    background: KIND_ICON_BACKGROUND.community,
    tone: NOTIFICATION_KIND_TONES.subprofile_creator_changed,
  };
}

function reportIconFor(
  kind: NotificationKind | null,
  payload: Record<string, unknown> | null | undefined,
): NotificationIcon | undefined {
  if (kind !== "report_filed" && kind !== "community_report_filed") {
    return undefined;
  }
  const isEmergency = payload?.severity === "emergency";
  return isEmergency
    ? { Glyph: FiAlertTriangle, background: "rgba(var(--accent-rgb), .18)" }
    : {
        Glyph: FiFlag,
        background: KIND_ICON_BACKGROUND.platform,
        tone: "plum",
      };
}

/**
 * The icon a TS-04 queue-health alert renders with, or `undefined` for every
 * other kind. The fourth and last override of the three-icon category map.
 *
 * The glyph tracks the payload's severity, so the row carries the level in a
 * second channel beside its words: a recovery notice and an emergency must not
 * look alike in a list being scanned. An unrecognised level falls to the
 * neutral activity glyph rather than claiming either extreme.
 */
function moderationQueueAlertIconFor(
  kind: NotificationKind | null,
  payload: Record<string, unknown> | null | undefined,
): NotificationIcon | undefined {
  if (kind !== "moderation_queue_alert") return undefined;
  const severity = payload?.severity;
  if (severity === "critical") {
    return {
      Glyph: FiAlertOctagon,
      background: "rgba(var(--danger-rgb), .18)",
    };
  }
  if (severity === "warning") {
    return {
      Glyph: FiAlertTriangle,
      background: "rgba(var(--amber-rgb), .22)",
    };
  }
  if (severity === "ok") {
    return { Glyph: FiCheckCircle, background: "rgba(var(--jade-rgb), .18)" };
  }
  return {
    Glyph: FiActivity,
    background: KIND_ICON_BACKGROUND.platform,
    tone: "plum",
  };
}

/**
 * The icon a PRD-31 ban-evasion escalation row renders with, or `undefined`
 * for every other kind. The fifth and last override of the three-icon category
 * map, on the reasoning `reportIconFor` set out: a moderator's bell is a wall
 * of identical platform bells, and these two rows are work.
 *
 * The two halves get different glyphs because they are opposite ends of one
 * case. A raised escalation is somebody barred being asked about, so it takes
 * the person glyph; a closed one is a case put away, so it takes the archive
 * glyph. Deliberately NOT a tick on a jade wash: a green check would read as
 * "cleared", and what staff found is exactly what this row does not say.
 *
 * Both stay on the ordinary platform ground rather than a coral or danger
 * wash. Neither is an emergency, and an escalation is a question rather than
 * an accusation.
 */
function banEvasionEscalationIconFor(
  kind: NotificationKind | null,
): NotificationIcon | undefined {
  if (kind === "ban_evasion_escalation_raised") {
    return {
      Glyph: FiUserX,
      background: KIND_ICON_BACKGROUND.platform,
      tone: "plum",
    };
  }
  if (kind === "ban_evasion_escalation_resolved") {
    return {
      Glyph: FiArchive,
      background: KIND_ICON_BACKGROUND.platform,
      tone: "plum",
    };
  }
  return undefined;
}

/**
 * The icon a `lead_assigned` row renders with, or `undefined` for every other
 * kind. Staff duty mail on the ordinary platform ground. The row resolves the
 * assigner as its actor and draws the avatar while the assigner exists, so this
 * glyph shows on a row whose assigner is gone.
 */
function leadAssignedIconFor(
  kind: NotificationKind | null,
): NotificationIcon | undefined {
  if (kind === "lead_assigned") {
    return {
      Glyph: FiUserCheck,
      background: KIND_ICON_BACKGROUND.platform,
      tone: "plum",
    };
  }
  return undefined;
}

/**
 * The icon a `cultural_task_assigned` or `cultural_task_batch_assigned` row
 * renders with, or `undefined` for every other kind. Staff duty mail on the
 * ordinary platform ground. The row resolves the assigner as its actor and
 * draws the avatar while the assigner exists, so this glyph shows on a row
 * whose assigner is gone.
 */
function culturalTaskIconFor(
  kind: NotificationKind | null,
): NotificationIcon | undefined {
  if (
    kind === "cultural_task_assigned" ||
    kind === "cultural_task_batch_assigned"
  ) {
    return {
      Glyph: FiClipboard,
      background: KIND_ICON_BACKGROUND.platform,
      tone: "plum",
    };
  }
  return undefined;
}

/**
 * Map a backend notification to the prototype's rich Notification view-model,
 * defaulting the prototype-only fields (avatars, action buttons) gracefully.
 *
 * The API serves no display text — only `type` + structured `payload` — so the
 * row's text and sub-line are rendered here through i18n, in the caller's
 * active language. Interactive actions stay a mock-only affordance for now.
 */
/**
 * Kinds that carry a personalized `type.<kind>.textNamed` string (a
 * `<profile>{name}</profile>` slot). Mirrors the backend types that resolve an
 * `actor`; a kind absent here still shows the actor's avatar + link but keeps
 * its generic copy rather than a missing i18n key.
 */
const PERSONALIZED_KINDS = new Set<NotificationKind>([
  // The assigner resolves as the actor; without one the row reads `.text`.
  "lead_assigned",
  "cultural_task_assigned",
  "cultural_task_batch_assigned",
  "connection_request",
  "connection_accepted",
  "vouch_received",
  "introduction_made",
  "event_invite",
  "event_invite_request",
  "event_invite_accepted",
  "event_cohost_invite",
  "event_lineup_invite",
  // SEC-112. The poster who invited the member onto their team.
  "volunteer_team_invite",
  // ENG-740. The invitee who answered the poster's team invite.
  "volunteer_team_accepted",
  "volunteer_team_declined",
  "volunteer_team_left",
  "event_lineup_accepted",
  "event_lineup_declined",
  "event_community_invite",
  "event_community_invite_response",
  "mention",
  "forum_reply",
  // Coverage-sweep kinds that carry a member actor (and so a `textNamed`
  // variant). The system-driven ones (join_request_approved/declined,
  // listing_approved, report_resolved, appeal_resolved, roadmap_status) resolve
  // no actor and keep their generic `.text`.
  "event_rsvp",
  "community_reply",
  "forum_thread_reply",
  // A gift names its sender as the actor.
  "community_gift_received",
  // A topic-new-post row always carries the posting member as an actor
  // (`payload.actorId`, written by `TopicFollowNotificationsListener`).
  "topic_new_post",
  "join_request_received",
  "job_application",
  "invite_accepted",
  "listing_review",
  // A named safe-space vouch resolves the voucher as the actor; an anonymous one
  // carries no `voucherId`, so `dto.actor` is null and the generic `.text` shows.
  "safe_space_vouch",
  // A swap proposal always carries the proposer as its actor, resolved
  // server-side into the standard `actor` field.
  "barter_proposal_received",
  // PRD-47. The subject of a review answering it: a business owner, an
  // employer, a housing lister. The actor is CONDITIONAL on this one, unlike
  // every other kind in this set, and that is why it can sit here safely: the
  // backend omits `payload.actorId` for a moderator-written reply, and the
  // business directory omits it again for a co-manager or an owner whose public
  // page does not name them, so nothing is outed by a bell row. Those rows
  // resolve no `dto.actor` at all and therefore never reach the branch below
  // that reads this set, keeping the generic `type.review_replied.text`
  // ("Someone replied to your review of Lux Cafe.").
  //
  // The named variant drops the business name, because `NotificationItem`
  // interpolates `{name}` and nothing else into a `textNamed` string (the same
  // constraint `barter_proposal_received` above hit). Naming the person is
  // worth that trade here: an actor-bearing row shows their face and links
  // their profile, so "Someone replied" beside a named avatar reads as a bug.
  // The reviewed thing is still one click away through `sourceHref`, which
  // resolves to the business page the reply is published on.
  "review_replied",
  // The magazine desk's message thread always carries its author (the editor,
  // or the writer answering them) as `payload.authorId`, resolved server-side
  // into the standard `actor` field. It is the one of the four desk kinds that
  // earns a named variant: the backend's payload allowlist has no entry for it,
  // so this row has no piece title to name and `{name}` is the only thing it
  // can say. The three PRD-121 kinds deliberately stay OUT of this set for the
  // mirror-image reason — `NotificationItem` interpolates `{name}` and nothing
  // else into a `textNamed` string, and naming the PIECE is what makes those
  // rows useful to a writer with several open, so their generic `.text` (which
  // carries `{title}`) wins. Their editor is still named by the avatar and the
  // profile link beside the row.
  "magazine_piece_message",
  // PRD-334. `group_added` deliberately stays OUT of this set, for the same
  // reason as the three PRD-121 desk kinds above: `NotificationItem`
  // interpolates `{name}` and nothing else into a `textNamed` string, and the
  // group's name is what makes the row worth reading. Its generic `.text`
  // carries both `{name}` (the adder, handed to `formatNotification` below)
  // and `{groupTitle}`, while the avatar and profile link still name the adder.
  //
  // The four listing co-management kinds always carry an actor (the owner on
  // the invite, the member on the accept/decline, the offering admin on the
  // offer). Their `textNamed` copy keeps `{listingName}`, which rides in on
  // `actor.textValues`, so the row names the person as a bold profile link
  // like every other person row and still says which listing it is about.
  "listing_co_manager_invite",
  "listing_co_manager_invite_accepted",
  "listing_co_manager_invite_declined",
  "listing_owner_offer",
  // Go together (design spec 2026-09-28), coordinator fix round 0. Both
  // always carry an actor: `go_together_pair_invite` names the partner who
  // opted in as a pair, `go_together_mutual` names the other member who also
  // answered "yes" to meeting again. Their `textNamed` copy keeps
  // `{eventTitle}`, which rides in on `actor.textValues` the same way the
  // four listing co-management kinds above keep `{listingName}`, so the row
  // names the person as a bold profile link and still says which gathering
  // or group it is about.
  "go_together_pair_invite",
  "go_together_mutual",
  // ENG-409. The three kinds from `notificationKindCopy.ts` whose backend
  // `ACTOR_PAYLOAD_KEY` entry resolves an actor: the host who posted an
  // announcement, the member who sent a persona invite, and the co-owner who
  // accepted one. The two persona `textNamed` strings keep
  // `{subprofileName}`, which rides in on `actor.textValues`.
  "event_announcement",
  "subprofile_invite",
  "subprofile_co_owner_joined",
  // PRD-408. The author who credited the member as co-author. The actor is
  // CONDITIONAL, like `review_replied`: an anonymous or QueerPulse Official
  // thread omits `payload.actorId`, resolves no `dto.actor`, and keeps the
  // generic `.text` ("You were credited as co-author on …"). The named copy
  // keeps `{threadTitle}`, which rides in on `actor.textValues`.
  "forum_co_author_credit",
  // Studio collaborative playlists. Each carries the counterpart member as
  // its actor; the named copy keeps `{playlistName}` (and `{personaName}` on
  // a pick), which ride in on `actor.textValues`.
  "studio_playlist_editor_invite",
  "studio_playlist_editor_invite_accepted",
  "studio_playlist_editor_invite_declined",
  "studio_playlist_editor_added",
  // PRD-514. The owner who offered a community, and the member who declined
  // one. The named copy keeps `{communityName}`, which rides in on
  // `actor.textValues`.
  "community_ownership_offered",
  "community_ownership_offer_declined",
]);

/**
 * Kinds whose own copy already counts their bundled rows, so the row adds no
 * "and 3 others" suffix: `admin_queue_item`, `studio_release_published`,
 * `studio_credit_requested`, `persona_post`, `studio_episode_published` and
 * `studio_purchase_claimed`, `studio_landing_preview_requested` and
 * `studio_landing_preview_live`.
 */
const OWN_BUNDLE_COUNT_KINDS: ReadonlySet<string> = new Set([
  "admin_queue_item",
  "studio_release_published",
  "studio_credit_requested",
  "persona_post",
  "studio_episode_published",
  "studio_purchase_claimed",
  "studio_landing_preview_requested",
  "studio_landing_preview_live",
]);

/** Studio kinds: their actions, and the access refresh a grant asks for when
 *  the row is opened (the page it lands on must not read an answer cached from
 *  before the grant). */
function applyStudioKindExtras(
  view: Notification,
  dto: NotificationDTO,
  t: TFunction,
): void {
  const kindActions = studioKindActions(dto, t);
  if (kindActions) view.actions = kindActions;
  if (dto.type === "studio_access_granted")
    view.shouldRefreshStudioAccess = true;
}

/** Cinema kinds: their one action each, and the access refresh a grant asks
 *  for when the row is opened (the Cinema pages must not trust an answer
 *  cached from before the grant). */
function applyCinemaKindExtras(
  view: Notification,
  dto: NotificationDTO,
  t: TFunction,
): void {
  if (dto.type === "cinema_access_granted") {
    view.shouldRefreshCinemaAccess = true;
    view.actions = [
      {
        label: t("notifications:actions.openCinema"),
        variant: "primary",
        href: routes.cinema,
      },
    ];
  }
  if (dto.type === "cinema_submission_decided") {
    view.actions = [
      {
        label: t("notifications:actions.readCinemaDecision"),
        variant: "primary",
        href: routes.cinemaSubmitMine,
      },
    ];
  }
  if (dto.type === "cinema_credited") {
    view.actions = [
      {
        label: t("notifications:actions.reviewCinemaCredit"),
        variant: "primary",
        href: routes.cinemaMyCredits,
      },
    ];
  }
}

/**
 * Studio discovery: a credit request offers one action, straight to the
 * credits inbox, where the member accepts or declines. Studio purchases: a
 * payment waiting offers Review payments on the persona's list; the buyer's
 * three answers offer their purchases. Any other kind has none of these.
 */
function studioKindActions(
  dto: NotificationDTO,
  t: TFunction,
): Notification["actions"] | undefined {
  if (dto.type === "studio_credit_requested") {
    return [
      {
        label: t("notifications:actions.reviewCredit"),
        variant: "primary",
        href: routes.studioCredits,
      },
    ];
  }
  if (dto.type === "studio_access_granted") {
    return [
      {
        label: t("notifications:actions.openStudio"),
        variant: "primary",
        href: routes.studio,
      },
    ];
  }
  if (dto.type === "studio_landing_preview_requested") {
    return [
      {
        label: t("notifications:actions.answerLandingPreview"),
        variant: "primary",
        href: lifecycleSourceHref(dto.type, dto.payload)?.href ?? "",
      },
    ];
  }
  if (dto.type === "studio_purchase_claimed") {
    return [
      {
        label: t("notifications:actions.reviewPayments"),
        variant: "primary",
        href: lifecycleSourceHref(dto.type, dto.payload)?.href ?? "",
      },
    ];
  }
  if (
    dto.type === "studio_purchase_confirmed" ||
    dto.type === "studio_purchase_declined" ||
    dto.type === "studio_purchase_expired"
  ) {
    return [
      {
        label: t("notifications:actions.openPurchases"),
        variant: "primary",
        href: routes.musicPurchases,
      },
    ];
  }
  return undefined;
}

/**
 * Studio artist kinds: the one action of a `studio_episode_published` row,
 * straight to the episode. A payload without a track id has no action and the
 * row stays.
 */
function studioEpisodeActionsOf(
  dto: NotificationDTO,
  t: TFunction,
): Notification["actions"] | undefined {
  if (dto.type !== "studio_episode_published") return undefined;
  const episodePayload = dto.payload as {
    trackId?: unknown;
    trackTitle?: unknown;
  } | null;
  const trackId = episodePayload?.trackId;
  if (typeof trackId !== "string" || !trackId) return undefined;
  const trackTitle =
    typeof episodePayload?.trackTitle === "string" && episodePayload.trackTitle
      ? episodePayload.trackTitle
      : null;
  return [
    {
      label: t("notifications:actions.listenNow"),
      variant: "primary",
      href: studioTrackPath(trackId, trackTitle),
    },
  ];
}

/**
 * The icon a per-kind override draws, or `undefined` when the kind keeps its
 * default. Each override covers its own kinds, and none of these rows clears
 * its glyph for an actor: a report never names the reporter, an account or
 * intake row and a persona handoff set no actor, a queue-health alert has
 * none by design (an actor would run the recipients' block and mute lists
 * over an operational alert), a ban-evasion escalation names neither side,
 * and lead and task assignments show the glyph once the assigner is gone.
 */
function overrideIconFor(
  kind: NotificationKind | null,
  payload: Record<string, unknown> | null | undefined,
): NotificationIcon | undefined {
  return (
    reportIconFor(kind, payload) ??
    securityIconFor(kind) ??
    intakeIconFor(kind) ??
    personaHandoffIconFor(kind) ??
    moderationQueueAlertIconFor(kind, payload) ??
    banEvasionEscalationIconFor(kind) ??
    leadAssignedIconFor(kind) ??
    culturalTaskIconFor(kind)
  );
}

/**
 * The photo an event reminder leads with: the event's cover from the
 * payload's `eventCoverUrl`, wearing the clock badge that says the event is
 * almost here. `undefined` for every other kind, and for a reminder whose
 * event has no cover or whose backend predates the field, which keeps the
 * clock tile.
 */
function eventReminderPictureFor(
  kind: NotificationKind | null,
  payload: Record<string, unknown> | null | undefined,
): NotificationPicture | undefined {
  if (kind !== "event_reminder") return undefined;
  const eventCoverUrl = payload?.eventCoverUrl;
  if (typeof eventCoverUrl !== "string") return undefined;
  const trimmedCoverUrl = eventCoverUrl.trim();
  if (!trimmedCoverUrl) return undefined;
  return { src: trimmedCoverUrl, badge: "clock" };
}

/**
 * The suffix of a personalized row's copy key. A woken Go together invite
 * says it was made earlier (ENG-750); every other row keeps `textNamed`.
 */
function namedTextVariantOf(
  kind: NotificationKind | null,
  payload: unknown,
): "textNamed" | "textNamedEarlier" {
  return kind === "go_together_pair_invite" &&
    goTogetherPairInviteIsWoken(payload)
    ? "textNamedEarlier"
    : "textNamed";
}

export function notificationDtoToView(
  dto: NotificationDTO,
  t: TFunction,
  fmt: Formatters,
  language?: Language,
): Notification {
  // A row about a book club reads its book club copy; a payload with no
  // `communityKind` (an older backend, a deleted community) reads as a
  // community, so its copy stays as it was.
  const communityKind = readCommunityKind(dto.payload?.communityKind);
  const { text, meta, reason, category, kind, textValues } = formatNotification(
    dto.type,
    dto.payload,
    withKindCopy(t, communityKind),
    // `security_new_sign_in` prints the wall-clock time of the sign-in in the
    // member's own language; every other kind ignores this argument.
    fmt,
    // `admin_queue_item` renders its own count, because it bundles on the
    // queue and one row can stand for several arrivals.
    dto.otherActorCount,
    // `group_added` names the adder in its plain `.text` (it is not a
    // personalized kind); every other kind ignores this argument.
    dto.actor ? actorName(dto.actor) : undefined,
    // `badge_earned` names a quiz badge in the viewer's language.
    language,
  );
  const view: Notification = {
    // Backend ids are uuids — pass through as-is. Coercing with Number() would
    // yield NaN for every row (duplicate React keys, un-markable rows).
    id: dto.id,
    type: category,
    // The backend sends `read`; the view-model is phrased the other way round.
    // Missing/!boolean degrades to unread so a row is never silently swallowed.
    unread: dto.read !== true,
    // Only an explicit `true` hides a row from the bell. An older backend
    // that never sends the field keeps every row in the bell, as before.
    isHiddenFromBell: dto.isHiddenFromBell === true,
    icon: defaultIconFor(kind, category),
    text,
    meta,
    // `admin_queue_item`'s own copy already carries the count ("4 items are
    // waiting for a look"), so `NotificationItem` must not also append the
    // generic "and 3 others" bundle suffix on top of it: that would both
    // double-count and speak about people where none are named.
    // `studio_release_published`, `studio_credit_requested`,
    // `studio_purchase_claimed`, both `studio_landing_preview_*` kinds and
    // `studio_episode_published` count their
    // bundled rows in their own copy too.
    hasOwnBundleCount: kind !== null && OWN_BUNDLE_COUNT_KINDS.has(kind),
    time: formatTime(dto.createdAt, fmt),
    createdAtIso: dto.createdAt,
  };
  // Good news for the reader celebrates its lead. Absent on every other row.
  if (kind && isCelebrationNotification(kind, dto.payload))
    view.isCelebration = true;
  // PRD-402: a decision's written reason rides beside the label; the row
  // renders it under the sentence. Absent keys stay absent on the view.
  if (reason) {
    view.reason = reason;
    if (isMemberWrittenReason(dto.type)) view.isReasonFromMember = true;
    const reasonLeadKey = reasonLeadKeyOf(dto.type);
    if (reasonLeadKey) view.reasonLeadKey = reasonLeadKey;
  }

  // When the backend resolved the acting member, upgrade the row from an
  // anonymous icon + "someone …" to their avatar, name, and a profile link.
  if (dto.actor) {
    const name = actorName(dto.actor);
    // A mention from a matched Go together chat names its actor by first
    // name only, with an empty slug and lastName (product decision: no
    // profile link there). `hasProfile` is false for exactly that row.
    const hasProfile = Boolean(dto.actor.slug);
    const href = hasProfile ? `${routes.members}/${dto.actor.slug}` : "";
    // `mention` rows branch their copy by `payload.entityKind` (who/what was
    // actually @-mentioned — member/community/business/event/thread). No
    // `entityKind` (older rows) or `entityKind === "member"` keeps the flat
    // `mention.textNamed` key; every other kind, mirrors
    // `formatNotification`'s `mentionKeyFor`.
    // A member tagged in a gathering's description reads "in a gathering".
    const { entityKind, source } =
      (dto.payload as { entityKind?: string; source?: string } | null) ?? {};
    const isMemberMention = !entityKind || entityKind === "member";
    // A collab answer names the responder in one line per decision. An RSVP
    // row that carries the event's title reads the `event_rsvp.titled` pair.
    const namedKey =
      kind === COLLAB_RESPONSE_KIND
        ? collabResponseKey(dto.payload)
        : kind === "event_rsvp"
          ? lifecycleKeyFor(kind, dto.payload)
          : kind !== "mention"
            ? kind
            : !isMemberMention
              ? `mention.${entityKind}`
              : source === "event"
                ? "mention.gathering"
                : kind;
    view.actorSlug = hasProfile ? dto.actor.slug : undefined;
    const isPersonalized = Boolean(kind && PERSONALIZED_KINDS.has(kind));
    const namedVariant = namedTextVariantOf(kind, dto.payload);
    view.actor = {
      name,
      href,
      textKey: isPersonalized
        ? kindCopyKey(
            `notifications:type.${namedKey}.${namedVariant}`,
            communityKind,
          )
        : undefined,
      textValues: isPersonalized ? textValues : undefined,
    };
    if (hasProfile) {
      view.avatar = {
        initials: actorInitials(dto.actor),
        tint: tintForSlug(dto.actor.slug),
        src: dto.actor.avatarUrl ?? undefined,
      };
      // The icon is the fallback for actor-less rows; drop it so the avatar shows.
      view.icon = undefined;
    }
  }

  view.sourceHref = sourceHrefFromPayload(dto.type, dto.payload);

  // The per-kind overrides run after the actor branch above, which clears
  // `icon` for an actor-bearing row, so each override is the last word.
  const overrideIcon = overrideIconFor(kind, dto.payload);
  if (overrideIcon) view.icon = overrideIcon;

  // An event reminder leads with the event's cover when the payload carries
  // one. `icon` stays set, so a photo that fails to load shows the clock tile.
  const picture = eventReminderPictureFor(kind, dto.payload);
  if (picture) view.picture = picture;

  // PRD-15. "Someone wants to connect" carries the two answers themselves,
  // through the exact mechanism `subprofile_credit` below proved out: a
  // populated `.actions` on the view-model, rendered by `NotificationItem`.
  // The difference is that these two run a mutation rather than navigate, so
  // answering no longer means finding `/account/connections` on your own.
  //
  // Gated on BOTH ids being present: the connection id (allowlisted onto this
  // type's payload for exactly this) and the actor's slug, which is what the
  // optimistic local move is keyed by. A row missing either keeps its plain
  // deep-link to the profile rather than showing buttons that cannot act.
  const connectionId = (dto.payload as { connectionId?: unknown } | null)
    ?.connectionId;
  if (
    dto.type === "connection_request" &&
    typeof connectionId === "string" &&
    connectionId &&
    dto.actor
  ) {
    const memberSlug = dto.actor.slug;
    const firstName = dto.actor.firstName.trim() || actorName(dto.actor);
    view.actions = [
      {
        label: t("notifications:actions.accept"),
        variant: "primary",
        href: `${routes.members}/${memberSlug}`,
        connectionResponse: {
          connectionId,
          memberSlug,
          action: "accept",
          toast: t("notifications:actions.acceptedToast", { name: firstName }),
        },
      },
      {
        label: t("notifications:actions.decline"),
        variant: "ghost",
        href: `${routes.members}/${memberSlug}`,
        connectionResponse: {
          connectionId,
          memberSlug,
          action: "decline",
          toast: t("notifications:actions.declinedToast"),
        },
      },
    ];
  }

  // `subprofile_credit` (Personas discovery Phase 5, Decision §3): the first
  // live notification kind to populate `.actions`, and the pattern the
  // connection-request block above follows. `NotificationItem` renders it fine
  // (its `{notification.actions && …}` guard has no demo-only condition, it
  // was simply never given a live value before this). The deep link comes
  // straight from `payload.deepLink` (the persona's own page, resolved
  // server-side); a missing/malformed one just drops the second action
  // rather than risk a broken href.
  if (dto.type === "subprofile_credit") {
    const deepLink = (dto.payload as { deepLink?: unknown } | null)?.deepLink;
    view.actions = [
      {
        label: t("notifications:actions.makePersona"),
        variant: "primary",
        href: `${routes.subprofilesDashboard}?create=1`,
      },
      ...(typeof deepLink === "string" && deepLink
        ? [
            {
              label: t("notifications:actions.seeTheWork"),
              variant: "ghost" as const,
              href: deepLink,
            },
          ]
        : []),
    ];
  }

  // `persona_update` (PRD-208): one action, straight to the persona whose new
  // work this row is about. Same contract as `subprofile_credit` above — the
  // deep link is resolved server-side and a missing or malformed one drops the
  // action rather than rendering a broken href, so the row still reads as a
  // notification with no dead link on it.
  if (dto.type === "persona_update") {
    const deepLink = (dto.payload as { deepLink?: unknown } | null)?.deepLink;
    if (typeof deepLink === "string" && deepLink) {
      view.actions = [
        {
          label: t("notifications:actions.seeTheWork"),
          variant: "primary",
          href: deepLink,
        },
      ];
    }
  }

  // `persona_import_ready`: episodes from a connected feed are waiting for
  // review. One action, straight to the persona's editor Import pane (the
  // same place the row itself opens).
  if (dto.type === "persona_import_ready") {
    view.actions = [
      {
        label: t("notifications:actions.reviewEpisodes"),
        variant: "primary",
        href: personaImportHref(dto.payload),
      },
    ];
  }

  // Studio v2: one action, straight to the new release. A payload without a
  // release id drops the action and keeps the row.
  if (dto.type === "studio_release_published") {
    const releasePayload = dto.payload as {
      releaseId?: unknown;
      releaseTitle?: unknown;
    } | null;
    const releaseId = releasePayload?.releaseId;
    if (typeof releaseId === "string" && releaseId) {
      const releaseTitle =
        typeof releasePayload?.releaseTitle === "string" &&
        releasePayload.releaseTitle
          ? releasePayload.releaseTitle
          : null;
      view.actions = [
        {
          label: t("notifications:actions.listenNow"),
          variant: "primary",
          href: studioReleasePath(releaseId, releaseTitle),
        },
      ];
    }
  }

  // Studio artist kinds: one action, straight to the episode.
  view.actions = studioEpisodeActionsOf(dto, t) ?? view.actions;

  // Studio v3: one action, straight to the persona's Updates block. A
  // payload without an address drops the action and keeps the row.
  if (dto.type === "persona_post") {
    const handle = (dto.payload as { subprofileSlugOrHandle?: unknown } | null)
      ?.subprofileSlugOrHandle;
    if (typeof handle === "string" && handle) {
      view.actions = [
        {
          label: t("notifications:actions.readUpdate"),
          variant: "primary",
          href: personaUpdatesPath(handle),
        },
      ];
    }
  }

  applyStudioKindExtras(view, dto, t);
  applyCinemaKindExtras(view, dto, t);
  applyListingTeamAction(view, dto, t);
  // Community badges: the row's actions and glyph.
  applyCommunityBadgeRow(view, dto.type, dto.payload, t, textValues ?? {});

  return view;
}

/**
 * Meet the team and members on the business team: one action on an invite or
 * a request, straight to the page that answers it. A row without a
 * destination keeps no action.
 */
function applyListingTeamAction(
  view: Notification,
  dto: NotificationDTO,
  t: TFunction,
): void {
  const isInvite =
    dto.type === "listing_team_invite" ||
    dto.type === "listing_team_member_invite";
  if (!isInvite && dto.type !== "listing_team_request") return;
  const teamHref = lifecycleSourceHref(dto.type, dto.payload)?.href;
  if (!teamHref) return;
  view.actions = [
    {
      label: t(
        isInvite
          ? "notifications:actions.reviewTeamInvite"
          : "notifications:actions.reviewTeamRequest",
      ),
      variant: "primary",
      href: teamHref,
    },
  ];
}

/**
 * Where each resource-listing category is read by the public (PRD-269).
 *
 * The backend's `resource_directory` deep link carries a listing CATEGORY
 * rather than an id, because `GET /resources/listings` returns a small curated
 * set that these two pages render inline and there is no per-listing page to
 * open. Keyed by the backend's `ResourceListingCategory` values, which are a
 * closed Postgres enum, so a third category would arrive here as a miss and
 * yield no href rather than a wrong one.
 */
const RESOURCE_DIRECTORY_ROUTES: Record<string, string | undefined> = {
  legal_aid: routes.legal,
  sexual_health_testing: routes.sexualHealth,
};

/**
 * QueerPulse Go together (design spec 2026-09-28) deep links, all six kinds.
 *
 * `go_together_group_ready` opens the matched chat directly when one was
 * created (`conversationId`), the same `?c=` deep link `group_added`
 * resolves to; a chat that failed to create falls back to the gathering
 * itself, which still tells the member which event the group is for.
 *
 * `go_together_meet_again` opens the feedback flow for that one group: the
 * whole point of the row is the question waiting there.
 *
 * The other four kinds all point back at the gathering itself: a pair
 * invite is answered from the event's own opt-in step, an unmatched or
 * member-left row has nothing else to open, and a mutual "meet again" is
 * read about from the event that produced the group.
 */
function goTogetherSourceHref(
  type: string,
  payload: Record<string, unknown> | null | undefined,
): string | undefined {
  if (type === "go_together_group_ready") {
    const conversationId = payload?.conversationId;
    if (typeof conversationId === "string" && conversationId) {
      return `${routes.messages}?c=${encodeURIComponent(conversationId)}`;
    }
    const eventSlug = payload?.eventSlug;
    return typeof eventSlug === "string" && eventSlug
      ? gatheringPath(eventSlug)
      : undefined;
  }
  if (type === "go_together_meet_again") {
    const groupId = payload?.groupId;
    return typeof groupId === "string" && groupId
      ? `${routes.goTogetherFeedback}/${encodeURIComponent(groupId)}`
      : undefined;
  }
  const eventSlug = payload?.eventSlug;
  return typeof eventSlug === "string" && eventSlug
    ? gatheringPath(eventSlug)
    : undefined;
}

/** The appeal form, pre-selected on `payload.actionId` when the row has one. */
function appealSubmitHref(payload: Record<string, unknown>): string {
  const actionId = payload.actionId;
  return typeof actionId === "string" && actionId
    ? `${routes.appealSubmit}?action=${encodeURIComponent(actionId)}`
    : routes.appealSubmit;
}

/**
 * Where a safe-space review row goes (DES-417). Staff open the safe-space
 * console, where the overdue queue is worked. Everyone else opens the venue
 * the review is about, and a row with no venue (an early nomination step, or
 * a flag on a listing since deleted) opens the local directory. A
 * legacy row carries no `audience`, so its overdue action marks it as staff.
 */
function safeSpaceSourceHref(payload: Record<string, unknown>): string {
  if (
    payload.audience === "staff" ||
    payload.action === "safe_space_queue_overdue"
  ) {
    return routes.adminSafeSpaces;
  }
  const listingSlug = payload.listingSlug;
  return typeof listingSlug === "string" && listingSlug
    ? businessPath(listingSlug)
    : routes.directory;
}

/**
 * PRD-514. An ownership offer is answered in the inbox on the invitations
 * shelf. The owner's decline row opens the mod console's danger pane, where
 * the offer panel sits ready for a new offer. No slug means no destination.
 */
function ownershipOfferSourceHref(
  type: string,
  payload: Record<string, unknown> | null | undefined,
): string | undefined {
  if (type === "community_ownership_offered") return COMMUNITY_INVITATIONS_PATH;
  return payloadCommunityHref(payload, "?tab=modtools&mod=danger");
}

/**
 * The page a payload's community lives on, under the prefix its
 * `payload.communityKind` names (`/book-club/` for a book club, `/community/`
 * for anything else), with an optional `suffix` such as a mod-tools deep
 * link. No slug means no destination.
 */
function payloadCommunityHref(
  payload: Record<string, unknown> | null | undefined,
  suffix?: string,
): string | undefined {
  const communitySlug = payload?.communitySlug;
  if (typeof communitySlug !== "string" || !communitySlug) return undefined;
  const kind = readCommunityKind(payload?.communityKind);
  return `${communityHref({ kind, slug: communitySlug })}${suffix ?? ""}`;
}

/**
 * Deep-link to the thread/discussion a notification originated from, built
 * from `payload.source` + its slug field: `thread(threadSlug)` for a forum
 * mention, and for a community one the POST'S OWN PERMALINK,
 * `communityPostHref` under the kind's prefix (SOC-02). `payload` is
 * `Record<string, unknown>` (server-trusted but untyped on this side), so
 * every field is read defensively.
 *
 * "Ana replied to your post" used to resolve to `communityPath(communitySlug)`
 * and throw `postId` away, which dropped the member at the top of a paginated
 * timeline to hunt for the post they had just been told about. `postId` was
 * already in the payload for both the nested and the flat write paths; this
 * simply stops discarding it. A community row with no `postId` still falls
 * back to the community page, which is the honest destination for a
 * notification about the community itself.
 *
 * Returns `undefined` — never a broken link — whenever the needed slug is
 * missing. A genuinely global post (`createFlatPost` with no `communitySlug`,
 * reachable only by calling the API directly) has no community to be read
 * inside and therefore no page to open, so those rows still get no source
 * href; the row itself still reads and still links the actor.
 */
function sourceHrefFromPayload(
  type: string,
  payload: Record<string, unknown> | null | undefined,
): string | undefined {
  // A newly-filed report is the one kind whose destination is a QUEUE rather
  // than the thing that was reported: the responder needs the surface where
  // they can act, and the reported content is one click from there. Platform
  // staff go to the moderation queue; a community's staff go to their own mod
  // tools with the reports pane already open. Keyed on `type` rather than on a
  // payload `source` field precisely because neither destination is the
  // community/thread page a `source` value would resolve to.
  if (type === "report_filed") return routes.adminModeration;
  // The REPORTER's own acknowledgement ("Your report is with the safety
  // team"), and the mirror image of the branch above: same event, opposite
  // recipient, so the opposite destination. It goes to the member's own record
  // of what they filed, never the queue — this recipient has no access to the
  // console, and the only thing they are owed is to see their own report
  // standing there with a reference and a status. Keyed on `type` for the same
  // reason its sibling is: the payload carries no `source` that resolves here.
  if (type === "report_received") return routes.myReports;
  // PRD-353. A group invite is answered on the Messages inbox's Requests tab,
  // never the group itself (the invitee isn't a member yet, so a plain
  // `/messages?c=<id>` would open a conversation they can't read). Keyed on
  // `type` rather than `payload.source`, same reasoning as the two report
  // branches above: the generic `source: "message"` branch further down
  // resolves to the conversation, which is the wrong destination here even if
  // the payload happened to carry one. `?tab=requests` mirrors the `?tab=`
  // deep links other consoles already use (e.g. `?tab=health` above) and is
  // read by `MessagesThreadList`'s own one-shot deep-link effect.
  if (type === "group_invite") return `${routes.messages}?tab=requests`;
  // Phase 2 persona creator handoff. The row has no actor and no deep link, so
  // without this it is dead text, and for the successor it is the one moment
  // a link to their new creator controls matters. Every recipient is still a
  // member of the persona, so their own personas dashboard lists it.
  if (type === "subprofile_creator_changed") {
    return routes.subprofilesDashboard;
  }
  // TS-04. `payload.source` is `"moderation"`, and the destination is the
  // console's own queue-health tab: the alert is about the state of the work,
  // so it opens the reading rather than one of the queues it summarises.
  if (type === "moderation_queue_alert") {
    return `${routes.adminModeration}?tab=health`;
  }
  // An admin queue arrival goes to the queue that received it. Keyed on `type`
  // like the branches above, because `payload.source` is `"admin"`, a value
  // the generic branches further down would not resolve. An unknown queue key
  // yields no href rather than a broken link: the row still reads.
  if (type === "admin_queue_item") {
    const queue = payload?.queue;
    return adminQueueRoute(typeof queue === "string" ? queue : "");
  }
  // PRD-31, both halves of a ban-evasion escalation. Keyed on `type` for the
  // same reason the two report kinds above are: each payload carries a
  // `source` (`moderation` and `community`) whose generic branch further down
  // resolves somewhere else entirely (the appeal form, and the community's
  // public page), and neither is where the recipient can act.
  //
  // A raised escalation goes to the staff queue that holds it. No slug needed:
  // this row only ever reaches platform staff, and the queue is the one place
  // the case can be read in full and closed.
  if (type === "ban_evasion_escalation_raised") return routes.adminBanEvasion;
  // A closed escalation goes back to the community's own join queue, with the
  // requests pane already open: the moderator still has the decision to make,
  // and that queue is where they make it. No slug means no destination rather
  // than a fallback into the platform console, which this recipient cannot
  // open. The row still reads.
  if (type === "ban_evasion_escalation_resolved") {
    return payloadCommunityHref(payload, "?tab=modtools&mod=requests");
  }
  if (type === "community_report_filed") {
    // No slug means no destination: this row only ever reaches a community's
    // own staff, who have no access to the platform queue, so falling back
    // there would hand them a link into a redirect. The row still reads.
    return payloadCommunityHref(payload, "?tab=modtools&mod=reports");
  }
  // Same shape, same reason: an offer of support is answered in the community's
  // own mod-tools console, so that pane is the destination rather than the
  // community page. This row only ever reaches a community's staff, who can
  // open it (OPS-05).
  if (type === "community_support_offered") {
    return payloadCommunityHref(payload, "?tab=modtools&mod=support");
  }
  // Task 6, both halves of a space-request decision. The recipient is the
  // requesting owner or co-owner, and the answer to either outcome lives in
  // the community's own mod-tools console, in the spaces pane. No slug means
  // no destination rather than a fallback there; the row still reads.
  if (
    type === "community_space_request_approved" ||
    type === "community_space_request_declined"
  ) {
    return payloadCommunityHref(payload, "?tab=modtools&mod=spaces");
  }
  // Community badges. An earned row opens the sheet on that badge, a gift row
  // opens the member's gifts. No slug means no destination; the row still reads.
  if (isCommunityBadgeKind(type)) {
    return communityBadgeSourceHref(type, payload);
  }
  // QueerPulse Ambassadors design, section 5.6: "Tapping the grant
  // notification opens the circle community." Unlike the space-request pair
  // above, this recipient is not being handed a console pane to act in, they
  // were just added to a private community they cannot browse to on their
  // own (the circle's tier is `private`, so it never appears in discover), so
  // the destination is the community's own page rather than a mod-tools deep
  // link. `ambassador_revoked` carries no payload at all and therefore never
  // reaches this branch with a resolvable slug; it falls through to the
  // final `undefined` below and the row stays text-only, which is correct:
  // the member was already removed from the circle by the time they read it.
  if (type === "ambassador_granted") {
    return payloadCommunityHref(payload);
  }
  // PRD-121, the three desk rows that go to a piece's WRITER. Keyed on `type`
  // and placed above the generic branches for a reason that would otherwise
  // bite silently: all three carry `source: "magazine"`, and that value already
  // means "a shipped issue" further down, where it resolves to
  // `/magazine/issue/:number` from an `issueNumber` these payloads do not have.
  // Falling through would therefore hand a writer no link at all, which is the
  // dead end this row exists to close.
  //
  // A commission and a stage change go to the writer's own workspace: it is the
  // one desk surface a writer can open, and it holds the assignment, the brief,
  // the agreed terms and the editor thread for the piece the row is about.
  if (
    type === "magazine_piece_commissioned" ||
    type === "magazine_piece_stage_changed"
  ) {
    return routes.magazineWriter;
  }
  // A published piece goes to the PIECE, not the workspace: `payload.href` is
  // the reader path it just went live at (`/magazine/article?id=<slug>` or
  // `/magazine/deck?id=<slug>`, built server-side by `toPiecePublicHref`), and
  // "your piece is live" that does not open the live piece is a row that makes
  // the reader hunt for their own work.
  //
  // Validated before use rather than trusted: it is a server-written value, but
  // this is the only payload field on the whole surface that becomes a
  // destination verbatim, so it has to be an app-relative path. A protocol-
  // relative `//host` would leave the app entirely. Anything else falls back to
  // the workspace, which still reaches the piece in a click.
  if (type === "magazine_piece_published") {
    const href = payload?.href;
    const isInAppPath =
      typeof href === "string" &&
      href.startsWith("/") &&
      !href.startsWith("//");
    return isInAppPath ? href : routes.magazineWriter;
  }
  // `magazine_piece_message` deliberately resolves NO destination, the same way
  // `intake_reviewed` below does, and it is the one gap here worth stating
  // plainly. The row reaches EITHER party (an editor messaging their writer, or
  // that writer answering), and the thread lives on a different surface for
  // each: the writer reads it in their workspace, the editor reads it on the
  // piece record at `/magazine/editor/piece/:id`. The payload says which piece
  // (`pieceId`) nowhere and which ROLE the recipient holds nowhere, because the
  // backend's `PAYLOAD_ALLOWLIST` has no entry for this type, so both fields
  // are stripped before the client sees them. Guessing would send half of these
  // rows to a workspace that does not hold the thread. The copy still names
  // what happened and who said it, which is what was missing entirely before.
  //
  // Task 13 fix round 1. Both `listing_co_manager_invite` and
  // `listing_owner_offer` are answered on the account profile's Places
  // section (`PlacesSection`), never the public listing page: that is where
  // the accept/decline UI lives, and the generic `source: "listing"` branch
  // below resolves to `businessPath`, a page with no accept control on it at
  // all. Keyed on `type`, the same reasoning as `group_invite` above: both
  // payloads carry `source: "listing"`, so placing this branch first is what
  // keeps the generic one below from catching them.
  //
  // `listing_co_manager_invite_accepted`/`_declined` stay off this branch
  // deliberately: those two are information for the OWNER, with nothing left
  // to answer, so the public listing page the generic branch resolves is the
  // right destination for them.
  if (type === "listing_co_manager_invite" || type === "listing_owner_offer") {
    return `${routes.accountProfile}#places`;
  }
  // QueerPulse Go together (design spec 2026-09-28), all six kinds, every one
  // of them prefixed `go_together_` and none other in this union sharing it.
  // Pulled into its own function, `goTogetherSourceHref` above, to stay under
  // the 200-line function cap; see its own comment for the per-kind reasoning.
  if (type.startsWith("go_together_")) {
    return goTogetherSourceHref(type, payload);
  }
  // PRD-514, both ownership offer kinds (see `ownershipOfferSourceHref`).
  if (type.startsWith("community_ownership_offer")) {
    return ownershipOfferSourceHref(type, payload);
  }
  // ENG-409. The newly rendered kinds whose destination the generic `source`
  // branches below would miss; `null` means "not one of them, fall through".
  const lifecycleHref = lifecycleSourceHref(type, payload);
  if (lifecycleHref) return lifecycleHref.href;
  if (!payload) return undefined;
  if (payload.source === "forum") {
    const threadSlug = payload.threadSlug;
    return typeof threadSlug === "string" && threadSlug
      ? thread(threadSlug)
      : undefined;
  }
  if (payload.source === "community") {
    const communitySlug = payload.communitySlug;
    if (typeof communitySlug !== "string" || !communitySlug) return undefined;
    const postId = payload.postId;
    return typeof postId === "string" && postId
      ? communityPostHref({
          kind: readCommunityKind(payload.communityKind),
          slug: communitySlug,
          postId,
        })
      : payloadCommunityHref(payload);
  }
  // PRD-221. A mention written inside a DM or a group thread. `/messages` is a
  // single route, so the conversation is named by the `?c=` param the inbox's
  // own deep-link effect (`useMessageDeepLinks`) already honours, and `&m=`
  // scrolls to and highlights the message itself once the thread is open. The
  // same destination the push now opens, built from the same two ids.
  //
  // Without this the row fell through to the actor branch and opened the
  // SENDER'S PROFILE: the member was told they were named in a message and
  // landed on a person instead of on what was said. A payload missing the
  // conversation id yields no href rather than the bare inbox, which would be
  // a link that answers nothing.
  if (payload.source === "message") {
    const conversationId = payload.conversationId;
    if (typeof conversationId !== "string" || !conversationId) return undefined;
    const messageId = payload.messageId;
    const conversationParam = encodeURIComponent(conversationId);
    return typeof messageId === "string" && messageId
      ? `${routes.messages}?c=${conversationParam}&m=${encodeURIComponent(messageId)}`
      : `${routes.messages}?c=${conversationParam}`;
  }
  // A gathering's invites and their replies (co-host, lineup, guest
  // community collab), each to its own page. See `gatheringInviteHrefs.ts`.
  if (isGatheringInviteSource(payload.source)) {
    return gatheringInviteSourceHref(payload);
  }
  // Coverage-sweep sources — each deep-links to the entity the notification is
  // about. A missing slug falls back to no href (the row still shows its text /
  // actor link) rather than inventing a broken link.
  if (payload.source === "event") {
    const eventSlug = payload.eventSlug;
    return typeof eventSlug === "string" && eventSlug
      ? gatheringPath(eventSlug)
      : undefined;
  }
  if (payload.source === "job") {
    const jobSlug = payload.jobSlug;
    return typeof jobSlug === "string" && jobSlug
      ? `${routes.jobs}/${jobSlug}`
      : undefined;
  }
  // DES-417. Both `safe_space_review` rows and the legacy
  // `moderation_outcome` rows written before it carry `source: "safe-space"`.
  if (payload.source === "safe-space") return safeSpaceSourceHref(payload);
  if (payload.source === "listing") {
    const listingSlug = payload.listingSlug;
    return typeof listingSlug === "string" && listingSlug
      ? businessPath(listingSlug)
      : undefined;
  }
  // PRD-240/242/244. Housing. This branch did not exist before the lifecycle
  // work, which is why `housing_listing_decision` and `housing_listing_match`
  // both shipped with a bell row that opened nothing: the backend has emitted
  // `source: 'housing'` since LOC-01 and nothing here resolved it.
  //
  // The destination depends on what happened, so the type is read before the
  // slug. A VIEWING row opens the viewings desk, because the thing the member
  // has to act on (accept, propose another time, cancel) lives there alone. A
  // JOIN decision opens the co-op or the group. `housing_listing_decision`
  // never reaches this branch: `lifecycleSourceHref` above resolves it first
  // (an approved listing opens the listing, every other outcome opens the
  // lister's own listings page). Every remaining housing row opens the listing
  // itself.
  if (payload.source === "housing") {
    if (
      type === "housing_viewing_requested" ||
      type === "housing_viewing_decided" ||
      type === "housing_viewing_cancelled"
    ) {
      return routes.housingViewings;
    }
    if (type === "housing_join_decided") {
      const joinSlug = payload.slug;
      if (typeof joinSlug !== "string" || !joinSlug) return undefined;
      // Only a GROUP has a per-slug page. The co-op surface is a single page
      // listing every co-op, so a coop row opens that rather than guessing at a
      // route that does not exist.
      return payload.kind === "group"
        ? `${routes.housingGroups}/${joinSlug}`
        : routes.housingCoop;
    }
    const housingSlug = payload.slug;
    return typeof housingSlug === "string" && housingSlug
      ? `${routes.housing}/${housingSlug}`
      : undefined;
  }
  // PRD-269. An approved resource suggestion now publishes a real directory
  // listing in the same transaction as the decision, so "your suggestion was
  // accepted" opens the public page that listing is on rather than the index
  // the member sent it from.
  //
  // The slug carries the listing's CATEGORY, not an id, and that is not a
  // shortcut: `GET /resources/listings` returns a small curated set which the
  // two category pages render inline, so there is no per-listing page in the
  // resource directory to link to. An unknown category yields no href rather
  // than a guess, and the row still reads.
  if (payload.source === "resource_directory") {
    const listingCategory = payload.listingSlug;
    return RESOURCE_DIRECTORY_ROUTES[
      typeof listingCategory === "string" ? listingCategory : ""
    ];
  }
  // Account and security rows (ID-06). Each goes to the page where the member
  // can DO the thing the row is about, which is the whole reason to notify:
  // an unrecognised sign-in is only actionable next to a "Sign out" button.
  // None needs a slug.
  if (payload.source === "security") {
    return routes.sessions;
  }
  if (payload.source === "account_data") {
    return routes.dataExport;
  }
  // A card nearing expiry → the member's own wallet, which is where the Renew
  // control lives and where the expiry is spelled out on the card itself. Its
  // own `source` value rather than `account`, which already means the
  // delete-account page. No slug needed.
  if (payload.source === "card") {
    return routes.myCards;
  }
  if (payload.source === "account") {
    return routes.deleteAccount;
  }
  // A decision on a data-subject request → the data-request page, which lists
  // the member's own reference history, so the row they were just handed can be
  // matched to the case it is about. Its own `source` value rather than
  // `account`, which already means "the delete-account page".
  if (payload.source === "account_dsar") {
    return routes.dsar;
  }
  // PRD-48. A decided submission goes to the page that is ABOUT that
  // submission, which is the whole test a destination has to pass here.
  //
  // `submission` is the member's own submissions index: every intake they have
  // sent in, with its state, its outcome and the reviewer's reason, still there
  // long after the bell row is cleared. It carries the two staff-reviewed
  // kinds (a partner application, a suggested resource).
  //
  // `barter` is the proposer's own half of the skill exchange, which the index
  // links out to anyway: it holds the listing the offer was made against and
  // the thread it opened, so it says more about a swap proposal than the index
  // does. Neither takes a slug.
  if (payload.source === "submission") {
    return routes.mySubmissions;
  }
  if (payload.source === "barter") {
    return routes.myBarter;
  }
  // A reviewed intake submission has NO destination, on purpose. There is no
  // member-facing page for a Culture submission, a micro-grant application or a
  // sober-host listing: the row carries the whole outcome. Linking back to the
  // form would read as "fill this in again", which is the opposite of what just
  // happened, so the row stays text-only.
  if (payload.source === "intake") {
    return undefined;
  }
  // A pitch the desk passed on (ENG-462) → the pitches tab, keyed on `type`
  // for the same reason the three piece rows above are: its payload also
  // carries `source: "magazine"`, and falling through would send the writer
  // to an issue page instead.
  if (type === "magazine_pitch_passed") return writerTabHref("pitches");
  // A shipped magazine issue (CON-05) → that issue's own page, where the
  // desk's curated "In this issue" panel lives. The issue number is the route
  // segment, so a row missing it drops the link rather than landing on the
  // bare current-issue route and showing the wrong issue.
  if (payload.source === "magazine") {
    const issueNumber = payload.issueNumber;
    return typeof issueNumber === "string" && issueNumber
      ? `${routes.issue}/${encodeURIComponent(issueNumber)}`
      : undefined;
  }
  // Roadmap idea status → the public roadmap; appeal outcome → the member's
  // appeal-outcome page. Neither needs a slug. A resolved report has no
  // member-facing detail page, so it deliberately yields no deep-link.
  if (payload.source === "roadmap") {
    return routes.roadmap;
  }
  if (payload.source === "appeal") {
    return routes.appealOutcome;
  }
  // A moderation outcome (warn/suspend/ban/restrict/hide_content/
  // remove_content) links to the appeal page so the decision is contestable.
  // ENG-480: when the backend resolved the audit row's own id onto the
  // payload (`actionId`), the link carries it as `?action=`, so the appeal
  // form opens pre-selected on this exact action. A row written before that
  // backend change keeps the bare link.
  if (payload.source === "moderation") return appealSubmitHref(payload);
  // A swap proposal carries no `source` field: its payload allowlist passes
  // `barterListingId` and `listingOffer` only, so it is matched on that id
  // directly. It deep-links to the owner's proposal inbox with the listing
  // already selected, which is the one place the proposal can be answered.
  const barterListingId = payload.barterListingId;
  if (typeof barterListingId === "string" && barterListingId) {
    return barterProposalsPath(barterListingId);
  }
  return undefined;
}

/** "Inês Tavares" from the actor's name parts, trimmed of a missing half. */
function actorName(actor: NotificationActorDTO): string {
  return `${actor.firstName} ${actor.lastName}`.trim();
}

/** Monogram for the avatar fallback when the member has no photo. */
function actorInitials(actor: NotificationActorDTO): string {
  const first = actor.firstName.trim()[0] ?? "";
  const last = actor.lastName.trim()[0] ?? "";
  const initials = `${first}${last}`.toUpperCase();
  return initials || "?";
}

/** The non-default avatar tints, in a fixed order for the hash below. */
const AVATAR_TINTS: AvatarTint[] = ["coral", "jade", "plum"];

/**
 * Deterministically pick a tint from the member's slug, so the same person
 * always gets the same colour and the feed isn't monochrome. Purely cosmetic —
 * only reached when they have no avatar photo.
 */
function tintForSlug(slug: string): AvatarTint {
  let hash = 0;
  for (let index = 0; index < slug.length; index += 1) {
    hash = (hash + slug.charCodeAt(index)) % AVATAR_TINTS.length;
  }
  return AVATAR_TINTS[hash] ?? "coral";
}

/**
 * Format an ISO timestamp to a short date label; "" when absent. Goes through
 * `useFormat()`'s locale-bound `Intl.DateTimeFormat` (via the `fmt` passed
 * in) rather than `toLocaleDateString(undefined, …)` — the previous version
 * always rendered in the browser's system locale, ignoring the member's
 * chosen app language entirely.
 */
function formatTime(iso: string | undefined, fmt: Formatters): string {
  if (!iso) return "";
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return "";
  return fmt.date(date, { month: "short", day: "numeric" });
}
