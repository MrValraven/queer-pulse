import { useRef } from "react";
import {
  useMutation,
  useQueryClient,
  type InfiniteData,
  type MutateOptions,
  type QueryKey,
} from "@tanstack/react-query";
import { useDemoMode } from "../../../app/providers/DemoModeProvider";
import { useToast } from "../../../shared/components/feedback/useToast";
import { useTranslation } from "../../../shared/i18n/useTranslation";
import { forumErrorText } from "../forumErrors";
import {
  deletePost,
  deleteThread,
  editPost,
  editThreadTags,
  editThreadTitle,
  followThread,
  lockThread,
  markThreadRead,
  moveThreadCategory,
  pinThread,
  removeThreadCoAuthor,
  replyToThread,
  restorePost,
  setAcceptedAnswer,
  setThreadOfficial,
  unfollowThread,
  unlockThread,
  unpinThread,
  votePoll,
  votePost,
} from "./forum.api";
import type { ForumPollView, ForumPostResponse } from "./forum.api";
import type { ThreadListPage, ThreadPostsPage } from "./useForum";

/**
 * Forum write flows. Each branches on `demoMode`: demo is a no-op (the page
 * keeps its optimistic local thread/reply, exactly as the prototype does); live
 * calls the API then invalidates the affected keys.
 */

/** POST /forum/threads/:slug/posts — ThreadComposer / inline reply. Takes the
 *  thread's backend slug directly (from the loaded thread), so it works on a
 *  deep link too. Demo passes `undefined` and the mutation no-ops.
 *  `parentPostId` nests the reply under an existing post; omit/null for a
 *  top-level reply to the thread. */
export function useReply(slug: string | undefined) {
  const { demoMode } = useDemoMode();
  const queryClient = useQueryClient();
  return useMutation<
    ForumPostResponse | undefined,
    Error,
    { body: string; parentPostId?: string | null; image?: string | null }
  >({
    // The thread page owns this write's error UI: it rolls the optimistic
    // reply back out and names the reason (closed thread vs a community the
    // member isn't in). Without this the global handler toasted on top of it.
    meta: { silentError: true },
    mutationFn: async ({ body, parentPostId, image }) => {
      if (demoMode || !slug) return undefined;
      // The created post is RETURNED (not discarded) so the caller can stamp
      // the server's real post id onto its optimistic reply — nesting a reply
      // under a client-generated uuid used to POST that fake id and 4xx.
      return replyToThread(slug, body, parentPostId, image);
    },
    onSuccess: () => {
      if (demoMode) return;
      // The reply changes more than the posts list: the thread meta carries
      // `replyCount` (the sort bar's "N replies") and every list card carries
      // its own `replyCount`. Invalidating only the posts left both stale
      // until the 30s staleTime lapsed, so the bar read "3 replies" right
      // after you posted the 4th.
      invalidateThread(queryClient);
      void queryClient.invalidateQueries(THREADS_KEY);
    },
  });
}

/**
 * Invalidate the two queries a thread page depends on: its posts (OP + replies)
 * and its meta (title). `useThread` keys posts on ["forum-thread-posts",
 * demoMode, routeParam, language] and meta on ["forum-thread-meta", ...], where
 * `routeParam` is the backend SLUG string in live mode — these mutations only
 * ever know the numeric thread id, which never appears in the key, so matching
 * on it is impossible. Invalidate by KEY PREFIX instead (mirroring `useReply`
 * above): react-query only refetches the active/mounted query, which in
 * practice is the one thread page currently on screen.
 */
function invalidateThread(queryClient: ReturnType<typeof useQueryClient>) {
  void queryClient.invalidateQueries({ queryKey: ["forum-thread-posts"] });
  void queryClient.invalidateQueries({ queryKey: ["forum-thread-meta"] });
}

/** PATCH /forum/posts/:id — author edits a body. Demo is a no-op (ThreadPage
 *  applies the edit to its local state). */
