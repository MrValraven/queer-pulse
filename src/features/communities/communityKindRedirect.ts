import {
  communityDirectoryPath,
  communityHref,
  communityPostHref,
} from "../../app/routeMap";
import type { CommunityKind } from "./api/communities.api";
import { readCommunityKind } from "./communityKind";

export interface KindRedirectInput {
  /** The kind the route set: `community` under `/community/*`, `book_club`
   *  under `/book-club/*`. */
  routeKind: CommunityKind;
  /** The loaded row's kind. A missing kind reads as a community, so an older
   *  backend sends a `/book-club/` link back once and never loops. */
  loadedKind: CommunityKind | null | undefined;
  slug: string;
  /** Set on a post permalink, so the redirect keeps the post. */
  postId?: string;
  /** `location.search`, kept so a deep link into a tab or a mod pane lands. */
  search: string;
  /** `location.hash`, kept so a link to one post on the page lands. */
  hash: string;
}

/**
 * Where a detail or post page should send the viewer when the route's prefix
 * does not match the loaded row's kind, or null when they agree. A slug-only
 * link (an old notification, a mention) can name either prefix, so the page
 * moves the viewer to the one that matches, with the query and hash kept.
 */
export function kindRedirectPath(input: KindRedirectInput): string | null {
  const loadedKind = readCommunityKind(input.loadedKind);
  if (loadedKind === input.routeKind) return null;
  const path = input.postId
    ? communityPostHref({
        kind: loadedKind,
        slug: input.slug,
        postId: input.postId,
      })
    : communityHref({ kind: loadedKind, slug: input.slug });
  return `${path}${input.search}${input.hash}`;
}

/** The directory gate for a row this viewer cannot open: the kind's own
 *  directory with the gate card for the slug over it. */
export function kindGatePath(kind: CommunityKind, slug: string): string {
  return `${communityDirectoryPath(kind)}?gate=${slug}`;
}
