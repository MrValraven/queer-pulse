import { useState } from "react";
import { FiHeart } from "react-icons/fi";
import { Link } from "react-router-dom";
import { communityHref, communityPostHref } from "../../app/routeMap";
import { Translation } from "../../shared/i18n/Translation";
import { useFormat } from "../../shared/i18n/format";
import { useTranslation } from "../../shared/i18n/useTranslation";
import { Avatar, SpaceLabel } from "../../shared/components/ui";
import { MemberStaffBadge } from "../../shared/staff/MemberStaffBadge";
import { markdownLitePlainText } from "../../shared/markdown";
import { useDemoMode } from "../../app/providers/DemoModeProvider";
import { photoOf } from "../communities/communityPeople";
import type { CommunityKind } from "../communities/api/communities.api";
import { CommunityKindTag } from "../communities/CommunityKindTag";
import type { HubPost } from "../communities/HubPulseCard";
import { LazyStudioShareCard } from "../studio/share/LazyStudioShareCard";
import {
  splitStudioPostText,
  splitStudioSummaryText,
} from "../studio/share/studioPostText";
import { LazyCinemaShareCard } from "../cinema/share/LazyCinemaShareCard";
import {
  splitCinemaPostText,
  splitCinemaSummaryText,
} from "../cinema/share/cinemaPostText";
import { FEED_POST, type FeedPost } from "./feed.data";
import { relativeTime } from "./api/feed.adapters";
import { formatDemoPostAge } from "./demoPostAge";
import { MoreMenu, ReportModal } from "./FeedModeration";
import { FeedPostActions, FeedReasonLine } from "./FeedPostActions";
import type { FeedReason } from "./api/feed.api";
import type { FeedMuteTarget } from "./api/useFeedMutes";
import {
  FeedActionLink,
  FeedActions,
  FeedAvatarLink,
  FeedCardHead,
  FeedCardShell,
  FeedIdentity,
  FeedMetaSegments,
  FeedQuote,
} from "./FeedCard";
import styles from "./FeedCard.module.css";

/**
 * Compact community-post card. It supersedes the feed's old full `PostCard`
 * and the in-feed `HubPulseCard` rendering.
 *
 * SOC-04: it is no longer read-only. `FeedPostActions` hosts a reaction and
 * a reply composer inline, so a member can answer someone without losing
 * their place, and `FeedReasonLine` says why the card is in this feed at all.
 * Both are additive: a card with no signals renders exactly as before.
 *
 * Accepts either a standalone demo `post` (the feed's own mock) or an
 * aggregated `hub` item from the communities hub pulse; both normalize to
 * the same shape below.
 *
 * The community is named once, on the meta line, as a link to it. The
 * eyebrow already says the post comes from a community the reader is in, so
 * the "You're in {community}" reason line is left out here, and the reply
 * count lives on the Reply action alone (the `hub` card, which has no Reply
 * action, keeps it on the meta line).
 */