export function useEditPost() {
  const { demoMode } = useDemoMode();
  const queryClient = useQueryClient();
  return useMutation<
    void,
    Error,
    { postId: string; body: string; image?: string }
  >({
    // Every caller toasts the cause itself.
    meta: { silentError: true },
    mutationFn: async ({ postId, body, image }) => {
      if (demoMode) return;
      await editPost(postId, body, image);
    },
    onSuccess: () => {
      if (demoMode) return;
      invalidateThread(queryClient);
    },
  });
}

/** DELETE /forum/posts/:id — soft tombstone. */
export function useDeletePost() {
  const { demoMode } = useDemoMode();
  const queryClient = useQueryClient();
  return useMutation<void, Error, { postId: string }>({
    // Every caller toasts the cause itself.
    meta: { silentError: true },
    mutationFn: async ({ postId }) => {
      if (demoMode) return;
      await deletePost(postId);
    },
    onSuccess: () => {
      if (demoMode) return;
      invalidateThread(queryClient);
    },
  });
}

/** POST /forum/posts/:id/restore — clear the tombstone. */
export function useRestorePost() {
  const { demoMode } = useDemoMode();
  const queryClient = useQueryClient();
  return useMutation<void, Error, { postId: string }>({
    // Every caller toasts the cause itself.
    meta: { silentError: true },
    mutationFn: async ({ postId }) => {
      if (demoMode) return;
      await restorePost(postId);
    },
    onSuccess: () => {
      if (demoMode) return;
      invalidateThread(queryClient);
    },
  });
}

// ── Voting ───────────────────────────────────────────────────────────────────
// A vote is an idempotent upvote toggle: value 1 = upvoted, value 0 = cleared.
// The new vote count is derived optimistically from the delta against the
// viewer's *current* vote read out of the cache, so we never need the server's
// number to render — the endpoint only reconciles.

/** Prefix filters for the two caches a vote touches (list cards + thread posts).
 *  Prefix-matched (mirroring `invalidateThread`) so every language/filter/param
 *  variant of the currently-mounted queries is patched. */
const THREADS_KEY = { queryKey: ["forum-threads"] } as const;
const POSTS_KEY = { queryKey: ["forum-thread-posts"] } as const;

/** Optimistically patch the OP card (matched by `opPostId`) inside the infinite
 *  thread-list cache: set `myVote` and move `upvotes` by the vote delta. Pass
 *  `serverCount` to write the endpoint's authoritative number instead of a
 *  delta (the reconcile pass in `onSuccess`). */
function patchThreadsCache(
  data: InfiniteData<ThreadListPage> | undefined,
  postId: string,
  value: 0 | 1,
  serverCount?: number,
): InfiniteData<ThreadListPage> | undefined {
  if (!data) return data;
  return {
    ...data,
    pages: data.pages.map((page) => {
      let changed = false;
      const items = page.items.map((card) => {
        if (card.opPostId !== postId) return card;
        changed = true;
        const delta = value - (card.myVote ?? 0);
        return {
          ...card,
          myVote: value,
          upvotes: serverCount ?? Math.max(0, card.upvotes + delta),
        };
      });
      return changed ? { ...page, items } : page;
    }),
  };
}

/** Optimistically patch the post (matched by `id`) inside the infinite
 *  thread-posts cache: set `myVote` and move `voteCount` by the vote delta.
 *  `serverCount` writes the endpoint's authoritative number instead. */
function patchPostsCache(
  data: InfiniteData<ThreadPostsPage> | undefined,
  postId: string,
  value: 0 | 1,
  serverCount?: number,
): InfiniteData<ThreadPostsPage> | undefined {
  if (!data) return data;
  return {
    ...data,
    pages: data.pages.map((page) => {
      let changed = false;
      const items = page.items.map((post) => {
        if (post.id !== postId) return post;
        changed = true;
        const delta = value - (post.myVote ?? 0);
        return {
          ...post,
          myVote: value,
          voteCount: serverCount ?? Math.max(0, post.voteCount + delta),
        };
      });
      return changed ? { ...page, items } : page;
    }),
  };
}

/** Snapshots captured in `onMutate` for rollback on error. */
interface VoteContext {
  threads: [QueryKey, InfiniteData<ThreadListPage> | undefined][];
  posts: [QueryKey, InfiniteData<ThreadPostsPage> | undefined][];
}

