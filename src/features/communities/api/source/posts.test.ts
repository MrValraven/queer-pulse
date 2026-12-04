import { QueryClient } from "@tanstack/react-query";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { ApiError, apiGet } from "../../../../shared/api/client";
import type { TFunction } from "../../../../shared/i18n/types";
import type { Post } from "../../community.model";
import { getLiving } from "../../livingCommunities.data";
import {
  createPost,
  deleteCommunityPost,
  getCommunityPost,
  getCommunityPostHistory,
  getCommunityPosts,
  getCommunityPulse,
  getCommunityReplyHistory,
  getPostReplies,
  reactToPost,
  replyToPost,
  restoreCommunityReply,
  type CommunityPostDTO,
  type CommunityPulseDTO,
  type CommunityReplyDTO,
} from "../communities.api";
import type { CommunitySourceEnv } from "../communitySource";
import {
  getCommunityUpcomingGatherings,
  type CommunityUpcomingGatheringsDTO,
} from "../communityUpcomingGatherings.api";
import { demoCommunityPosts, httpCommunityPosts } from "./posts";

/**
 * The posts area of the communities port at its interface: what each adapter
 * answers for the cases the old demo and live branches of the Pulse hooks
 * covered (the feed with shared posts on top, the permalink post and its 404,
 * the replies past the preview, the edit histories, the pulse sidebar, the
 * upcoming events lane, and the post and reply writes).
 */

vi.mock("../communities.api", async (importOriginal) => ({
  ...(await importOriginal<typeof import("../communities.api")>()),
  getCommunityPosts: vi.fn(),
  getCommunityPost: vi.fn(),
  getPostReplies: vi.fn(),
  getCommunityPostHistory: vi.fn(),
  getCommunityReplyHistory: vi.fn(),
  getCommunityPulse: vi.fn(),
  createPost: vi.fn(),
  reactToPost: vi.fn(),
  replyToPost: vi.fn(),
  deleteCommunityPost: vi.fn(),
  restoreCommunityReply: vi.fn(),
}));

vi.mock("../communityUpcomingGatherings.api", async (importOriginal) => ({
  ...(await importOriginal<
    typeof import("../communityUpcomingGatherings.api")
  >()),
  getCommunityUpcomingGatherings: vi.fn(),
}));

vi.mock("../../../../shared/api/client", async (importOriginal) => ({
  ...(await importOriginal<typeof import("../../../../shared/api/client")>()),
  apiGet: vi.fn(),
}));

/** A flagship slug with pinned and running fixture posts. */
const FLAGSHIP_SLUG = "queer-runners";
const UNKNOWN_SLUG = "no-such-community";

const translateKey: TFunction = (key) => key;

function buildEnv(
  sharedPostsBySlug: Readonly<Record<string, readonly Post[]>> = {},
): CommunitySourceEnv {
  return {
    queryClient: new QueryClient(),
    t: translateKey,
    language: "en",
    session: {
      membership: null,
      edits: null,
      created: [],
      sharedPostsBySlug,
    },
  };
}

const POST_DTO: CommunityPostDTO = {
  id: "post-1",
  author: null,
  authorFlair: null,
  authorHasRecentGift: false,
  body: "Saturday long run, who is in",
  image: null,
  kind: "post",
  pinned: false,
  createdAt: "2026-12-01T09:00:00.000Z",
  editedAt: null,
  deleted: false,
  canEdit: false,
  canDelete: false,
  canRestore: false,
  canViewHistory: false,
  reactions: [],
  replies: [],
  replyCount: 0,
};

const REPLY_DTO: CommunityReplyDTO = {
  id: "reply-1",
  author: null,
  authorFlair: null,
  authorHasRecentGift: false,
  text: "count me in",
  createdAt: "2026-12-01T10:00:00.000Z",
  editedAt: null,
  deleted: false,
  canEdit: false,
  canDelete: false,
  canRestore: false,
  canViewHistory: false,
};

