import { ApiError, apiGet } from "../../../../shared/api/client";
import { toItemsPage, type ItemsPage } from "../../../../shared/api/pagination";
import type { Paginated } from "../../../../shared/api/refs";
import type { Post } from "../../community.model";
import { getLiving } from "../../livingCommunities.data";
import {
  createPost as requestCreatePost,
  deleteCommunityPost as requestDeleteCommunityPost,
  deleteCommunityReply as requestDeleteCommunityReply,
  editCommunityReply as requestEditCommunityReply,
  getCommunityPost,
  getCommunityPostHistory,
  getCommunityPosts,
  getCommunityPulse,
  getCommunityReplyHistory,
  getPostReplies,
  reactToPost as requestReactToPost,
  replyToPost as requestReplyToPost,
  restoreCommunityPost as requestRestoreCommunityPost,
  restoreCommunityReply as requestRestoreCommunityReply,
  unreactToPost as requestUnreactToPost,
  updatePost as requestUpdatePost,
  type CommunityPostDTO,
  type CommunityPostHistoryResponse,
  type CommunityPulseDTO,
  type CommunityReplyDTO,
  type CommunityReplyHistoryResponse,
  type CommunityTakedownInput,
  type CreatePostDto,
  type ReactionKey,
  type UpdatePostDto,
} from "../communities.api";
import {
  getCommunityUpcomingGatherings,
  type CommunityUpcomingGatheringsDTO,
} from "../communityUpcomingGatherings.api";
import type { CommunitySourceEnv } from "../communitySource";

/**
 * One page of a community's posts as the server sends it. The pages stay raw
 * DTOs in the cache and the hook maps them in render, so the adapter's
 * translated fallbacks follow a language switch with no refetch.
 */
export interface CommunityPostsPage {
  items: CommunityPostDTO[];
  total: number;
  page: number;
}

/** The demo Pulse board, already split: the pinned announcements and the
 *  running feed with this session's shared posts on top. */
export interface CommunityPostsSnapshot {
  pinned: Post[];
  pulse: Post[];
}

/**
 * One post as the port answers it. Live keeps the raw DTO (`dto`), which the
 * hook maps in render; demo answers the fixture view model (`post`). Either
 * is null when the post is missing or withheld from this viewer.
 */
export type CommunityPostAnswer =
  | { readonly dto: CommunityPostDTO | null; readonly post?: undefined }
  | { readonly post: Post | null; readonly dto?: undefined };

/** The posts slice of the communities port: the Pulse feed and its search,
 *  one post, its replies and edit histories, the pulse sidebar, the
 *  upcoming events lane, and every post and reply write. */