/**
 * Cast/clear the viewer's upvote on a forum post.
 *
 * Consumer interface:
 * ```ts
 * const { vote, toggleVote, isPending } = useVotePost();
 * vote(postId, 1);            // upvote        vote(postId, 0);  // clear
 * toggleVote({ postId, myVote });  // flip based on the current vote
 * ```
 * `postId` is the backend post id. For a thread's OP that is the card's
 * `opPostId`; for a reply it is the reply's `postId`/`id`.
 *
 * Both caches are patched optimistically in `onMutate` (BEFORE any request):
 * the OP card in every mounted `["forum-threads", …]` query (found by
 * `opPostId`) and the post in every mounted `["forum-thread-posts", …]` query
 * (found by `id`). In LIVE mode it then POSTs the vote and rolls both caches
 * back to their snapshots on error, then toasts the cause through
 * `forumErrorText` (ENG-751, D1: a vote in an archived community answers 409
 * `COMMUNITY_ARCHIVED` and names the archive), so this write owns its error UI.
 *
 * DEMO patches only — no API call, no rollback. The demo THREAD LIST *is* cached
 * (its `queryFn` returns the mock as a single page) and its mock cards now carry
 * a synthetic `opPostId` (see `THREADS` in `forum.data.ts`), so the same
 * `onMutate` patch toggles the list row's `myVote`/`upvotes` in place — no
 * refetch clobbers it (demo never invalidates). The demo THREAD PAGE, by
 * contrast, is derived from the static mock via `useMemo` and never enters a
 * query cache, so there is nothing here to patch; `ThreadPage` keeps a small
 * `demoMode`-gated local overlay (OP toggle + `localReplies` mutation) for that
 * screen instead. None of this runs in live.
 */
export function useVotePost() {
  const { demoMode } = useDemoMode();
  const queryClient = useQueryClient();
  const { showToast } = useToast();
  const { t } = useTranslation();
  // Number of vote mutations currently in flight. Rapid toggles overlap, and
  // each `onError` rolls back to the snapshot it captured in `onMutate` — which,
  // for a later toggle, is an already-optimistically-patched state. That can
  // leave the count off by one after concurrent toggles, so the LAST in-flight
  // vote to settle AFTER A FAILURE refetches the two caches to heal the drift.
  const inFlightVotes = useRef(0);
  const hasFailedVote = useRef(false);

  const mutation = useMutation<
    ForumPostResponse | undefined,
    Error,
    { postId: string; value: 0 | 1 },
    VoteContext
  >({
    // The cause toast below owns this write's error UI.
    meta: { silentError: true },
    onMutate: ({ postId, value }) => {
      inFlightVotes.current += 1;
      // Deliberately NOT `cancelQueries`: both keys are prefix filters over
      // INFINITE queries, so cancelling aborted whatever "Load more" page the
      // member had in flight the moment they tapped an upvote. The success
      // path below writes the server's own count, so a refetch landing in
      // between can no longer leave the cache wrong for long.
      const threads =
        queryClient.getQueriesData<InfiniteData<ThreadListPage>>(THREADS_KEY);
      const posts =
        queryClient.getQueriesData<InfiniteData<ThreadPostsPage>>(POSTS_KEY);
      queryClient.setQueriesData<InfiniteData<ThreadListPage>>(
        THREADS_KEY,
        (data) => patchThreadsCache(data, postId, value),
      );
      queryClient.setQueriesData<InfiniteData<ThreadPostsPage>>(
        POSTS_KEY,
        (data) => patchPostsCache(data, postId, value),
      );
      return { threads, posts };
    },
    mutationFn: async ({ postId, value }) => {
      if (demoMode) return undefined;
      return votePost(postId, value);
    },
    onSuccess: (post, { postId }) => {
      // Reconcile from the RESPONSE instead of invalidating: the endpoint
      // returns the post with its authoritative `voteCount`/`myVote`, so a
      // single `setQueriesData` pass replaces what used to be a full refetch
      // of every loaded page of the list AND of the thread's posts on every
      // settled vote.
      if (!post) return;
      const serverValue = post.myVote ? 1 : 0;
      queryClient.setQueriesData<InfiniteData<ThreadListPage>>(
        THREADS_KEY,
        (data) => patchThreadsCache(data, postId, serverValue, post.voteCount),
      );
      queryClient.setQueriesData<InfiniteData<ThreadPostsPage>>(
        POSTS_KEY,
        (data) => patchPostsCache(data, postId, serverValue, post.voteCount),
      );
      // FEED-LIKE: marks the feed stale so a feed card shows this vote next
      // time the feed mounts, with no refetch now so a mounted feed keeps its
      // place.
      void queryClient.invalidateQueries({
        queryKey: ["feed"],
        refetchType: "none",
      });
    },
    onError: (error, _variables, context) => {
      hasFailedVote.current = true;
      context?.threads.forEach(([key, data]) =>
        queryClient.setQueryData(key, data),
      );
      context?.posts.forEach(([key, data]) =>
        queryClient.setQueryData(key, data),
      );
      showToast(forumErrorText(t, error), "error");
    },
    onSettled: () => {
      inFlightVotes.current = Math.max(0, inFlightVotes.current - 1);
      // Demo never hits the network, so there is nothing to reconcile against —
      // the optimistic cache patch is the record. Keep it a no-op.
      if (demoMode) return;
      // Only after a FAILURE, and only once nothing is still pending: a rolled
      // back snapshot of an overlapping toggle can leave the count off by one,
      // and this is the one case the response-reconcile above cannot heal.
      if (inFlightVotes.current === 0 && hasFailedVote.current) {
        hasFailedVote.current = false;
        void queryClient.invalidateQueries(THREADS_KEY);
        void queryClient.invalidateQueries(POSTS_KEY);
      }
    },
  });

  const vote = (postId: string, value: 0 | 1) =>
    mutation.mutate({ postId, value });

  return {
    /** Set the viewer's vote explicitly: `value` 1 = upvote, 0 = clear. */
    vote,
    /** Flip the vote based on the post's current `myVote` (0/undefined → 1). */
    toggleVote: (post: { postId: string; myVote?: number }) =>
      vote(post.postId, post.myVote ? 0 : 1),
    isPending: mutation.isPending,
  };
}