export function CommunityPostCard({
  post = FEED_POST,
  hub,
  signals,
  muteTarget,
  parentName = null,
  communityKind,
}: {
  post?: FeedPost;
  hub?: HubPost;
  /** The kind of the community a live post sits in (`FeedItem.communityKind`,
   *  null on a flat post). A `hub` item carries its own on
   *  `HubPost.communityKind`. Absent reads as a community. */
  communityKind?: CommunityKind | null;
  /** Ranking + interaction state from the live `/feed` item. Absent for the
   *  demo `hub` branch and for any tab the backend doesn't rank. */
  signals?: {
    reason?: FeedReason;
    reasonSubject?: string | null;
    reactionCount?: number;
    replyCount?: number;
    myReaction?: string | null;
  };
  /** The community this post came from, so the card's menu can offer
   *  "show me less of this" (SOC-18). Muting it never leaves the community. */
  muteTarget?: FeedMuteTarget;
  /** The parent community's name when a live post's source is a space
   *  (subcommunity), else null. Carried on `FeedItem.source.parentName`,
   *  which `feedItemToPost` does not map onto `FeedPost`, so `FeedPage`
   *  passes it alongside `post` the same way it already passes `signals`
   *  and `muteTarget`. Ignored on the `hub` branch, which carries its own
   *  `HubPost.parentName` instead. */
  parentName?: string | null;
}) {
  const { t } = useTranslation();
  const fmt = useFormat();
  const { demoMode } = useDemoMode();
  const [reporting, setReporting] = useState(false);

  // Normalize the two sources to one shape.
  const authorName = hub ? hub.post.author.name : post.authorName;
  const authorSlug = hub ? hub.post.author.slug : post.slug;
  const authorInitials = hub ? hub.post.author.initials : post.authorInitials;
  const authorTint = hub ? hub.post.author.tint : post.authorTint;
  // For a hub item, `photoOf` resolves the author's photo from the community
  // people registry. For a live `post`, the feed's own `avatarUrl` (mapped
  // from `FeedItem.actor.avatarUrl` in `feedItemToPost`) is passed straight
  // through. `Avatar` itself resolves Google/Unsplash sizing and sets
  // `referrerPolicy="no-referrer"`, same as the feed's other live cards
  // (`MemberCard`, `GatheringCard`, `ForumThreadCard`).
  const avatarSrc = hub
    ? photoOf(hub.post.author, demoMode)
    : (post.avatarUrl ?? undefined);
  // A hub item carries the whole body; a live item carries the server's
  // 220-character summary with the Studio link path beside it, since the cut
  // often falls inside the URL.
  const studioText = hub
    ? splitStudioPostText(hub.post.body, { isMarkdown: false })
    : splitStudioSummaryText(post.body, post.studioLink);
  // The quote is a short preview of a markdown-lite body, so it shows the
  // words without their formatting marks.
  const cinemaText = hub
    ? splitCinemaPostText(studioText.visibleText, { isMarkdown: false })
    : splitCinemaSummaryText(studioText.visibleText, post.cinemaLink);
  const quoteText = markdownLitePlainText(cinemaText.visibleText);
  // A flat post arrives with an empty `context` (the server leaves its title
  // blank), so the card names the audience in the reader's language on its
  // meta line. It has no community to open, so its meta line is plain text.
  const isFlatPost = !hub && !post.context;
  const communityName = hub
    ? hub.communityName
    : post.context || t("feed:card.communityPost.flatContext");
  // A `hub` item carries its own `parentName` (from `useCommunitiesHomeData`);
  // a live `post` carries it on the sibling `parentName` prop (see its doc
  // above), since `FeedPost` itself has no such field.
  const communityParentName = hub ? (hub.parentName ?? null) : parentName;
  // A live post's `replies` is an empty seed (see `feedItemToPost`); the true
  // count rides on `signals`, which is what the Reply action shows.
  const replyCount = hub
    ? hub.post.replies.length
    : (signals?.replyCount ?? post.replies.length);
  const reactionCount = hub
    ? hub.post.reactions.reduce((sum, reaction) => sum + reaction.count, 0)
    : post.likeCount;
  // SOC-02: both branches open the POST itself, at its own permalink in the
  // community timeline. The live branch already carries the
  // permalink on `post.link`.
  const cardCommunityKind = hub ? hub.communityKind : communityKind;
  const threadLink = hub
    ? communityPostHref({
        kind: cardCommunityKind,
        slug: hub.communitySlug,
        postId: hub.post.id,
      })
    : (post.link ?? "/communities");
  const communityLinkPath = hub
    ? communityHref({ kind: cardCommunityKind, slug: hub.communitySlug })
    : communityPathFromPermalink(threadLink);
  const time = hub
    ? formatDemoPostAge(hub.post.time ?? "", fmt)
    : post.createdAt
      ? relativeTime(post.createdAt, fmt)
      : post.time;
  const subjectId = hub ? hub.post.id : post.id;
  const openThreadLink = (
    <FeedActionLink to={threadLink}>
      {t("feed:action.openThread")}
    </FeedActionLink>
  );

  return (
    <FeedCardShell accent="ink">
      <div className={styles.postHeadRow}>
        <FeedCardHead
          label={t("feed:card.eyebrow.communityPost")}
          timestamp={time}
        />
        <MoreMenu
          authorName={authorName}
          slug={authorSlug ?? ""}
          onReport={() => setReporting(true)}
          muteTarget={muteTarget}
        />
      </div>
      <FeedIdentity
        lead={
          <FeedAvatarLink slug={authorSlug} name={authorName}>
            <Avatar
              initials={authorInitials}
              tint={authorTint}
              size={46}
              src={avatarSrc}
              alt={authorName}
            />
          </FeedAvatarLink>
        }
        name={
          // The name and its badge share a wrapping flex line, so the badge
          // drops whole beneath a long name.
          <span className={styles.bylineName}>
            {authorName}
            <MemberStaffBadge slug={authorSlug} />
          </span>
        }
        meta={
          isFlatPost ? (
            communityName
          ) : (
            <PostCommunityMeta
              href={communityLinkPath}
              kind={cardCommunityKind}
              parentName={communityParentName}
              name={communityName}
              replyCount={hub ? replyCount : undefined}
            />
          )
        }
      />
      {quoteText && <FeedQuote>{quoteText}</FeedQuote>}
      {/* LazyStudioShareCard directly: the shell's 12px gap spaces it, and StudioPostCard's margin would double that. */}
      {studioText.target && (
        <LazyStudioShareCard target={studioText.target} surface="post" />
      )}
      {cinemaText.target && cinemaText.url && (
        <LazyCinemaShareCard
          target={cinemaText.target}
          url={cinemaText.url}
          surface="post"
        />
      )}
      {signals?.reason !== "membership" && (
        <FeedReasonLine
          reason={signals?.reason}
          subject={signals?.reasonSubject}
        />
      )}
      {hub ? (
        // A `hub` card is an aggregate of somebody else's community timeline
        // with no post id the feed can act on, so it keeps the read-only
        // count it always showed.
        <FeedActions
          variant="bar"
          primary={<HubReactionCount count={reactionCount} />}
          link={openThreadLink}
        />
      ) : (
        <FeedPostActions
          postId={subjectId}
          reactionCount={signals?.reactionCount ?? reactionCount}
          replyCount={replyCount}
          myReaction={signals?.myReaction ?? null}
          trailing={openThreadLink}
        />
      )}
      {reporting && (
        <ReportModal
          authorName={authorName}
          subjectId={subjectId}
          subjectType="post"
          onClose={() => setReporting(false)}
        />
      )}
    </FeedCardShell>
  );
}