export interface CommunityPostsPort {
  /** One page of the Pulse feed (GET /communities/:slug/posts?page=). Demo
   *  never reaches it (the snapshot answers) and resolves an empty page. */
  readonly readPostsPage: (
    slug: string,
    page: number,
  ) => Promise<CommunityPostsPage>;
  /**
   * The whole Pulse board answered in render, or undefined when the adapter
   * pages it from the server (live). Demo answers every slug, an unknown one
   * as an empty board, and returns the same object for the same slug for as
   * long as the adapter lives.
   */
  readonly postsSnapshot: (
    slug: string | undefined,
  ) => CommunityPostsSnapshot | undefined;
  /** One page of a server side search over the whole post history
   *  (`q` applied in the query, so `total` counts matches). Demo resolves an
   *  empty page. */
  readonly searchPostsPage: (
    slug: string,
    searchTerm: string,
    page: number,
  ) => Promise<CommunityPostsPage>;
  /** Every match answered in render, or undefined when the server searches
   *  (live). Demo has no server search and answers no matches. */
  readonly postSearchSnapshot: (
    slug: string | undefined,
    trimmedTerm: string,
  ) => Post[] | undefined;
  /** One post for its permalink page. Live resolves a 404 into a null DTO and
   *  rejects on any other failure. Demo resolves the snapshot. */
  readonly readPost: (
    slug: string,
    postId: string,
  ) => Promise<CommunityPostAnswer>;
  /** One post answered in render, or undefined when the adapter fetches it
   *  (live). Demo reads the flagship fixture's pinned and running posts. */
  readonly postSnapshot: (
    slug: string | undefined,
    postId: string | undefined,
  ) => CommunityPostAnswer | undefined;
  /** One page of the replies past a post's embedded preview. Demo resolves
   *  an empty page. */
  readonly readPostRepliesPage: (
    slug: string,
    postId: string,
    page: number,
  ) => Promise<ItemsPage<CommunityReplyDTO>>;
  /** The replies past the preview answered in render, or undefined when the
   *  adapter loads them on demand (live). Demo answers none: a fixture post
   *  embeds every reply it has. */
  readonly postRepliesSnapshot: (
    slug: string,
    postId: string | undefined,
  ) => CommunityReplyDTO[] | undefined;
  /** A post body's revisions. Demo resolves the snapshot. */
  readonly readPostHistory: (
    slug: string,
    postId: string,
  ) => Promise<CommunityPostHistoryResponse>;
  /** The revisions answered in render, or undefined when the adapter fetches
   *  them (live). Demo keeps no revisions and answers an empty timeline. */
  readonly postHistorySnapshot: (
    slug: string,
    postId: string | undefined,
  ) => CommunityPostHistoryResponse | undefined;
  /** A reply's revisions. Demo resolves the snapshot. */
  readonly readReplyHistory: (
    slug: string,
    postId: string,
    replyId: string,
  ) => Promise<CommunityReplyHistoryResponse>;
  /** The reply revisions answered in render, or undefined when the adapter
   *  fetches them (live). Demo answers an empty timeline. */
  readonly replyHistorySnapshot: (
    slug: string,
    postId: string | undefined,
    replyId: string | undefined,
  ) => CommunityReplyHistoryResponse | undefined;
  /** The community's pulse: upcoming events, recent threads and open
   *  opportunities filed to it. Live always resolves the DTO; demo resolves
   *  the snapshot. */
  readonly readPulse: (slug: string) => Promise<CommunityPulseDTO | null>;
  /** The pulse answered in render, or undefined when the adapter fetches it
   *  (live). Null means the adapter keeps no pulse for the community: demo
   *  has no registry of things filed to a community, and the hook shows its
   *  empty pulse. */
  readonly pulseSnapshot: (
    slug: string | undefined,
  ) => CommunityPulseDTO | null | undefined;
  /** One page of the events a prospective member may see. Demo resolves an
   *  empty last page. */
  readonly readUpcomingGatheringsPage: (
    slug: string,
    page: number,
  ) => Promise<CommunityUpcomingGatheringsDTO>;
  /** Null when the adapter keeps no upcoming events lane (demo, which keeps
   *  reading the fixture events), undefined when it pages the lane from the
   *  server (live). */
  readonly upcomingGatheringsSnapshot: (
    slug: string | undefined,
  ) => null | undefined;

  /** Shares a Pulse post. Demo resolves with no request, and the composer
   *  keeps its optimistic post. */
  readonly createPost: (slug: string, dto: CreatePostDto) => Promise<void>;
  /** Edits a post body or its pin. */
  readonly updatePost: (
    slug: string,
    postId: string,
    dto: UpdatePostDto,
  ) => Promise<void>;
  readonly reactToPost: (
    slug: string,
    postId: string,
    reactionKey: ReactionKey,
  ) => Promise<void>;
  readonly unreactToPost: (
    slug: string,
    postId: string,
    reactionKey: ReactionKey,
  ) => Promise<void>;
  /** Replies to a post. Live answers the stored reply so the thread keeps the
   *  author's own reply on screen past the preview window; demo answers null. */
  readonly replyToPost: (
    slug: string,
    postId: string,
    text: string,
  ) => Promise<CommunityReplyDTO | null>;
  /** Soft deletes a post. `takedown` travels only with a moderator's removal
   *  of somebody else's post. */
  readonly deleteCommunityPost: (
    slug: string,
    postId: string,
    takedown?: CommunityTakedownInput,
  ) => Promise<void>;
  readonly restoreCommunityPost: (
    slug: string,
    postId: string,
  ) => Promise<void>;
  readonly editCommunityReply: (
    slug: string,
    postId: string,
    replyId: string,
    text: string,
  ) => Promise<void>;
  /** Soft deletes a reply, with the same optional moderator `takedown`. */
  readonly deleteCommunityReply: (
    slug: string,
    postId: string,
    replyId: string,
    takedown?: CommunityTakedownInput,
  ) => Promise<void>;
  readonly restoreCommunityReply: (
    slug: string,
    postId: string,
    replyId: string,
  ) => Promise<void>;
}