/**
 * Moderator lock / unlock of a thread (closes / reopens it to replies).
 *
 * Consumer interface:
 * ```ts
 * const { lock, unlock, isPending } = useLockThread();
 * lock(slug, reason);  // POST /forum/threads/:slug/lock — reason is optional
 * unlock(slug);        // POST /forum/threads/:slug/unlock
 * ```
 * On success it invalidates the thread meta + posts (so the banner/composer
 * re-read `isLocked`/`lockReason`) and the thread list (so the row lock state
 * refreshes). DEMO is a no-op — the page toggles its own local lock state.
 */
export function useLockThread() {
  const { demoMode } = useDemoMode();
  const queryClient = useQueryClient();

  const mutation = useMutation<void, Error, LockVars>({
    // Every caller toasts the cause itself.
    meta: { silentError: true },
    mutationFn: async ({ slug, locked, reason }) => {
      if (demoMode) return;
      if (locked) await lockThread(slug, reason);
      else await unlockThread(slug);
    },
    onSuccess: () => {
      if (demoMode) return;
      invalidateThread(queryClient);
      void queryClient.invalidateQueries(THREADS_KEY);
    },
  });

  // `options` lets the caller attach a per-call onSuccess/onError (e.g. a
  // confirming toast) without the hook owning UI concerns. Demo still resolves
  // the no-op mutationFn, so onSuccess fires in both modes.
  return {
    lock: (
      slug: string,
      reason?: string,
      options?: MutateOptions<void, Error, LockVars>,
    ) => mutation.mutate({ slug, locked: true, reason }, options),
    unlock: (slug: string, options?: MutateOptions<void, Error, LockVars>) =>
      mutation.mutate({ slug, locked: false }, options),
    isPending: mutation.isPending,
  };
}

/** Mutation variables for the lock/unlock toggle. `reason` is only ever sent
 *  on a locking transition. */
interface LockVars {
  slug: string;
  locked: boolean;
  reason?: string;
}

