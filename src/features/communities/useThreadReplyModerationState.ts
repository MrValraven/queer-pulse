import { useState } from "react";
import { useToast } from "../../shared/components/feedback/useToast";
import { useCommunityCopy } from "./useCommunityCopy";
import type { AuthUser } from "../auth/api/auth.api";
import {
  useEditCommunityReply,
  useDeleteCommunityReply,
  useRestoreCommunityReply,
} from "./api/useCommunityMutations";
import { canReportReplyContent, isReplyMine } from "./communityThread.helpers";
import type { Reply, Thread as ThreadData } from "./communityDetails";
import type { DeleteTarget, ReportTarget } from "./communityThread.types";
import type { CommunityTakedownInput } from "./api/communities.api";
import { communityErrorText } from "./communityErrors";

/** Per-reply moderation: local demo overrides keyed by reply id, and the
 *  edit / delete / restore / report actions on a thread's replies. Parallel
 *  to `useThreadOpModerationState`, which owns the OP post's own slice — the
 *  two never touch the same piece of state. `setConfirmDelete`/`setReportTarget`
 *  are threaded in because those two dialogs are shared UI state between the
 *  OP post and its replies, owned one level up by `useCommunityThreadState`. */
export function useThreadReplyModerationState(
  slug: string,
  data: ThreadData,
  isServerKept: boolean,
  hasServerContentPermissions: boolean,
  user: AuthUser | null,
  isMember: boolean,
  setConfirmDelete: (target: DeleteTarget | null) => void,
  setReportTarget: (target: ReportTarget | null) => void,
) {
  const { t } = useCommunityCopy();
  const { showToast } = useToast();
  const editReply = useEditCommunityReply(slug);
  const deleteReply = useDeleteCommunityReply(slug);
  const restoreReply = useRestoreCommunityReply(slug);

  const [editingReplyId, setEditingReplyId] = useState<string | null>(null);
  // Local overrides when writes are not server kept (a server-kept write
  // refetches after each mutation).
  const [replyOverrides, setReplyOverrides] = useState<
    Record<string, Partial<Reply>>
  >({});

  const onError = (error: unknown) =>
    showToast(communityErrorText(t, error), "error");

  function saveReplyEdit(replyId: string, next: string) {
    if (!isServerKept) {
      setEditingReplyId(null);
      setReplyOverrides((prev) => ({
        ...prev,
        [replyId]: {
          ...prev[replyId],
          text: next,
          editedAt: new Date().toISOString(),
        },
      }));
      showToast(t("communities:detail.thread.editSavedToast"), "success");
      return;
    }
    if (!data.id) {
      setEditingReplyId(null);
      return;
    }
    editReply.mutate(
      { postId: data.id, replyId, text: next },
      {
        onSuccess: () => {
          setEditingReplyId(null);
          showToast(t("communities:detail.thread.editSavedToast"), "success");
        },
        onError,
      },
    );
  }

  /**
   * Take one reply down.
   *
   * `takedown` is present only when a MODERATOR acted on somebody else's reply
   * (PRD-147). A reply takedown was exactly as silent as a post takedown, and
   * being silenced mid-conversation with no word about why is the same injury,
   * so it carries the same reason and the same cited house rule. An author
   * clearing their own reply passes nothing and keeps the plain toast.
   */
  function runDeleteReply(replyId: string, takedown?: CommunityTakedownInput) {
    const successToast = () =>
      showToast(
        takedown
          ? t("communities:detail.modtools.takedown.reply.successToast")
          : t("communities:detail.thread.deletedToast"),
        "success",
      );
    if (!isServerKept) {
      setConfirmDelete(null);
      setReplyOverrides((prev) => ({
        ...prev,
        [replyId]: { ...prev[replyId], deleted: true },
      }));
      successToast();
      return;
    }
    if (!data.id) {
      setConfirmDelete(null);
      return;
    }
    // The confirm modal stays mounted (and busy) until the delete resolves,
    // so the "Deleted" toast only ever follows a delete that happened.
    deleteReply.mutate(
      { postId: data.id, replyId, takedown },
      {
        onSuccess: () => {
          setConfirmDelete(null);
          successToast();
        },
        onError: (error) => {
          setConfirmDelete(null);
          onError(error);
        },
      },
    );
  }

  function runRestoreReply(replyId: string) {
    if (!isServerKept) {
      setReplyOverrides((prev) => ({
        ...prev,
        [replyId]: { ...prev[replyId], deleted: false },
      }));
      showToast(t("communities:detail.thread.restoredToast"), "success");
      return;
    }
    if (!data.id) return;
    restoreReply.mutate(
      { postId: data.id, replyId },
      {
        onSuccess: () =>
          showToast(t("communities:detail.thread.restoredToast"), "success"),
        onError,
      },
    );
  }

  function onReportReply(reply: Reply) {
    if (!reply.id) return;
    setReportTarget({
      authorName: reply.name,
      subjectId: reply.id,
      subjectType: "reply",
    });
  }

  function canReportReply(reply: Reply): boolean {
    return canReportReplyContent(reply, {
      isMember,
      hasServerContentPermissions,
      user,
    });
  }

  /** Whether one reply belongs to the viewer. The delete confirmation branches
   *  on it: the author gets the plain confirm, anybody else (which can only be
   *  a moderator, since nobody else may delete it) gets the takedown dialog. */
  function isOwnReply(reply: Reply): boolean {
    return isReplyMine(reply, hasServerContentPermissions, user);
  }

  return {
    editingReplyId,
    setEditingReplyId,
    replyOverrides,
    isSavingReplyEdit: editReply.isPending,
    saveReplyEdit,
    runDeleteReply,
    runRestoreReply,
    onReportReply,
    canReportReply,
    isOwnReply,
    deleteReply,
  };
}
