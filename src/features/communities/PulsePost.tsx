import { useState } from "react";
import { useTranslation } from "../../shared/i18n/useTranslation";
import { useDemoMode } from "../../app/providers/DemoModeProvider";
import { MarkdownLite } from "../../shared/markdown";
import { splitStudioPostText } from "../studio/share/studioPostText";
import { StudioPostCard } from "../studio/share/StudioPostCard";
import { CinemaPostCard } from "../cinema/share/CinemaPostCard";
import { splitCinemaPostText } from "../cinema/share/cinemaPostText";
import type { Post, PostReply, Reaction, ReactionKey } from "./community.model";
import type { Person } from "./communityDetails";
import type { roleLookup } from "./communityPeople";
import { ReactionBar } from "./CommunityBadges";
import {
  usePulsePostPermissions,
  usePulsePostState,
} from "./usePulsePostState";
import { CommunityInlineTextEditor } from "./CommunityInlineTextEditor";
import { CommunityHistoryModal } from "./CommunityHistoryModal";
import { PulsePostHeader, PulsePinnedFlag } from "./PulsePostHeader";
import {
  PulseDeleteDialog,
  PulseReplyThread,
  PulseReplyToggle,
} from "./PulseReplyThread";
import { usePulseReplyThread } from "./usePulseReplyState";
import detail from "./CommunityDetailPage.module.css";
import styles from "./PulseTab.module.css";

function toggleReaction(reactions: Reaction[], key: ReactionKey): Reaction[] {
  return reactions.map((reaction) =>
    reaction.key === key
      ? {
          ...reaction,
          reacted: !reaction.reacted,
          count: reaction.count + (reaction.reacted ? -1 : 1),
        }
      : reaction,
  );
}

/** The post's own content: a tombstone, the inline editor, or the body text
 *  plus any attached photo. */
function PulsePostBody({
  post,
  body,
  isDeleted,
  isEditing,
  isSavingEdit,
  onCancelEdit,
  onSaveEdit,
}: {
  post: Post;
  body: string;
  isDeleted: boolean;
  isEditing: boolean;
  isSavingEdit: boolean;
  onCancelEdit: () => void;
  onSaveEdit: (next: string) => void;
}) {
  const { t } = useTranslation();
  if (isDeleted) {
    return (
      <p className={detail.tombstone}>
        {t("communities:detail.thread.tombstone")}
      </p>
    );
  }
  if (isEditing) {
    return (
      <CommunityInlineTextEditor
        initial={body}
        isBusy={isSavingEdit}
        hasFormatting
        onCancel={onCancelEdit}
        onSave={onSaveEdit}
      />
    );
  }
  // One card per post: the first Studio link, out of the words and under
  // them, after any photo (the forum's order for its link card). The body is
  // markdown-lite, so a markdown link around the Studio URL stays whole.
  const { target, visibleText: studioVisibleText } = splitStudioPostText(body);
  // The Cinema link comes out of the words the Studio split left.
  const cinemaText = splitCinemaPostText(studioVisibleText);
  const visibleText = cinemaText.visibleText;
  return (
    <>
      {visibleText && (
        <div className={styles.pBody}>
          <MarkdownLite text={visibleText} />
        </div>
      )}
      {post.image && (
        <div className={styles.pImg}>
          <img
            src={post.image}
            alt={t("communities:detail.pulse.imageAlt", {
              name: post.author.name,
            })}
            loading="lazy"
          />
        </div>
      )}
      {target && <StudioPostCard target={target} />}
      {cinemaText.target && cinemaText.url && (
        <CinemaPostCard target={cinemaText.target} url={cinemaText.url} />
      )}
    </>
  );
}