/**
 * Moderator pin / unpin of a thread (sticky bucket above the list).
 *
 * Consumer interface:
 * ```ts
 * const { pin, unpin, isPending } = usePinThread();
 * pin(slug);    // POST /forum/threads/:slug/pin
 * unpin(slug);  // POST /forum/threads/:slug/unpin
 * ```
 * On success it invalidates the pinned bucket (so the sticky section
 * refreshes) and the thread list (so the row's pinned badge/menu label
 * refreshes). DEMO is a no-op — there is no separate pinned bucket to
 * invalidate in demo mode (see `usePinnedThreads`).
 */
export function usePinThread() {
  const { demoMode } = useDemoMode();
  const queryClient = useQueryClient();

  const mutation = useMutation<void, Error, PinVars>({
    // Every caller toasts the cause itself.
    meta: { silentError: true },
    mutationFn: async ({ slug, pinned }) => {
      if (demoMode) return;
      if (pinned) await pinThread(slug);
      else await unpinThread(slug);
    },
    onSuccess: () => {
      if (demoMode) return;
      void queryClient.invalidateQueries({
        queryKey: ["forum-pinned-threads"],
      });
      void queryClient.invalidateQueries(THREADS_KEY);
    },
  });

  return {
    pin: (slug: string, options?: MutateOptions<void, Error, PinVars>) =>
      mutation.mutate({ slug, pinned: true }, options),
    unpin: (slug: string, options?: MutateOptions<void, Error, PinVars>) =>
      mutation.mutate({ slug, pinned: false }, options),
    isPending: mutation.isPending,
  };
}

/** Mutation variables for the pin/unpin toggle. */
interface PinVars {
  slug: string;
  pinned: boolean;
}

/**
 * Admin-only toggle: flips a published thread between its real author and
 * "QueerPulse Official".
 *
 * Consumer interface:
 * ```ts
 * const { setOfficial, isPending } = useSetThreadOfficial();
 * setOfficial(slug, true);   // PATCH /admin/forum/threads/:slug/official
 * ```
 * On success it invalidates the thread meta/posts (so the byline re-reads)
 * and the thread list (so the row's author refreshes). DEMO is a no-op.
 */
export function useSetThreadOfficial() {
  const { demoMode } = useDemoMode();
  const queryClient = useQueryClient();

  const mutation = useMutation<void, Error, OfficialVars>({
    // Every caller toasts the cause itself.
    meta: { silentError: true },
    mutationFn: async ({ slug, isOfficial }) => {
      if (demoMode) return;
      await setThreadOfficial(slug, isOfficial);
    },
    onSuccess: () => {
      if (demoMode) return;
      invalidateThread(queryClient);
      void queryClient.invalidateQueries(THREADS_KEY);
    },
  });

  return {
    setOfficial: (
      slug: string,
      isOfficial: boolean,
      options?: MutateOptions<void, Error, OfficialVars>,
    ) => mutation.mutate({ slug, isOfficial }, options),
    isPending: mutation.isPending,
  };
}

/** Mutation variables for the official-byline toggle. */
interface OfficialVars {
  slug: string;
  isOfficial: boolean;
}

/**
 * PATCH /forum/threads/:slug — author edits the thread title.
 *
 * Takes the thread's REAL backend slug straight from the view-model (every live
 * `Thread` carries it — see `threadToCard`), the same way `useLockThread` and
 * `usePinThread` do. It used to resolve the slug from a module-level registry
 * keyed by a hash of the numeric view-model id, populated as a side effect of
 * the list render: any caller whose id had not been mapped yet (an optimistic
 * just-published card, a deep-linked page rendered before the list ran, a hash
 * collision) silently got a no-op that still reported success. A missing slug
 * now THROWS, so the caller's `onError` runs instead of a false "Saved".
 */
export function useEditThreadTitle(slug: string | undefined) {
  const { demoMode } = useDemoMode();
  const queryClient = useQueryClient();
  return useMutation<void, Error, { title: string }>({
    // Every caller toasts the cause itself.
    meta: { silentError: true },
    mutationFn: async ({ title }) => {
      if (demoMode) return;
      if (!slug) throw new Error("Cannot edit a thread title without its slug");
      await editThreadTitle(slug, title);
    },
    onSuccess: () => {
      if (demoMode) return;
      invalidateThread(queryClient);
    },
  });
}

