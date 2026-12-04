import { apiErrorCode } from "../../../shared/api/causeErrorKey";
import { useToast } from "../../../shared/components/feedback/useToast";
import type { Paginated } from "../../../shared/contracts/contracts";
import { useTranslation } from "../../../shared/i18n/useTranslation";
import { adminQueue, cursorDataPage } from "../queue/adminQueue";
import {
  getForumReviewQueue,
  isForumReviewConflict,
  reviewForumThread,
  type AdminForumReviewThread,
  type ForumReviewDecision,
} from "./adminForumReview.api";

/** The backend's code for an approval refused because the thread's community
 *  is archived (ENG-764). Declining stays open, so the row stays in the queue. */
const FORUM_COMMUNITY_ARCHIVED_CODE = "FORUM_COMMUNITY_ARCHIVED";

/** Prefix for the queue query; the full key also carries `demoMode`. */
const FORUM_REVIEW_QUERY_KEY = "admin-forum-review";

/** The triage console's prefix (`useAdminQueues`), so its forum row count
 *  drops as soon as a decision lands. */
const ADMIN_QUEUES_QUERY_KEY = "admin-queues";

/** The review queue has one tab, so its key holds no filter values. */
type ForumReviewQueueFilter = Record<string, never>;

/**
 * The threads waiting on a moderator, newest first, one cursor page at a
 * time, keyed `["admin-forum-review", demoMode]` and identified by slug.
 *
 * Demo mode serves the colocated fixture as a single page and never touches the
 * network: the route is staff-only and the fixture is invented. The cached copy
 * is demo mode's local state, so it never goes stale, and a decision removes its
 * row from that cache (see `useReviewForumThread`).
 */
export const forumReviewQueue = adminQueue<
  AdminForumReviewThread,
  ForumReviewQueueFilter,
  Paginated<AdminForumReviewThread>,
  string | undefined
>({
  keyPrefix: FORUM_REVIEW_QUERY_KEY,
  filterFields: [],
  pageShape: cursorDataPage<AdminForumReviewThread>(),
  rowId: (thread) => thread.slug,
  fetchPage: ({ pageParam }) => getForumReviewQueue(pageParam),
  demoRows: async () =>
    (await import("../adminForumReview.data")).ADMIN_FORUM_REVIEW_THREADS,
  staleTimeInDemo: Infinity,
});

/** The forum review queue, every cursor page loaded so far. */
export function useAdminForumReview() {
  const { query, rows } = forumReviewQueue.useList({});
  return { ...query, threads: rows };
}

export interface ReviewForumThreadVariables {
  slug: string;
  decision: ForumReviewDecision;
  /** Optional word to the author; trimmed and capped by the API call. */
  note?: string;
}

/**
 * Approve or reject one queued thread, with the toast for each outcome.
 *
 * The row leaves the cache by its slug only once the decision succeeds, in
 * both modes, and the success toast follows. A 409 means another moderator
 * decided first: it gets its own toast, and the live settle refetches the
 * queue so the stale row disappears. An approval in an archived community
 * gets a toast that says declining still works. Live mode also refreshes the
 * triage console's counts.
 */
export function useReviewForumThread() {
  const { showToast } = useToast();
  const { t } = useTranslation();

  const mutation = forumReviewQueue.useDecision<
    ReviewForumThreadVariables,
    ForumReviewDecision
  >({
    demoResult: ({ decision }) => decision,
    live: async ({ slug, decision, note }) => {
      await reviewForumThread(slug, decision, note);
      return decision;
    },
    logLabel: "admin.forumReview.decide",
    logContext: ({ slug, decision }) => ({ slug, decision }),
    rowChange: {
      kind: "resultRemoval",
      rowId: (_decision, { slug }) => slug,
    },
    onSuccess: (decision) => {
      showToast(
        t(
          decision === "approve"
            ? "admin:adminForumReview.toast.approved"
            : "admin:adminForumReview.toast.rejected",
        ),
        "success",
      );
    },
    onError: (error) => {
      showToast(t(reviewErrorKey(error)), "error");
    },
    alsoInvalidate: () => [[ADMIN_QUEUES_QUERY_KEY]],
  });

  return { review: mutation.mutate, isPending: mutation.isPending };
}

/** The toast line for a failed decision: someone decided first, the
 *  community is archived, or the generic retry line. */
function reviewErrorKey(error: unknown): string {
  if (isForumReviewConflict(error)) {
    return "admin:adminForumReview.toast.conflict";
  }
  if (apiErrorCode(error) === FORUM_COMMUNITY_ARCHIVED_CODE) {
    return "admin:adminForumReview.toast.communityArchived";
  }
  return "admin:adminForumReview.toast.error";
}
