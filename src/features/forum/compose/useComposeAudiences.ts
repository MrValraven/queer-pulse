import { useMemo } from "react";
import { useMyCommunityOptions } from "../../communities/api/useMyCommunityOptions";
import { useCommunitySource } from "../../communities/api/useCommunitySource";
import type { ComposeAudience } from "./composeThread.types";

// ── Where this member may post ──────────────────────────────────────────────
// `ComposeAudienceList` builds the town square row itself, so this is the
// member's own communities and nothing else.
//
// `GET /me/communities` carries a slug, a name and a role, with no access tier
// and no roster size. The communities seam says whether the directory list
// can fill that gap (`hasDirectoryTierAndCount`): the demo adapter lists
// every community with both, the live adapter has no such list. Without the
// capability a row carries no `memberCount` and is never private: the
// private-community nudge is a NEUTRAL note about who will see the post, so a
// live member simply does not get it, whereas inventing `isPrivate: true`
// would tell someone their post is hidden when it is not. The directory is
// consulted only when the adapter declares the capability, so a real slug that
// happened to match a prototype fixture is never described by the mock.

/** Pulls the number out of the directory's already-translated count label
 *  ("128 members" / "128 membros"), or undefined when there is none to read. */
function memberCountFrom(label: string | undefined): number | undefined {
  if (!label) return undefined;
  const digits = label.replace(/[^0-9]/g, "");
  return digits ? Number(digits) : undefined;
}

export function useComposeAudiences(): ComposeAudience[] {
  const source = useCommunitySource();
  const myCommunities = useMyCommunityOptions();

  return useMemo(() => {
    const directory = source.capabilities.hasDirectoryTierAndCount
      ? source.allCommunities()
      : [];
    return myCommunities.map((community) => {
      const entry = directory.find(
        (candidate) => candidate.slug === community.slug,
      );
      const count = memberCountFrom(entry?.count);
      return {
        slug: community.slug,
        name: community.name,
        kind: community.kind,
        isPrivate:
          entry !== undefined && source.accessTierOf(entry) === "private",
        ...(count === undefined ? {} : { memberCount: count }),
      };
    });
  }, [myCommunities, source]);
}
