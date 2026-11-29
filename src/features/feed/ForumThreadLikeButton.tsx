import { FiHeart } from "react-icons/fi";
import { RollingNumber } from "../../shared/components/ui/RollingNumber";
import { useFormat } from "../../shared/i18n/format";
import { useTranslation } from "../../shared/i18n/useTranslation";
import { useFeedPostActions } from "./api/useFeedPostActions";
import type { FeedItem } from "./api/feed.api";
import { FeedBarActionButton } from "./FeedBarAction";

/**
 * FEED-LIKE: like a `forum_thread` card straight from the feed by casting
 * the same vote the thread page's opening-post heart casts, through
 * `useFeedPostActions().likeThread` (`POST /forum/posts/:id/vote`). Renders
 * nothing when the item carries no `opPostId` (an older server, or a
 * tombstoned opening post), which is the card's only gate: forum-thread feed
 * cards are live-only, so there is no demo-local overlay to keep here the way
 * `FeedPostActions` keeps one for community posts.
 *
 * It is a bar action (`FeedActions` variant "bar"): the heart and the vote
 * count, with the full name in `aria-label`. That name is the same whether
 * or not the member has liked the thread; `aria-pressed` carries the state.
 * A thread nobody has liked yet shows the heart alone.
 */
export function ForumThreadLikeButton({ item }: { item: FeedItem }) {
  const { t } = useTranslation();
  const fmt = useFormat();
  const { likeThread } = useFeedPostActions();

  if (!item.opPostId) return null;

  const openingPostId = item.opPostId;
  const hasLiked = item.myReaction != null;
  const count = item.reactionCount ?? 0;

  return (
    <FeedBarActionButton
      icon={<FiHeart aria-hidden />}
      label={t("feed:card.forumThread.likeAria")}
      isPressed={hasLiked}
      isReaction
      onClick={() =>
        likeThread({
          threadId: item.id,
          postId: openingPostId,
          liked: !hasLiked,
        })
      }
    >
      {count > 0 && (
        <RollingNumber value={fmt.number(count)} numericValue={count} />
      )}
    </FeedBarActionButton>
  );
}
