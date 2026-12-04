import { FiCornerUpLeft } from "react-icons/fi";
import { Button } from "../../shared/components/ui";
import { Collapse } from "../../shared/components/ui/Collapse";
import { RollingNumber } from "../../shared/components/ui/RollingNumber";
import { useFormat } from "../../shared/i18n/format";
import { Translation } from "../../shared/i18n/Translation";
import { useTranslation } from "../../shared/i18n/useTranslation";
import { ConfirmDeleteModal } from "../forum/ConfirmDeleteModal";
import type { Post, PostReply } from "./community.model";
import type { Person } from "./communityDetails";
import type { CommunityTakedownInput } from "./api/communities.api";
import { CommunityHistoryModal } from "./CommunityHistoryModal";
import {
  CommunityTakedownDialog,
  type CommunityTakedownSubject,
} from "./CommunityTakedownDialog";
import { PulsePostReplyRow, PulseReplyBar } from "./PulsePostReplies";
import {
  buildPulseReplyEntries,
  usePulseReplyActions,
  type PulseReplyThreadState,
} from "./usePulseReplyState";
import styles from "./PulseTab.module.css";

/**
 * The confirmation in front of a Pulse delete, for a post or a reply: two
 * different acts behind one menu item (PRD-147).
 *
 * The AUTHOR clearing their own content gets the plain confirmation. Nothing
 * is logged and nobody is told, because the only person who could be told is
 * the one who did it. A MODERATOR taking somebody else's down gets the
 * takedown dialog, where the reason and the cited house rule the author will
 * read are collected, and every field there is optional: a takedown blocked
 * on a form is a takedown that does not happen when it needs to.
 */
export function PulseDeleteDialog({
  subject,
  slug,
  isOwnContent,
  isBusy,
  onClose,
  onConfirm,
}: {
  subject: CommunityTakedownSubject;
  slug: string;
  isOwnContent: boolean;
  isBusy: boolean;
  onClose: () => void;
  onConfirm: (takedown?: CommunityTakedownInput) => void;
}) {
  if (isOwnContent) {
    return (
      <ConfirmDeleteModal
        busy={isBusy}
        subject={subject}
        onConfirm={() => onConfirm()}
        onClose={onClose}
      />
    );
  }
  return (
    <CommunityTakedownDialog
      subject={subject}
      slug={slug}
      isBusy={isBusy}
      onClose={onClose}
      onConfirm={onConfirm}
    />
  );
}

/**
 * The footer control that opens and closes a post's thread. With replies it
 * reads "Show N replies" or "Hide replies"; a member on a post with none sees
 * "Reply", which opens just the composer. A visitor gets the same toggle so
 * they can read along, and nothing when there is nothing to read.
 */
export function PulseReplyToggle({
  replyCount,
  isOpen,
  isMember,
  onToggle,
}: {
  replyCount: number;
  isOpen: boolean;
  isMember: boolean;
  onToggle: () => void;
}) {
  const { t } = useTranslation();
  const fmt = useFormat();
  if (!isMember && replyCount === 0) return null;
  // One span, so the button's flex gap never splits the sentence around the
  // rolling count.
  const label =
    replyCount === 0 ? (
      t("communities:detail.pulse.replyAction")
    ) : isOpen ? (
      t("communities:detail.pulse.hideReplies")
    ) : (
      <span>
        <Translation
          i18nKey="communities:detail.pulse.replyLabel"
          values={{ count: replyCount }}
          slots={{
            count: (
              <RollingNumber
                value={fmt.number(replyCount)}
                numericValue={replyCount}
              />
            ),
          }}
        />
      </span>
    );
  return (
    <Button
      variant="ghost"
      size="sm"
      className={styles.replyBtn}
      aria-expanded={isOpen}
      onClick={onToggle}
    >
      <FiCornerUpLeft aria-hidden /> {label}
    </Button>
  );
}

/** "Load more replies" at the foot of the loaded replies, while the server
 *  holds more than the preview showed. */
function PulseReplyLoadMore({
  isLoading,
  onLoadMore,
}: {
  isLoading: boolean;
  onLoadMore: () => void;
}) {
  const { t } = useTranslation();
  return (
    <div className={styles.threadLoadMore}>
      <Button
        variant="ghost"
        size="sm"
        className={styles.replyBtn}
        disabled={isLoading}
        aria-busy={isLoading}
        onClick={onLoadMore}
      >
        {isLoading
          ? t("communities:detail.pulse.loadingMore")
          : t("communities:detail.pulse.loadMoreReplies")}
      </Button>
    </div>
  );
}

/**
 * The thread under a Pulse post, a small forum of its own: every reply with
 * its own actions menu, "Load more replies" past the preview, and the
 * composer for members. It folds open and shut through `Collapse`; the
 * dialogs sit outside the fold so closing the thread never cuts one off.
 */
export function PulseReplyThread({
  post,
  thread,
  viewer,
  isMember,
  isServerKept,
  hasServerContentPermissions,
  isOwnLiveReply,
  onReportReply,
}: {
  post: Post;
  thread: PulseReplyThreadState;
  viewer: Person | null;
  isMember: boolean;
  isServerKept: boolean;
  hasServerContentPermissions: boolean;
  isOwnLiveReply: (reply: PostReply) => boolean;
  onReportReply?: (reply: PostReply) => void;
}) {
  const replyActions = usePulseReplyActions(post, isServerKept);
  const entries = buildPulseReplyEntries({
    replies: thread.replies,
    overrides: replyActions.overrides,
    locallyAddedReplyIds: thread.locallyAddedReplyIds,
    isMember,
    isServerKept,
    hasServerContentPermissions,
    isOwnLiveReply,
  });
  const deleteTarget = replyActions.deleteTarget;

  return (
    <>
      <Collapse isOpen={thread.isThreadOpen}>
        <div className={styles.thread}>
          {entries.map((entry) => (
            <PulsePostReplyRow
              key={entry.key}
              entry={entry}
              communitySlug={post.communitySlug}
              replyActions={replyActions}
              onReport={() => onReportReply?.(entry.reply)}
            />
          ))}
          {thread.hasMoreReplies && (
            <PulseReplyLoadMore
              isLoading={thread.isLoadingMoreReplies}
              onLoadMore={thread.loadMoreReplies}
            />
          )}
          {isMember && (
            <PulseReplyBar
              viewer={viewer}
              communitySlug={post.communitySlug}
              value={thread.draft}
              shouldFocusOnMount={thread.shouldFocusComposer}
              onChange={thread.setDraft}
              onSend={thread.sendReply}
            />
          )}
        </div>
      </Collapse>
      {deleteTarget && (
        <PulseDeleteDialog
          subject="reply"
          slug={post.communitySlug}
          isOwnContent={deleteTarget.permissions.isOwnReply}
          isBusy={replyActions.isDeletePending}
          onClose={() => replyActions.setDeleteTarget(null)}
          onConfirm={replyActions.runDelete}
        />
      )}
      {replyActions.historyReplyId && (
        <CommunityHistoryModal
          slug={post.communitySlug}
          postId={post.id}
          replyId={replyActions.historyReplyId}
          onClose={() => replyActions.setHistoryReplyId(null)}
        />
      )}
    </>
  );
}
