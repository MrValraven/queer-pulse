import { Button } from "../../shared/components/ui";
import { useTranslation } from "../../shared/i18n/useTranslation";
import { MentionTextarea } from "../../shared/mentions/MentionTextarea";
import type { Person } from "./communityDetails";
import { AV_CLASS } from "./communityAvatar";
import { CommunityFrozenComposerNotice } from "./CommunityFrozenComposerNotice";
import { CommunityThreadReplyRow } from "./CommunityThreadReplyRow";
import type { useCommunityThreadState } from "./useCommunityThreadState";
import styles from "./CommunityDetailPage.module.css";

type CommunityThreadState = ReturnType<typeof useCommunityThreadState>;

/** An open thread's replies, hung off one hairline rail that drops from the
 *  vote control, with the reply composer at the rail's end. Lifted out of
 *  `CommunityThread` so that component stays under the repo's 200-line
 *  limit; it reads the same thread state the orchestrator owns. */
export function CommunityThreadRail({
  threadState,
  postId,
  communitySlug,
  isMember,
  isFrozen,
}: {
  threadState: CommunityThreadState;
  postId: string | undefined;
  communitySlug: string;
  isMember: boolean;
  isFrozen: boolean;
}) {
  const {
    t,
    hasServerContentPermissions,
    viewer,
    replies,
    repliesPaging,
    editingReplyId,
    setEditingReplyId,
    isSavingReplyEdit,
    saveReplyEdit,
    setConfirmDelete,
    runRestoreReply,
    setHistoryTarget,
    onReportReply,
    canReportReply,
    replyText,
    setReplyText,
    postReply,
    isReplyPending,
  } = threadState;
  const hasRailContent =
    replies.length > 0 || repliesPaging.hasMore || isMember;
  if (!hasRailContent) return null;

  return (
    <div className={styles.replyRail}>
      {replies.map((threadReply) => (
        <CommunityThreadReplyRow
          key={threadReply.id ?? `${threadReply.name}:${threadReply.text}`}
          reply={threadReply}
          communitySlug={communitySlug}
          hasServerContentPermissions={hasServerContentPermissions}
          isEditing={!!threadReply.id && editingReplyId === threadReply.id}
          isSavingEdit={isSavingReplyEdit}
          canReport={canReportReply(threadReply)}
          onStartEdit={() =>
            threadReply.id && setEditingReplyId(threadReply.id)
          }
          onCancelEdit={() => setEditingReplyId(null)}
          onSaveEdit={(text) =>
            threadReply.id && saveReplyEdit(threadReply.id, text)
          }
          onDelete={() =>
            threadReply.id &&
            setConfirmDelete({ kind: "reply", replyId: threadReply.id })
          }
          onRestore={() => threadReply.id && runRestoreReply(threadReply.id)}
          onHistory={() =>
            threadReply.id &&
            postId &&
            setHistoryTarget({ postId, replyId: threadReply.id })
          }
          onReport={() => onReportReply(threadReply)}
        />
      ))}
      {repliesPaging.hasMore && (
        <div className={styles.loadMoreReplies}>
          <Button
            type="button"
            variant="ghost"
            size="sm"
            disabled={repliesPaging.isLoadingMore}
            onClick={repliesPaging.loadMore}
          >
            {repliesPaging.isLoadingMore
              ? t("communities:detail.thread.loadingMoreReplies")
              : t("communities:detail.thread.loadMoreRepliesCta")}
          </Button>
        </div>
      )}
      {/* A visitor can read the thread but never gets a composer: the
          POST would 403, and before this gate they could type a reply,
          see a "Reply posted" toast, and then an error toast on top of
          an optimistic reply that stayed on screen. */}
      {isMember &&
        (isFrozen ? (
          <div className={styles.replyBar}>
            <CommunityFrozenComposerNotice />
          </div>
        ) : (
          <ThreadReplyBar
            viewer={viewer}
            value={replyText}
            onChange={setReplyText}
            onPost={postReply}
            isPending={isReplyPending}
          />
        ))}
    </div>
  );
}

/** The thread's own reply composer: avatar, mention-aware textarea, and a
 *  send button that stays disabled (and says so) while the reply is in
 *  flight. One row at every width: the field takes the free space and the
 *  button keeps its label's width. */
function ThreadReplyBar({
  viewer,
  value,
  onChange,
  onPost,
  isPending,
}: {
  /** The signed-in member, so the composer shows their own initials rather
   *  than a hardcoded chip. `null` while the session is still resolving. */
  viewer: Person | null;
  value: string;
  onChange: (next: string) => void;
  onPost: () => void;
  isPending: boolean;
}) {
  const { t } = useTranslation();
  return (
    <div className={styles.replyBar}>
      <div className={[styles.rAv, AV_CLASS[viewer?.tint ?? "plum"]].join(" ")}>
        {viewer?.initials ?? "?"}
      </div>
      {/* MentionTextarea wraps the textarea in its own positioned div, so the
          flex sizing has to land on that wrapper: on the textarea alone the
          wrapper stayed at its intrinsic width and the field never grew. */}
      <MentionTextarea
        wrapClassName={styles.replyField}
        className={styles.replyTa}
        rows={1}
        autoGrow
        placeholder={t("communities:detail.thread.replyPlaceholder")}
        aria-label={t("communities:detail.thread.replyAria")}
        value={value}
        onChange={onChange}
      />
      <Button
        variant="primary"
        size="sm"
        className={styles.replyBtn}
        onClick={onPost}
        disabled={isPending}
      >
        {isPending
          ? t("communities:common.loading")
          : t("communities:detail.thread.replyCta")}
      </Button>
    </div>
  );
}