/**
 * Follow / unfollow a thread (SOC-13).
 *
 * Consumer interface:
 * ```ts
 * const { setFollowing, isPending } = useFollowThread();
 * setFollowing(slug, true);   // POST /forum/threads/:slug/follow
 * ```
 * On success it invalidates the thread meta (so the button re-reads
 * `isSubscribed`) and the thread list. DEMO is a no-op: the thread page keeps
 * its own local follow state, exactly as it does for the OP vote.
 */
export function useFollowThread() {
  const { demoMode } = useDemoMode();
  const queryClient = useQueryClient();

  const mutation = useMutation<void, Error, FollowVars>({
    // Every caller toasts the cause itself.
    meta: { silentError: true },
    mutationFn: async ({ slug, isFollowing }) => {
      if (demoMode) return;
      if (isFollowing) await followThread(slug);
      else await unfollowThread(slug);
    },
    onSuccess: () => {
      if (demoMode) return;
      invalidateThread(queryClient);
      void queryClient.invalidateQueries(THREADS_KEY);
    },
  });

  return {
    setFollowing: (
      slug: string,
      isFollowing: boolean,
      options?: MutateOptions<void, Error, FollowVars>,
    ) => mutation.mutate({ slug, isFollowing }, options),
    isPending: mutation.isPending,
  };
}

/**
 * Cast a ballot on a thread's poll (POST /forum/threads/:slug/poll/vote).
 *
 * Consumer interface:
 * ```ts
 * const { castVote, isPending } = useVotePoll();
 * castVote(slug, [optionId], { onSuccess: (poll) => …, onError: … });
 * ```
 * `optionIds` is the voter's COMPLETE selection, so re-voting replaces the
 * previous one and sending the same array twice changes nothing.
 *
 * The response IS the poll with its counts released, so it is handed back to
 * the caller rather than discarded: that answer is the very first time most
 * members see a tally, and waiting for a refetch to redraw the bars would
 * leave the poll sitting in its "no counts yet" state for a beat after the
 * voter had answered. The thread meta is invalidated as well, so the poll the
 * cache holds catches up with the one on screen.
 *
 * `silentError` because the poll card owns this write's error UI: a closed
 * poll (403) is a different sentence from a network failure, and the card says
 * which while leaving the options exactly as the member left them.
 *
 * DEMO is a no-op here and resolves to `undefined`; `useThreadPoll` overlays
 * the prototype's own ballot on the mock thread, the same shape the OP vote
 * and the follow toggle already use.
 */
export function useVotePoll() {
  const { demoMode } = useDemoMode();
  const queryClient = useQueryClient();

  const mutation = useMutation<ForumPollView | undefined, Error, PollVoteVars>({
    meta: { silentError: true },
    mutationFn: async ({ slug, optionIds }) => {
      if (demoMode) return undefined;
      return votePoll(slug, optionIds);
    },
    onSuccess: () => {
      if (demoMode) return;
      invalidateThread(queryClient);
    },
  });

  return {
    castVote: (
      slug: string,
      optionIds: string[],
      options?: MutateOptions<ForumPollView | undefined, Error, PollVoteVars>,
    ) => mutation.mutate({ slug, optionIds }, options),
    isPending: mutation.isPending,
  };
}

/** Mutation variables for a poll ballot. `optionIds` is the whole selection. */
interface PollVoteVars {
  slug: string;
  optionIds: string[];
}

/** Mutation variables for the follow toggle. */
interface FollowVars {
  slug: string;
  isFollowing: boolean;
}

/**
 * Mark a reply as the thread's accepted answer, or clear the mark (SOC-13).
 *
 * Consumer interface:
 * ```ts
 * const { setAccepted, isPending } = useAcceptAnswer();
 * setAccepted(slug, postId);  // mark      setAccepted(slug, null);  // clear
 * ```
 * Invalidating the POSTS as well as the meta is the point, not an extra: the
 * accepted answer changes the server-side ORDER of the replies (it is hoisted
 * to the top of the first page), so a stale posts cache would leave it sitting
 * where it was. DEMO is a no-op.
 */