/**
 * `GET /communities/:slug/posts` with an optional `q`. A local call: the
 * shared `getCommunityPosts` predates the search parameter and only builds
 * `page`. Same response envelope, normalized through `toItemsPage` so a bare
 * array answer still becomes one full page.
 */
async function fetchCommunityPostsPage(
  slug: string,
  page: number,
  searchTerm: string,
): Promise<ItemsPage<CommunityPostDTO>> {
  const params = new URLSearchParams();
  if (page) params.set("page", String(page));
  if (searchTerm) params.set("q", searchTerm);
  const query = params.toString();
  const response = await apiGet<
    CommunityPostDTO[] | Paginated<CommunityPostDTO>
  >(`/communities/${slug}/posts${query ? `?${query}` : ""}`);
  return toItemsPage(response);
}

/** Live adapter: each read and write calls its communities endpoint. */
export function httpCommunityPosts(
  _env: CommunitySourceEnv,
): CommunityPostsPort {
  return {
    readPostsPage: async (slug, page) => {
      const response = await getCommunityPosts(slug, page);
      return {
        items: response.items,
        total: response.total,
        page: response.page,
      };
    },
    postsSnapshot: () => undefined,
    searchPostsPage: async (slug, searchTerm, page) => {
      const response = await fetchCommunityPostsPage(slug, page, searchTerm);
      return {
        items: response.items,
        total: response.total,
        page: response.page,
      };
    },
    postSearchSnapshot: () => undefined,
    readPost: async (slug, postId) => {
      try {
        return { dto: await getCommunityPost(slug, postId) };
      } catch (caughtError) {
        // The backend answers a missing post and one behind a wall with the
        // same 404, so both read as not found.
        if (caughtError instanceof ApiError && caughtError.status === 404) {
          return { dto: null };
        }
        throw caughtError;
      }
    },
    postSnapshot: () => undefined,
    readPostRepliesPage: (slug, postId, page) =>
      getPostReplies(slug, postId, page),
    postRepliesSnapshot: () => undefined,
    readPostHistory: (slug, postId) => getCommunityPostHistory(slug, postId),
    postHistorySnapshot: () => undefined,
    readReplyHistory: (slug, postId, replyId) =>
      getCommunityReplyHistory(slug, postId, replyId),
    replyHistorySnapshot: () => undefined,
    readPulse: (slug) => getCommunityPulse(slug),
    pulseSnapshot: () => undefined,
    readUpcomingGatheringsPage: (slug, page) =>
      getCommunityUpcomingGatherings(slug, page),
    upcomingGatheringsSnapshot: () => undefined,

    createPost: async (slug, dto) => {
      await requestCreatePost(slug, dto);
    },
    updatePost: async (slug, postId, dto) => {
      await requestUpdatePost(slug, postId, dto);
    },
    reactToPost: async (slug, postId, reactionKey) => {
      await requestReactToPost(slug, postId, reactionKey);
    },
    unreactToPost: async (slug, postId, reactionKey) => {
      await requestUnreactToPost(slug, postId, reactionKey);
    },
    replyToPost: (slug, postId, text) => requestReplyToPost(slug, postId, text),
    deleteCommunityPost: async (slug, postId, takedown) => {
      await requestDeleteCommunityPost(slug, postId, takedown);
    },
    restoreCommunityPost: async (slug, postId) => {
      await requestRestoreCommunityPost(slug, postId);
    },
    editCommunityReply: async (slug, postId, replyId, text) => {
      await requestEditCommunityReply(slug, postId, replyId, text);
    },
    deleteCommunityReply: async (slug, postId, replyId, takedown) => {
      await requestDeleteCommunityReply(slug, postId, replyId, takedown);
    },
    restoreCommunityReply: async (slug, postId, replyId) => {
      await requestRestoreCommunityReply(slug, postId, replyId);
    },
  };
}

/** Demo has no server search, so every term answers this one empty list. */
const NO_SEARCH_MATCHES: Post[] = [];

/** A fixture post embeds every reply it has, so nothing lies past it. */
const NO_EXTRA_REPLIES: CommunityReplyDTO[] = [];

/** Demo keeps no revision store: the history modal shows an empty timeline. */
const NO_POST_REVISIONS: CommunityPostHistoryResponse = { revisions: [] };
const NO_REPLY_REVISIONS: CommunityReplyHistoryResponse = { revisions: [] };