const PULSE_DTO: CommunityPulseDTO = {
  upcomingEvents: [],
  recentThreads: [],
  openOpportunities: [],
};

const UPCOMING_PAGE: CommunityUpcomingGatheringsDTO = {
  items: [],
  page: 1,
  hasMore: false,
};

describe("httpCommunityPosts", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("answers no snapshot for any read, so every hook takes the query", () => {
    const source = httpCommunityPosts(buildEnv());
    expect(source.postsSnapshot(FLAGSHIP_SLUG)).toBeUndefined();
    expect(source.postSearchSnapshot(FLAGSHIP_SLUG, "run")).toBeUndefined();
    expect(source.postSnapshot(FLAGSHIP_SLUG, "post-1")).toBeUndefined();
    expect(source.postRepliesSnapshot(FLAGSHIP_SLUG, "post-1")).toBeUndefined();
    expect(source.postHistorySnapshot(FLAGSHIP_SLUG, "post-1")).toBeUndefined();
    expect(
      source.replyHistorySnapshot(FLAGSHIP_SLUG, "post-1", "reply-1"),
    ).toBeUndefined();
    expect(source.pulseSnapshot(FLAGSHIP_SLUG)).toBeUndefined();
    expect(source.upcomingGatheringsSnapshot(FLAGSHIP_SLUG)).toBeUndefined();
  });

  it("reads one feed page and keeps its DTOs, total and page", async () => {
    vi.mocked(getCommunityPosts).mockResolvedValue({
      items: [POST_DTO],
      total: 21,
      page: 2,
      pageSize: 20,
    });
    const source = httpCommunityPosts(buildEnv());
    await expect(source.readPostsPage(FLAGSHIP_SLUG, 2)).resolves.toEqual({
      items: [POST_DTO],
      total: 21,
      page: 2,
    });
    expect(getCommunityPosts).toHaveBeenCalledWith(FLAGSHIP_SLUG, 2);
  });

  it("searches with the page and the term in the query string", async () => {
    vi.mocked(apiGet).mockResolvedValue({
      items: [POST_DTO],
      total: 1,
      page: 1,
      pageSize: 20,
    });
    const source = httpCommunityPosts(buildEnv());
    await expect(
      source.searchPostsPage(FLAGSHIP_SLUG, "long run", 1),
    ).resolves.toEqual({ items: [POST_DTO], total: 1, page: 1 });
    expect(apiGet).toHaveBeenCalledWith(
      `/communities/${FLAGSHIP_SLUG}/posts?page=1&q=long+run`,
    );
  });

  it("reads one post, a 404 as a null DTO, and rethrows anything else", async () => {
    const source = httpCommunityPosts(buildEnv());
    vi.mocked(getCommunityPost).mockResolvedValueOnce(POST_DTO);
    await expect(source.readPost(FLAGSHIP_SLUG, "post-1")).resolves.toEqual({
      dto: POST_DTO,
    });
    vi.mocked(getCommunityPost).mockRejectedValueOnce(
      new ApiError(404, "Not found"),
    );
    await expect(source.readPost(FLAGSHIP_SLUG, "post-1")).resolves.toEqual({
      dto: null,
    });
    const outage = new ApiError(500, "Server error");
    vi.mocked(getCommunityPost).mockRejectedValueOnce(outage);
    await expect(source.readPost(FLAGSHIP_SLUG, "post-1")).rejects.toBe(outage);
  });

  it("reads the replies past the preview, the histories, the pulse and the lane", async () => {
    vi.mocked(getPostReplies).mockResolvedValue({
      items: [REPLY_DTO],
      total: 6,
      page: 2,
      pageSize: 5,
    });
    vi.mocked(getCommunityPostHistory).mockResolvedValue({ revisions: [] });
    vi.mocked(getCommunityReplyHistory).mockResolvedValue({ revisions: [] });
    vi.mocked(getCommunityPulse).mockResolvedValue(PULSE_DTO);
    vi.mocked(getCommunityUpcomingGatherings).mockResolvedValue(UPCOMING_PAGE);
    const source = httpCommunityPosts(buildEnv());

    await expect(
      source.readPostRepliesPage(FLAGSHIP_SLUG, "post-1", 2),
    ).resolves.toEqual({ items: [REPLY_DTO], total: 6, page: 2, pageSize: 5 });
    expect(getPostReplies).toHaveBeenCalledWith(FLAGSHIP_SLUG, "post-1", 2);

    await source.readPostHistory(FLAGSHIP_SLUG, "post-1");
    expect(getCommunityPostHistory).toHaveBeenCalledWith(
      FLAGSHIP_SLUG,
      "post-1",
    );
    await source.readReplyHistory(FLAGSHIP_SLUG, "post-1", "reply-1");
    expect(getCommunityReplyHistory).toHaveBeenCalledWith(
      FLAGSHIP_SLUG,
      "post-1",
      "reply-1",
    );

    await expect(source.readPulse(FLAGSHIP_SLUG)).resolves.toBe(PULSE_DTO);
    await expect(
      source.readUpcomingGatheringsPage(FLAGSHIP_SLUG, 1),
    ).resolves.toBe(UPCOMING_PAGE);
    expect(getCommunityUpcomingGatherings).toHaveBeenCalledWith(
      FLAGSHIP_SLUG,
      1,
    );
  });

  it("sends each write to its endpoint and answers the stored reply", async () => {
    vi.mocked(createPost).mockResolvedValue(POST_DTO);
    vi.mocked(reactToPost).mockResolvedValue(POST_DTO);
    vi.mocked(replyToPost).mockResolvedValue(REPLY_DTO);
    vi.mocked(deleteCommunityPost).mockResolvedValue(POST_DTO);
    vi.mocked(restoreCommunityReply).mockResolvedValue(REPLY_DTO);
    const source = httpCommunityPosts(buildEnv());

    await expect(
      source.createPost(FLAGSHIP_SLUG, { body: "hello" }),
    ).resolves.toBeUndefined();
    expect(createPost).toHaveBeenCalledWith(FLAGSHIP_SLUG, { body: "hello" });

    await source.reactToPost(FLAGSHIP_SLUG, "post-1", "heart");
    expect(reactToPost).toHaveBeenCalledWith(FLAGSHIP_SLUG, "post-1", "heart");

    await expect(
      source.replyToPost(FLAGSHIP_SLUG, "post-1", "count me in"),
    ).resolves.toBe(REPLY_DTO);

    const takedown = { reason: "off topic", ruleIndex: 0 };
    await source.deleteCommunityPost(FLAGSHIP_SLUG, "post-1", takedown);
    expect(deleteCommunityPost).toHaveBeenCalledWith(
      FLAGSHIP_SLUG,
      "post-1",
      takedown,
    );

    await source.restoreCommunityReply(FLAGSHIP_SLUG, "post-1", "reply-1");
    expect(restoreCommunityReply).toHaveBeenCalledWith(
      FLAGSHIP_SLUG,
      "post-1",
      "reply-1",
    );
  });
});