/**
 * The hub card's read-only reaction count: a small quiet heart and the
 * number, drawn so it never reads as the tappable heart on live cards. A
 * screen reader hears the full sentence instead.
 */
function HubReactionCount({ count }: { count: number }) {
  const { t } = useTranslation();
  const fmt = useFormat();
  if (count <= 0) return null;
  return (
    <span className={styles.reactionHint}>
      <FiHeart aria-hidden />
      <span aria-hidden>{fmt.number(count)}</span>
      <span className="visuallyHidden">
        {t("feed:action.countMeIn", { count })}
      </span>
    </span>
  );
}

/**
 * The meta line's "in {community}", with the community as a quiet link to
 * it. `replyCount` is passed only by the `hub` card, which has no Reply
 * action to carry the count.
 */
function PostCommunityMeta({
  href,
  kind,
  parentName,
  name,
  replyCount,
}: {
  href: string;
  kind?: CommunityKind | null;
  parentName: string | null;
  name: string;
  replyCount?: number;
}) {
  const { t } = useTranslation();
  const communityLine = (
    <Translation
      i18nKey="feed:post.inCommunityLink"
      slots={{
        community: (
          <>
            <Link className={styles.bylineLink} to={href}>
              <SpaceLabel parentName={parentName} name={name} />
            </Link>{" "}
            <CommunityKindTag kind={kind} />
          </>
        ),
      }}
    />
  );
  if (replyCount === undefined) return communityLine;
  return (
    <FeedMetaSegments
      segments={[communityLine, t("feed:post.replies", { count: replyCount })]}
    />
  );
}

/** The path prefix of a post permalink (`communityPostHref`). */
const POST_PERMALINK_PATTERN = /^(\/(?:community|book-club)\/[^/?#]+)\/post\//;

/**
 * The community a live post's permalink sits in
 * (`/community/:slug/post/:id` gives `/community/:slug`, and
 * `/book-club/:slug/post/:id` gives `/book-club/:slug`). A link of any other
 * shape is returned as it is, so the meta link still opens the post.
 */
function communityPathFromPermalink(permalink: string): string {
  return POST_PERMALINK_PATTERN.exec(permalink)?.[1] ?? permalink;
}