/** The Pulse board a slug with no fixture shows. */
const EMPTY_BOARD: CommunityPostsSnapshot = { pinned: [], pulse: [] };

/**
 * The demo Pulse board for one slug: the flagship fixture's pinned
 * announcements, and its running feed with this session's "Share to a
 * community" posts on top (see `demoSharedPosts`).
 */
function assembleDemoBoard(
  env: CommunitySourceEnv,
  slug: string | undefined,
): CommunityPostsSnapshot {
  const living = getLiving(slug);
  const sharedPosts = slug ? env.session.sharedPostsBySlug[slug] : undefined;
  if (!living && !sharedPosts?.length) return EMPTY_BOARD;
  const mockPulse = living?.pulse ?? [];
  return {
    pinned: living?.pinned ?? [],
    pulse:
      sharedPosts && sharedPosts.length > 0
        ? [...sharedPosts, ...mockPulse]
        : mockPulse,
  };
}

/** The demo permalink post: the flagship fixture's own pinned and running
 *  posts, with no session shares. */
function findDemoPost(
  slug: string | undefined,
  postId: string | undefined,
): Post | null {
  if (!slug || !postId) return null;
  const living = getLiving(slug);
  if (!living) return null;
  return (
    [...living.pinned, ...living.pulse].find(
      (candidate) => candidate.id === postId,
    ) ?? null
  );
}

/**
 * Demo adapter: every read answers synchronously from the fixtures and the
 * session's shared posts, and every write resolves with no request so the
 * thread keeps its optimistic state. Boards and posts are memoised per
 * adapter instance, and the seam builds a new adapter whenever a session
 * store changes, so a render reads a stable object until the data moves.
 */
export function demoCommunityPosts(
  env: CommunitySourceEnv,
): CommunityPostsPort {
  const boardsBySlug = new Map<string | undefined, CommunityPostsSnapshot>();
  const postsByKey = new Map<string, CommunityPostAnswer>();

  function postsSnapshot(slug: string | undefined): CommunityPostsSnapshot {
    const cachedBoard = boardsBySlug.get(slug);
    if (cachedBoard) return cachedBoard;
    const board = assembleDemoBoard(env, slug);
    boardsBySlug.set(slug, board);
    return board;
  }

  function postSnapshot(
    slug: string | undefined,
    postId: string | undefined,
  ): CommunityPostAnswer {
    const postKey = JSON.stringify([slug ?? null, postId ?? null]);
    const cachedAnswer = postsByKey.get(postKey);
    if (cachedAnswer) return cachedAnswer;
    const answer: CommunityPostAnswer = { post: findDemoPost(slug, postId) };
    postsByKey.set(postKey, answer);
    return answer;
  }

  return {
    readPostsPage: (_slug, page) =>
      Promise.resolve({ items: [], total: 0, page }),
    postsSnapshot,
    searchPostsPage: (_slug, _searchTerm, page) =>
      Promise.resolve({ items: [], total: 0, page }),
    postSearchSnapshot: () => NO_SEARCH_MATCHES,
    readPost: (slug, postId) => Promise.resolve(postSnapshot(slug, postId)),
    postSnapshot,
    readPostRepliesPage: (_slug, _postId, page) =>
      Promise.resolve({ items: [], total: 0, page, pageSize: 0 }),
    postRepliesSnapshot: () => NO_EXTRA_REPLIES,
    readPostHistory: () => Promise.resolve(NO_POST_REVISIONS),
    postHistorySnapshot: () => NO_POST_REVISIONS,
    readReplyHistory: () => Promise.resolve(NO_REPLY_REVISIONS),
    replyHistorySnapshot: () => NO_REPLY_REVISIONS,
    readPulse: () => Promise.resolve(null),
    pulseSnapshot: () => null,
    readUpcomingGatheringsPage: (_slug, page) =>
      Promise.resolve({ items: [], page, hasMore: false }),
    upcomingGatheringsSnapshot: () => null,

    createPost: () => Promise.resolve(),
    updatePost: () => Promise.resolve(),
    reactToPost: () => Promise.resolve(),
    unreactToPost: () => Promise.resolve(),
    replyToPost: () => Promise.resolve(null),
    deleteCommunityPost: () => Promise.resolve(),
    restoreCommunityPost: () => Promise.resolve(),
    editCommunityReply: () => Promise.resolve(),
    deleteCommunityReply: () => Promise.resolve(),
    restoreCommunityReply: () => Promise.resolve(),
  };
}
