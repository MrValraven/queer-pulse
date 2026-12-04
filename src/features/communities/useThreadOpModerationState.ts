import { useState } from "react";
import { useToast } from "../../shared/components/feedback/useToast";
import { useCommunityCopy } from "./useCommunityCopy";
import type { AuthUser } from "../auth/api/auth.api";
import {
  useUpdatePost,
  useDeleteCommunityPost,
  useRestoreCommunityPost,
} from "./api/useCommunityMutations";
import { deriveOpFlags, type OpOverride } from "./communityThread.helpers";
import type { Thread as ThreadData } from "./communityDetails";
import type { DeleteTarget, ReportTarget } from "./communityThread.types";
import type { CommunityTakedownInput } from "./api/communities.api";
import { communityErrorText } from "./communityErrors";

/** OP-post moderation: local demo overrides + derived flags, and the
 *  edit / delete / restore / pin / report actions on the thread's own post.
 *  Reply moderation is a parallel, separate slice (`useThreadReplyModerationState`)
 *  since it owns its own per-reply override map — the two never touch the
 *  same piece of state. `setConfirmDelete`/`setReportTarget` are threaded in
 *  because those two dialogs are shared UI state between the OP post and its
 *  replies, owned one level up by `useCommunityThreadState`. */
export function useThreadOpModerationState(
  slug: string,
  data: ThreadData,
  isServerKept: boolean,
  hasServerContentPermissions: boolean,
  user: AuthUser | null,
  canModerate: boolean,
  isMember: boolean,
  setConfirmDelete: (target: DeleteTarget | null) => void,
  setReportTarget: (target: ReportTarget | null) => void,
) {
  const { t } = useCommunityCopy();
  const { showToast } = useToast();
  const updatePost = useUpdatePost(slug);
  const deletePost = useDeleteCommunityPost(slug);
  const restorePost = useRestoreCommunityPost(slug);

  const [editingOp, setEditingOp] = useState(false);
  // Local overrides when writes are not server kept (a server-kept write
  // refetches after each mutation).
  const [opOverride, setOpOverride] = useState<OpOverride>({});

  const onError = (error: unknown) =>
    showToast(communityErrorText(t, error), "error");

  const {
    opIsMine,
    opDeleted,
    opPinned,
    opBody,
    opEditedAt,
    opCanEdit,
    opCanDelete,
    opCanRestore,
    opCanViewHistory,
    opCanPin,
    opCanReport,
  } = deriveOpFlags({
    data,
    isServerKept,
    hasServerContentPermissions,
    user,
    opOverride,
    canModerate,
    isMember,
  });

  function saveOpEdit(next: string) {
    if (!isServerKept) {
      setEditingOp(false);
      setOpOverride((prev) => ({
        ...prev,
        post: next,
        editedAt: new Date().toISOString(),
      }));
      showToast(t("communities:detail.thread.editSavedToast"), "success");
      return;
    }
    if (!data.id) {
      setEditingOp(false);
      return;
    }
    // The editor stays open (and busy) until the PATCH lands, so a failure
    // hands the edit back instead of confirming a save that never happened.
    updatePost.mutate(
      { id: data.id, dto: { body: next } },
      {
        onSuccess: () => {
          setEditingOp(false);
          showToast(t("communities:detail.thread.editSavedToast"), "success");
        },
        onError,
      },
    );
  }

  /**
   * Take the thread's own post down.
   *
   * `takedown` is present only when a MODERATOR acted on somebody else's post
   * (PRD-147): the reason and the cited house rule reach the author with their
   * notification, and the whole decision is written to the community's
   * governance log. An author deleting their own post passes nothing and keeps
   * the plain toast, because nothing was logged and nobody was told.
   */
  function runDeleteOp(takedown?: CommunityTakedownInput) {
    const successToast = () =>
      showToast(
        takedown
          ? t("communities:detail.modtools.takedown.post.successToast")
          : t("communities:detail.thread.deletedToast"),
        "success",
      );
    if (!isServerKept) {
      setConfirmDelete(null);
      setOpOverride((prev) => ({ ...prev, deleted: true }));
      successToast();
      return;
    }
    if (!data.id) {
      setConfirmDelete(null);
      return;
    }
    // The confirm modal stays mounted (and busy) until the delete resolves,
    // so the "Deleted" toast only ever follows a delete that happened.
    deletePost.mutate(
      { id: data.id, takedown },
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

  function runRestorePost() {
    if (!isServerKept) {
      setOpOverride((prev) => ({ ...prev, deleted: false }));
      showToast(t("communities:detail.thread.restoredToast"), "success");
      return;
    }
    if (!data.id) return;
    restorePost.mutate(
      { id: data.id },
      {
        onSuccess: () =>
          showToast(t("communities:detail.thread.restoredToast"), "success"),
        onError,
      },
    );
  }

  function runTogglePinOp() {
    const next = !opPinned;
    const pinToast = () =>
      showToast(
        t(
          next
            ? "communities:common.pinnedToast"
            : "communities:common.unpinnedToast",
        ),
        "success",
      );
    if (!isServerKept) {
      setOpOverride((prev) => ({ ...prev, pinned: next }));
      pinToast();
      return;
    }
    if (!data.id) return;
    updatePost.mutate(
      { id: data.id, dto: { pinned: next } },
      { onSuccess: pinToast, onError },
    );
  }

  function onReportOp() {
    if (!data.id) return;
    setReportTarget({
      authorName: data.author.name,
      subjectId: data.id,
      subjectType: "post",
    });
  }

  return {
    editingOp,
    setEditingOp,
    // The delete confirmation branches on this: the author gets the plain
    // confirm, anybody else gets the takedown dialog (PRD-147).
    opIsMine,
    opDeleted,
    opPinned,
    opBody,
    opEditedAt,
    opCanEdit,
    opCanDelete,
    opCanRestore,
    opCanViewHistory,
    opCanPin,
    opCanReport,
    isSavingOpEdit: updatePost.isPending,
    saveOpEdit,
    runDeleteOp,
    runRestorePost,
    runTogglePinOp,
    onReportOp,
    deletePost,
  };
}