export function PulsePost({
  post,
  roleOf,
  isMember,
  viewer,
  isPinned = false,
  canModerate = false,
  onReactPost,
  onReplyPost,
  onTogglePin,
  onReportPost,
  onReportReply,
  isThreadInitiallyOpen = false,
}: {
  post: Post;
  roleOf: (author: Post["author"]) => ReturnType<ReturnType<typeof roleLookup>>;
  /** Members can react and reply; non-members see counts read-only. */
  isMember: boolean;
  /** The signed-in viewer, so their own optimistic reply shows their real
   *  name/avatar rather than a generic "You". */
  viewer: Person | null;
  isPinned?: boolean;
  /** Owner/mod — gates the pin/unpin action. */
  canModerate?: boolean;
  /** Persist a reaction toggle (no-op in demo — local state owns the UI).
   *  `onFailed` rolls the optimistic pill back when the write is refused. */
  onReactPost?: (
    id: string,
    key: ReactionKey,
    willReact: boolean,
    onFailed: () => void,
  ) => void;
  /** Persist a reply (no-op in demo). `onDone` fires when the live mutation
   *  succeeds so the caller can clear its optimistic reply copy; `onFailed`
   *  fires on error so the caller can roll the optimistic reply back. */
  onReplyPost?: (
    id: string,
    text: string,
    onDone?: () => void,
    onFailed?: () => void,
  ) => void;
  onTogglePin?: (post: Post) => void;
  onReportPost?: (post: Post) => void;
  /** Member-only report on a reply that isn't the viewer's own. */
  onReportReply?: (reply: PostReply) => void;
  /** Start with the reply thread open. The feed keeps threads folded; a page
   *  that exists to read one conversation can open it. */
  isThreadInitiallyOpen?: boolean;
}) {
  const { demoMode } = useDemoMode();
  const editing = usePulsePostState(post);
  const permissions = usePulsePostPermissions({
    post,
    viewer,
    isMember,
    canModerate,
    isDeleted: editing.isDeleted,
    demoMode,
  });
  const thread = usePulseReplyThread({
    post,
    viewer,
    demoMode,
    isThreadInitiallyOpen,
    onReplyPost,
  });
  const [reactions, setReactions] = useState(post.reactions);
  const [syncedPostReactions, setSyncedPostReactions] = useState(
    post.reactions,
  );
  // Re-sync from the server whenever this post's reactions change (a refetch
  // after load-more or a socket invalidation), so the optimistic local copy
  // doesn't drift from the true counts. Adjusted during render (React's
  // documented pattern for mirroring a prop) rather than an effect, since
  // there's no external system here to synchronize with.
  if (syncedPostReactions !== post.reactions) {
    setSyncedPostReactions(post.reactions);
    setReactions(post.reactions);
  }

  const react = (key: ReactionKey) => {
    const before = reactions;
    const willReact = !reactions.find((reaction) => reaction.key === key)
      ?.reacted;
    setReactions((current) => toggleReaction(current, key));
    // A refused reaction puts the pill and the count back where they were,
    // rather than leaving a "reacted" state the server never recorded.
    onReactPost?.(post.id, key, willReact, () => setReactions(before));
  };

  return (
    <article
      className={[styles.post, isPinned && styles.pinned]
        .filter(Boolean)
        .join(" ")}
    >
      {isPinned && <PulsePinnedFlag />}
      <PulsePostHeader
        post={post}
        roleOf={roleOf}
        permissions={permissions}
        editedAt={editing.editedAt}
        onEdit={() => editing.setIsEditing(true)}
        onDelete={() => editing.setIsConfirmingDelete(true)}
        onRestore={editing.runRestore}
        onHistory={() => editing.setIsShowingHistory(true)}
        onTogglePin={() => onTogglePin?.(post)}
        onReport={() => onReportPost?.(post)}
      />
      <PulsePostBody
        post={post}
        body={editing.body}
        isDeleted={editing.isDeleted}
        isEditing={editing.isEditing}
        isSavingEdit={editing.isSavingEdit}
        onCancelEdit={() => editing.setIsEditing(false)}
        onSaveEdit={editing.saveEdit}
      />
      <div className={styles.pFoot}>
        <ReactionBar
          reactions={reactions}
          onReact={react}
          readOnly={!isMember}
        />
        <PulseReplyToggle
          replyCount={thread.replyCount}
          isOpen={thread.isThreadOpen}
          isMember={isMember}
          onToggle={thread.toggleThread}
        />
      </div>
      <PulseReplyThread
        post={post}
        thread={thread}
        viewer={viewer}
        isMember={isMember}
        demoMode={demoMode}
        isOwnLiveReply={permissions.isOwnReply}
        onReportReply={onReportReply}
      />
      {editing.isConfirmingDelete && (
        <PulseDeleteDialog
          subject="post"
          slug={post.communitySlug}
          isOwnContent={permissions.isOwnPost}
          isBusy={editing.isDeletePending}
          onClose={() => editing.setIsConfirmingDelete(false)}
          onConfirm={editing.runDelete}
        />
      )}
      {editing.isShowingHistory && (
        <CommunityHistoryModal
          slug={post.communitySlug}
          postId={post.id}
          replyId={undefined}
          onClose={() => editing.setIsShowingHistory(false)}
        />
      )}
    </article>
  );
}