describe("demoCommunityPosts", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  const living = getLiving(FLAGSHIP_SLUG)!;

  it("answers the flagship board: pinned posts and the running feed", () => {
    const source = demoCommunityPosts(buildEnv());
    const board = source.postsSnapshot(FLAGSHIP_SLUG);
    expect(board?.pinned).toBe(living.pinned);
    expect(board?.pulse).toBe(living.pulse);
  });

  it("puts this session's shared posts above the mock board", () => {
    const sharedPost: Post = { ...living.pulse[0]!, id: "shared-1" };
    const source = demoCommunityPosts(
      buildEnv({ [FLAGSHIP_SLUG]: [sharedPost] }),
    );
    const board = source.postsSnapshot(FLAGSHIP_SLUG);
    expect(board?.pulse).toEqual([sharedPost, ...living.pulse]);
    expect(board?.pinned).toBe(living.pinned);
  });

  it("answers an empty board for a slug with no fixture, or none", () => {
    const source = demoCommunityPosts(buildEnv());
    expect(source.postsSnapshot(UNKNOWN_SLUG)).toEqual({
      pinned: [],
      pulse: [],
    });
    expect(source.postsSnapshot(undefined)).toEqual({ pinned: [], pulse: [] });
  });

  it("returns the same board object for the same slug", () => {
    const source = demoCommunityPosts(buildEnv());
    expect(source.postsSnapshot(FLAGSHIP_SLUG)).toBe(
      source.postsSnapshot(FLAGSHIP_SLUG),
    );
  });

  it("finds a permalink post among the fixture's pinned and running posts", async () => {
    const source = demoCommunityPosts(buildEnv());
    const fixturePost = living.pulse[0]!;
    const answer = source.postSnapshot(FLAGSHIP_SLUG, fixturePost.id);
    expect(answer?.post).toBe(fixturePost);
    expect(source.postSnapshot(FLAGSHIP_SLUG, fixturePost.id)).toBe(answer);
    await expect(source.readPost(FLAGSHIP_SLUG, fixturePost.id)).resolves.toBe(
      answer,
    );
  });

  it("answers a null post for an unknown id, slug or a missing argument", () => {
    const source = demoCommunityPosts(buildEnv());
    expect(source.postSnapshot(FLAGSHIP_SLUG, "no-such-post")?.post).toBeNull();
    expect(source.postSnapshot(UNKNOWN_SLUG, "post-1")?.post).toBeNull();
    expect(source.postSnapshot(undefined, undefined)?.post).toBeNull();
  });

  it("answers no search matches, no extra replies and empty histories", () => {
    const source = demoCommunityPosts(buildEnv());
    expect(source.postSearchSnapshot(FLAGSHIP_SLUG, "run")).toEqual([]);
    expect(source.postRepliesSnapshot(FLAGSHIP_SLUG, "post-1")).toEqual([]);
    expect(source.postHistorySnapshot(FLAGSHIP_SLUG, "post-1")).toEqual({
      revisions: [],
    });
    expect(
      source.replyHistorySnapshot(FLAGSHIP_SLUG, "post-1", "reply-1"),
    ).toEqual({ revisions: [] });
  });

  it("keeps no pulse and no upcoming lane", () => {
    const source = demoCommunityPosts(buildEnv());
    expect(source.pulseSnapshot(FLAGSHIP_SLUG)).toBeNull();
    expect(source.upcomingGatheringsSnapshot(FLAGSHIP_SLUG)).toBeNull();
  });

  it("never touches the network, and resolves every write locally", async () => {
    const source = demoCommunityPosts(buildEnv());
    await expect(
      source.createPost(FLAGSHIP_SLUG, { body: "hello" }),
    ).resolves.toBeUndefined();
    await expect(
      source.replyToPost(FLAGSHIP_SLUG, "post-1", "count me in"),
    ).resolves.toBeNull();
    await expect(
      source.deleteCommunityPost(FLAGSHIP_SLUG, "post-1"),
    ).resolves.toBeUndefined();
    await expect(source.readPostsPage(FLAGSHIP_SLUG, 1)).resolves.toEqual({
      items: [],
      total: 0,
      page: 1,
    });
    expect(createPost).not.toHaveBeenCalled();
    expect(replyToPost).not.toHaveBeenCalled();
    expect(deleteCommunityPost).not.toHaveBeenCalled();
    expect(getCommunityPosts).not.toHaveBeenCalled();
    expect(apiGet).not.toHaveBeenCalled();
  });
});