export function useAcceptAnswer() {
  const { demoMode } = useDemoMode();
  const queryClient = useQueryClient();

  const mutation = useMutation<void, Error, AcceptVars>({
    // Every caller toasts the cause itself.
    meta: { silentError: true },
    mutationFn: async ({ slug, postId }) => {
      if (demoMode) return;
      await setAcceptedAnswer(slug, postId);
    },
    onSuccess: () => {
      if (demoMode) return;
      invalidateThread(queryClient);
      void queryClient.invalidateQueries(THREADS_KEY);
    },
  });

  return {
    setAccepted: (
      slug: string,
      postId: string | null,
      options?: MutateOptions<void, Error, AcceptVars>,
    ) => mutation.mutate({ slug, postId }, options),
    isPending: mutation.isPending,
  };
}

/** Mutation variables for the accepted-answer toggle. `postId: null` clears. */
interface AcceptVars {
  slug: string;
  postId: string | null;
}

/**
 * PATCH /forum/threads/:slug — replace the thread's tag set (SOC-13).
 *
 * The endpoint has accepted a `tags` field since the forum shipped and nothing
 * ever sent it, so a thread's tags were frozen at the moment it was composed.
 * Accepted from the author or a moderator; the author-only title edit stays in
 * `useEditThreadTitle`. A missing slug THROWS rather than reporting a silent
 * success, same as that hook.
 */
export function useEditThreadTags(slug: string | undefined) {
  const { demoMode } = useDemoMode();
  const queryClient = useQueryClient();
  return useMutation<void, Error, { tags: string[] }>({
    // Every caller toasts the cause itself.
    meta: { silentError: true },
    mutationFn: async ({ tags }) => {
      if (demoMode) return;
      if (!slug) throw new Error("Cannot edit thread tags without its slug");
      await editThreadTags(slug, tags);
    },
    onSuccess: () => {
      if (demoMode) return;
      invalidateThread(queryClient);
      void queryClient.invalidateQueries(THREADS_KEY);
    },
  });
}

/**
 * PATCH /forum/threads/:slug, moving a thread to another category (PRD-163).
 *
 * A thread's category was fixed at creation: neither the author nor a
 * moderator could refile a mis-filed one, and members browse the forum BY
 * category from the sidebar, so a trans-health question left under "General"
 * was invisible to exactly the people looking for it.
 *
 * The server owns the permission (author inside 24 hours, moderator any time);
 * `canMoveThreadCategory` keeps the affordance off rows where it would 403.
 * A missing slug THROWS rather than reporting a silent success, matching
 * `useEditThreadTitle`/`useEditThreadTags`.
 *
 * On success it invalidates the thread list, the pinned bucket and the
 * per-category COUNTS: the sidebar tallies are computed from this column, so
 * leaving them stale showed the thread under its new heading while both
 * numbers still described the old filing.
 */
export function useMoveThreadCategory() {
  const { demoMode } = useDemoMode();
  const queryClient = useQueryClient();
  return useMutation<void, Error, { slug: string; category: string }>({
    // Every caller toasts the cause itself.
    meta: { silentError: true },
    mutationFn: async ({ slug, category }) => {
      if (demoMode) return;
      if (!slug) throw new Error("Cannot move a thread without its slug");
      await moveThreadCategory(slug, category);
    },
    onSuccess: () => {
      if (demoMode) return;
      invalidateThread(queryClient);
      void queryClient.invalidateQueries(THREADS_KEY);
      void queryClient.invalidateQueries({
        queryKey: ["forum-pinned-threads"],
      });
      void queryClient.invalidateQueries({
        queryKey: ["forum-thread-counts"],
      });
    },
  });
}

