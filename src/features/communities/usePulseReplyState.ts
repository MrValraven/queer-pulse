import { useMemo, useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { useToast } from "../../shared/components/feedback/useToast";
import { useTranslation } from "../../shared/i18n/useTranslation";
import { useCommunityCopy } from "./useCommunityCopy";
import type { Post, PostReply } from "./community.model";
import type { Person } from "./communityDetails";
import type { CommunityTakedownInput } from "./api/communities.api";
import { replyDtoToPostReply } from "./api/communities.adapters";
import { communityKeyRoots } from "./api/communityQueryKeys";
import { useCommunityReplies } from "./api/useCommunityReplies";
import {
  useDeleteCommunityReply,
  useEditCommunityReply,
  useRestoreCommunityReply,
} from "./api/useCommunityMutations";
import { communityErrorText } from "./communityErrors";

/** What the viewer may do to one reply in a Pulse thread. */
export interface PulseReplyPermissions {
  isOwnReply: boolean;
  /** A live optimistic reply the server has not answered for yet. It has no
   *  id, so there is nothing to edit, delete or report until it lands. */
  isSending: boolean;
  canEdit: boolean;
  canDelete: boolean;
  canRestore: boolean;
  canViewHistory: boolean;
  canReport: boolean;
  hasAnyAction: boolean;
}

/** One row of a Pulse reply thread: the reply as shown (demo overrides
 *  applied), the key its overrides and React list key use, and its actions. */
export interface PulseReplyEntry {
  key: string;
  reply: PostReply;
  permissions: PulseReplyPermissions;
}

/** Demo-only local edits to one reply. Live mode re-reads the server. */
interface PulseReplyOverride {
  text?: string;
  deleted?: boolean;
  editedAt?: string | null;
}

/** The id prefix of a reply the demo viewer added in this session. */
const LOCAL_REPLY_ID_PREFIX = "local-reply-";

/**
 * Resolve one reply's action set. With server content permissions it trusts
 * the DTO's own flags (the same ones the Discussion view honours); without
 * them there is no backend to say, so it falls back to ownership. A reply
 * with no id is still being sent only when the write is server kept.
 */
export function resolvePulseReplyPermissions({
  reply,
  isOwnReply,
  isMember,
  isServerKept,
  hasServerContentPermissions,
}: {
  reply: PostReply;
  isOwnReply: boolean;
  isMember: boolean;
  isServerKept: boolean;
  hasServerContentPermissions: boolean;
}): PulseReplyPermissions {
  const isSending = isServerKept && !reply.id;
  const isDeleted = !!reply.deleted;
  const canEdit =
    !isSending &&
    (!hasServerContentPermissions ? isOwnReply : !!reply.canEdit) &&
    !isDeleted;
  const canDelete =
    !isSending &&
    (!hasServerContentPermissions ? isOwnReply : !!reply.canDelete) &&
    !isDeleted;
  const canRestore =
    !isSending &&
    (!hasServerContentPermissions
      ? isOwnReply && isDeleted
      : !!reply.canRestore);
  const canViewHistory =
    !isSending && hasServerContentPermissions && !!reply.canViewHistory;
  const canReport = !isSending && isMember && !isOwnReply && !isDeleted;
  return {
    isOwnReply,
    isSending,
    canEdit,
    canDelete,
    canRestore,
    canViewHistory,
    canReport,
    hasAnyAction:
      canEdit || canDelete || canRestore || canViewHistory || canReport,
  };
}

/**
 * Turn the merged reply list into rows. Demo mock replies carry no id, so
 * their key comes from their place in the list (stable in demo, where nothing
 * is ever loaded in between); the viewer's own demo replies get a local id.
 */
export function buildPulseReplyEntries({
  replies,
  overrides,
  locallyAddedReplyIds,
  isMember,
  isServerKept,
  hasServerContentPermissions,
  isOwnLiveReply,
}: {
  replies: PostReply[];
  overrides: Record<string, PulseReplyOverride>;
  locallyAddedReplyIds: Set<string>;
  isMember: boolean;
  isServerKept: boolean;
  hasServerContentPermissions: boolean;
  isOwnLiveReply: (reply: PostReply) => boolean;
}): PulseReplyEntry[] {
  return replies.map((reply, replyIndex) => {
    const key =
      reply.id ?? `${!isServerKept ? "demo" : "sending"}-${replyIndex}`;
    const shownReply = !isServerKept ? { ...reply, ...overrides[key] } : reply;
    const isOwnReply = !hasServerContentPermissions
      ? reply.author.name === "You" ||
        (!!reply.id && locallyAddedReplyIds.has(reply.id))
      : isOwnLiveReply(reply);
    return {
      key,
      reply: shownReply,
      permissions: resolvePulseReplyPermissions({
        reply: shownReply,
        isOwnReply,
        isMember,
        isServerKept,
        hasServerContentPermissions,
      }),
    };
  });
}

/** Drop any reply already listed under the same id, keeping the first copy. */
function dedupeRepliesById(replies: PostReply[]): PostReply[] {
  const seenReplyIds = new Set<string>();
  return replies.filter((reply) => {
    if (!reply.id) return true;
    if (seenReplyIds.has(reply.id)) return false;
    seenReplyIds.add(reply.id);
    return true;
  });
}

/**
 * The thread under one Pulse post: whether it is open, the replies (the
 * bounded preview, anything loaded past it, and the viewer's own optimistic
 * replies), the composer draft and the send.
 */
export function usePulseReplyThread({
  post,
  viewer,
  isServerKept,
  isThreadInitiallyOpen,
  onReplyPost,
}: {
  post: Post;
  viewer: Person | null;
  /** The adapter's `isServerKept`: without it a reply never round-trips. */
  isServerKept: boolean;
  isThreadInitiallyOpen: boolean;
  onReplyPost?: (
    id: string,
    text: string,
    onDone?: () => void,
    onFailed?: () => void,
  ) => void;
}) {
  const { t } = useTranslation();
  const [isThreadOpen, setIsThreadOpen] = useState(isThreadInitiallyOpen);
  const [shouldFocusComposer, setShouldFocusComposer] = useState(false);
  const [draft, setDraft] = useState("");
  const [added, setAdded] = useState<PostReply[]>([]);
  const serverReplyCount = post.replyCount ?? post.replies.length;
  const paging = useCommunityReplies(
    post.communitySlug,
    post.id,
    serverReplyCount,
    post.replies.length,
  );
  const loadedReplies = useMemo(
    () => paging.extraReplies.map((dto) => replyDtoToPostReply(dto, t)),
    [paging.extraReplies, t],
  );
  const replies = dedupeRepliesById([
    ...post.replies,
    ...loadedReplies,
    ...added,
  ]);
  const locallyAddedReplyIds = new Set(
    added.flatMap((reply) =>
      reply.id && reply.id.startsWith(LOCAL_REPLY_ID_PREFIX) ? [reply.id] : [],
    ),
  );
  // The TRUE total is `post.replyCount` (absent in demo, where the mock's
  // `replies` array already IS the whole list), plus what the viewer added.
  const replyCount = serverReplyCount + added.length;

  function toggleThread() {
    // Only a post with no replies yet opens straight into the composer, so
    // that is the one case where the caret should land in it.
    setShouldFocusComposer(!isThreadOpen && replyCount === 0);
    setIsThreadOpen((isOpen) => !isOpen);
  }

  function sendReply() {
    const text = draft.trim();
    if (!text) return;
    const optimisticReply: PostReply = {
      author: viewer ?? { initials: "?", name: "", tint: "plum" },
      text,
      createdAt: new Date().toISOString(),
      // Without `isServerKept` a reply never round-trips, so it needs a local
      // id to be edited or deleted. A server kept one stays id-less
      // ("Sending") until the refetch.
      id: !isServerKept
        ? `${LOCAL_REPLY_ID_PREFIX}${Date.now()}-${added.length}`
        : undefined,
    };
    setAdded((previous) => [...previous, optimisticReply]);
    setDraft("");
    setIsThreadOpen(true);
    onReplyPost?.(
      post.id,
      text,
      () => setAdded([]),
      () =>
        setAdded((previous) =>
          previous.filter((item) => item !== optimisticReply),
        ),
    );
  }

  return {
    isThreadOpen,
    toggleThread,
    shouldFocusComposer,
    draft,
    setDraft,
    sendReply,
    replies,
    replyCount,
    locallyAddedReplyIds,
    hasMoreReplies: paging.hasMore,
    loadMoreReplies: paging.loadMore,
    isLoadingMoreReplies: paging.isLoadingMore,
  };
}

/**
 * Edit / delete / restore / history for the replies of ONE Pulse post,
 * mirroring `useThreadReplyModerationState` in the Discussion view: demo
 * overrides keyed by reply, the same toasts, and errors that name the cause.
 *
 * A plain hook (no JSX), so the per-component line limit doesn't apply here.
 */
export function usePulseReplyActions(post: Post, isServerKept: boolean) {
  const { t } = useCommunityCopy();
  const { showToast } = useToast();
  const queryClient = useQueryClient();
  const slug = post.communitySlug;
  const editReply = useEditCommunityReply(slug);
  const deleteReply = useDeleteCommunityReply(slug);
  const restoreReply = useRestoreCommunityReply(slug);

  const [editingReplyKey, setEditingReplyKey] = useState<string | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<PulseReplyEntry | null>(
    null,
  );
  const [historyReplyId, setHistoryReplyId] = useState<string | null>(null);
  const [overrides, setOverrides] = useState<
    Record<string, PulseReplyOverride>
  >({});

  const onError = (error: unknown) =>
    showToast(communityErrorText(t, error), "error");

  const overrideReply = (key: string, change: PulseReplyOverride) =>
    setOverrides((previous) => ({
      ...previous,
      [key]: { ...previous[key], ...change },
    }));

  // The mutations invalidate the post list, which carries the preview. The
  // replies loaded past it live in a disabled infinite query that an
  // invalidation skips, so fetch those pages directly.
  function refetchLoadedReplies() {
    const loadedQueries = queryClient
      .getQueryCache()
      .findAll({
        queryKey: communityKeyRoots.postRepliesOfPost(slug, post.id),
      })
      .filter((query) => query.state.data !== undefined);
    for (const query of loadedQueries) {
      void query.fetch().catch(() => {});
    }
  }

  function saveEdit(entry: PulseReplyEntry, text: string) {
    const editSaved = () => {
      setEditingReplyKey(null);
      showToast(t("communities:detail.thread.editSavedToast"), "success");
    };
    if (!isServerKept) {
      overrideReply(entry.key, { text, editedAt: new Date().toISOString() });
      editSaved();
      return;
    }
    if (!entry.reply.id) {
      setEditingReplyKey(null);
      return;
    }
    // The editor stays open (and busy) until the PATCH lands, so a failure
    // hands the edit back instead of confirming a save that never happened.
    editReply.mutate(
      { postId: post.id, replyId: entry.reply.id, text },
      {
        onSuccess: () => {
          editSaved();
          refetchLoadedReplies();
        },
        onError,
      },
    );
  }

  /**
   * Take the reply in `deleteTarget` down. `takedown` is present only when a
   * MODERATOR acted on somebody else's reply (PRD-147); an author clearing
   * their own reply passes nothing and keeps the plain toast.
   */
  function runDelete(takedown?: CommunityTakedownInput) {
    const target = deleteTarget;
    if (!target) return;
    const successToast = () =>
      showToast(
        takedown
          ? t("communities:detail.modtools.takedown.reply.successToast")
          : t("communities:detail.thread.deletedToast"),
        "success",
      );
    if (!isServerKept) {
      setDeleteTarget(null);
      overrideReply(target.key, { deleted: true });
      successToast();
      return;
    }
    if (!target.reply.id) {
      setDeleteTarget(null);
      return;
    }
    // The dialog stays mounted (and busy) until the delete resolves, so the
    // "Deleted" toast only ever follows a delete that happened.
    deleteReply.mutate(
      { postId: post.id, replyId: target.reply.id, takedown },
      {
        onSuccess: () => {
          setDeleteTarget(null);
          successToast();
          refetchLoadedReplies();
        },
        onError: (error) => {
          setDeleteTarget(null);
          onError(error);
        },
      },
    );
  }

  function runRestore(entry: PulseReplyEntry) {
    const restored = () =>
      showToast(t("communities:detail.thread.restoredToast"), "success");
    if (!isServerKept) {
      overrideReply(entry.key, { deleted: false });
      restored();
      return;
    }
    if (!entry.reply.id) return;
    restoreReply.mutate(
      { postId: post.id, replyId: entry.reply.id },
      {
        onSuccess: () => {
          restored();
          refetchLoadedReplies();
        },
        onError,
      },
    );
  }

  return {
    editingReplyKey,
    setEditingReplyKey,
    deleteTarget,
    setDeleteTarget,
    historyReplyId,
    setHistoryReplyId,
    overrides,
    isSavingEdit: editReply.isPending,
    isDeletePending: deleteReply.isPending,
    saveEdit,
    runDelete,
    runRestore,
  };
}

export type PulseReplyActions = ReturnType<typeof usePulseReplyActions>;
export type PulseReplyThreadState = ReturnType<typeof usePulseReplyThread>;
