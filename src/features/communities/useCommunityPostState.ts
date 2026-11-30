import { useParams } from "react-router-dom";
import { useDemoMode } from "../../app/providers/DemoModeProvider";
import { useCommunityMembership } from "../../app/providers/useCommunityMembership";
import { useCommunity } from "./api/useCommunity";
import { useCommunityPost } from "./api/useCommunityPost";
import { useRoster } from "./api/useRoster";
import { usePulseTabActions } from "./usePulseTabActions";

/**
 * Everything the single-post permalink page needs: the community it belongs
 * to, the post itself, the viewer's standing,
 * and the same write handlers the Pulse timeline uses.
 *
 * A plain hook (returns no JSX), so the repo's 200-line-per-component limit
 * does not apply to it and `CommunityPostPage` stays layout only. It mirrors
 * `useCommunityDetailState`, which does the same job for the hub.
 *
 * Returns a discriminated status: `notFound` (the post is gone, or behind a
 * wall this viewer is not inside, which the backend answers identically),
 * `gated` (the community itself refused this viewer with its coded 403),
 * `error` (retryable), `loading`, or `ready`. `ready` carries the loaded
 * row's `kind`, which the page compares with the route's kind.
 */
export function useCommunityPostState() {
  const { slug, postId } = useParams();
  const { demoMode } = useDemoMode();
  const { isMember, roleIn } = useCommunityMembership();

  const {
    community,
    myRole,
    notFound: isCommunityNotFound,
    gated: isCommunityGated,
    isLoading: isCommunityLoading,
    isError: isCommunityError,
    refetch: refetchCommunity,
  } = useCommunity(slug);
  const postResult = useCommunityPost(slug, postId);
  const rosterResult = useRoster(slug);
  const actions = usePulseTabActions({
    slug: slug ?? "",
    roster: rosterResult.roster,
  });

  // The thread inside the post pages through the replies past the embedded
  // preview itself (`usePulseReplyThread`), so the permalink passes the post
  // through as is.
  const post = postResult.post;

  // The same gate the detail page honours: the page sends the viewer to the
  // directory's gate card for this slug. Checked first, because the post
  // read behind a gate answers 404 as well.
  if (isCommunityGated) return { status: "gated" as const, slug };
  if (isCommunityNotFound || postResult.notFound) {
    return { status: "notFound" as const, slug };
  }
  if (isCommunityError || postResult.isError) {
    return {
      status: "error" as const,
      slug,
      refetch: () => {
        refetchCommunity();
        postResult.refetch();
      },
    };
  }
  if (isCommunityLoading || postResult.isLoading || !community) {
    return { status: "loading" as const, slug };
  }
  if (!post) {
    // The community resolved but the post query has not produced a row and did
    // not 404 either. Treat it as still arriving rather than as missing.
    return { status: "loading" as const, slug };
  }

  // Membership: the session provider is the demo source of truth, live mode
  // reads the viewer's role off the community DTO. Identical to
  // `useCommunityDetailState`, so the permalink grants exactly what the
  // timeline grants and nothing more.
  const isJoined = demoMode ? (slug ? isMember(slug) : false) : myRole != null;
  const role = demoMode ? (slug ? roleIn(slug) : null) : myRole;

  return {
    status: "ready" as const,
    slug: slug ?? "",
    // A row with no kind (an older backend) reads as a community.
    kind: community.kind ?? "community",
    // The route's own post id, so a kind redirect keeps the exact permalink.
    postId: postId ?? "",
    community,
    post,
    isJoined,
    canModerate: role === "owner" || role === "mod",
    actions,
  };
}