/**
 * POST /forum/threads/:slug/read — record that the member has seen this thread
 * as it stands, which is what clears its unread badge (PRD-170).
 *
 * READING IS NOT FOLLOWING. This is a different route from
 * `POST /forum/threads/:slug/follow` and writes a different field, so opening a
 * thread signs nobody up for a notification per reply; `isSubscribed` never
 * moves. Fire it AFTER the page has rendered: `GET /forum/threads/:slug`
 * deliberately answers with the count from BEFORE the stamp, which is what lets
 * the very visit that clears the badge still show where the member left off.
 *
 * Only the thread LIST (and the sticky bucket) is invalidated on success. This
 * thread's own meta is deliberately left alone: refetching it here would
 * replace the "you left off 7 replies ago" the page is currently showing with a
 * fresh zero, mid-read. Both list queries are inactive while the member is on
 * the thread page, so they simply refetch when they next mount — which is the
 * moment the cleared badge matters.
 *
 * `upTo` is the createdAt of the newest post the member actually had loaded
 * (PRD-409), so a stamp covers what was on screen and nothing past it. The
 * server clamps it to now and keeps the watermark from moving backward.
 *
 * `markRead` is `mutation.mutate`, which react-query keeps referentially
 * stable, so it can sit in an effect's dependency list without re-firing.
 */
export function useMarkThreadRead() {
  const { demoMode } = useDemoMode();
  const queryClient = useQueryClient();
  const mutation = useMutation<void, Error, { slug: string; upTo?: string }>({
    mutationFn: async ({ slug, upTo }) => {
      // Demo has no watermark to stamp; the mock threads carry no unread count
      // in the first place, so there is nothing to clear.
      if (demoMode || !slug) return;
      await markThreadRead(slug, upTo);
    },
    onSuccess: () => {
      if (demoMode) return;
      void queryClient.invalidateQueries(THREADS_KEY);
      void queryClient.invalidateQueries({
        queryKey: ["forum-pinned-threads"],
      });
    },
    // A watermark that fails to stamp is not worth a toast or a retry: the
    // badge simply stands until the next visit.
  });
  return { markRead: mutation.mutate };
}

/**
 * DELETE /forum/threads/:slug, withdrawing a WHOLE thread (PRD-160).
 *
 * `useDeletePost` tombstones ONE post. Used on an opening post that blanked the
 * body and left the thread standing: its title, its row on /forum and its card
 * in the home feed all kept their live link, and there was no thread-level
 * delete at all. This is that missing action.
 *
 * Everything the withdrawn thread was counted or listed in has to be refetched,
 * or the row it just left stays on screen until a stale time lapses: the list,
 * the pinned bucket, the sidebar counts, this thread's own page queries, and
 * the home feed, which carries forum threads as cards of its own.
 */
export function useDeleteThread() {
  const { demoMode } = useDemoMode();
  const queryClient = useQueryClient();
  return useMutation<void, Error, { slug: string }>({
    // Every caller toasts the cause itself.
    meta: { silentError: true },
    mutationFn: async ({ slug }) => {
      if (demoMode) return;
      if (!slug) throw new Error("Cannot delete a thread without its slug");
      await deleteThread(slug);
    },
    onSuccess: () => {
      if (demoMode) return;
      invalidateThread(queryClient);
      void queryClient.invalidateQueries(THREADS_KEY);
      void queryClient.invalidateQueries({
        queryKey: ["forum-pinned-threads"],
      });
      void queryClient.invalidateQueries({
        queryKey: ["forum-thread-counts"],
      });
      void queryClient.invalidateQueries({ queryKey: ["feed"] });
    },
  });
}

/**
 * DELETE /forum/threads/:slug/co-author: the credited co-author takes their own
 * name off a thread (PRD-408).
 *
 * On success the thread meta refetches (the byline drops the second name and
 * `viewerIsCoAuthor` goes false, which hides the control) and so does the
 * thread list, whose cards carry the co-author too. DEMO is a no-op: demo
 * threads never set `viewerIsCoAuthor`, so the control never renders there.
 */
export function useRemoveCoAuthorCredit() {
  const { demoMode } = useDemoMode();
  const queryClient = useQueryClient();
  return useMutation<void, Error, { slug: string }>({
    // Its caller toasts the cause itself.
    meta: { silentError: true },
    mutationFn: async ({ slug }) => {
      if (demoMode) return;
      await removeThreadCoAuthor(slug);
    },
    onSuccess: () => {
      if (demoMode) return;
      void queryClient.invalidateQueries({ queryKey: ["forum-thread-meta"] });
      void queryClient.invalidateQueries(THREADS_KEY);
    },
  });
}
