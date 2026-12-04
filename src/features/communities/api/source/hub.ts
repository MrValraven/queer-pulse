import type { SpaceCardModel } from "../../community.model";
import { localizeDemoCommunity } from "../../memberCountLabel";
import { DEMO_SPACES_BY_PARENT } from "../../spaces.data";
import { spaceCardDtoToModel } from "../communities.adapters";
import { getSubcommunities } from "../communities.api";
import type { CommunitySourceEnv } from "../communitySource";
import {
  getMyCommunityDigest,
  type CommunityDigestDTO,
} from "../myCommunityDigest.api";

/**
 * The hub slice of the communities port: the spaces under a community and
 * the viewer's week across every community they belong to.
 */
export interface CommunityHubPort {
  /** The spaces under a community as discover-grid cards
   *  (GET /communities/:slug/subcommunities). Demo resolves the spaces
   *  fixtures, so the hook keeps its query and its loading beat. */
  readonly readSubcommunities: (slug: string) => Promise<SpaceCardModel[]>;
  /**
   * The cards with the viewer's own standing on them. Live cards already
   * carry it (`isMember` is the viewer's roster row), so they come back as
   * they are; demo reads the session membership store, so a space joined this
   * session shows as joined.
   */
  readonly withSpaceStanding: (spaces: SpaceCardModel[]) => SpaceCardModel[];

  /** GET /me/communities/digest. Demo resolves the snapshot. */
  readonly readMyCommunityDigest: () => Promise<CommunityDigestDTO>;
  /** The digest answered in render, or undefined when the adapter fetches it
   *  (live). Demo keeps its cross-community week on the living fixtures and
   *  answers an empty digest. */
  readonly myCommunityDigestSnapshot: () => CommunityDigestDTO | undefined;
}

/** Live adapter: each read calls its communities endpoint. */
export function httpCommunityHub(env: CommunitySourceEnv): CommunityHubPort {
  return {
    readSubcommunities: async (slug) => {
      const response = await getSubcommunities(slug);
      return response.items.map((card) => spaceCardDtoToModel(card, env.t));
    },
    withSpaceStanding: (spaces) => spaces,
    readMyCommunityDigest: () => getMyCommunityDigest(),
    myCommunityDigestSnapshot: () => undefined,
  };
}

/** The digest demo answers: no community counted, so the hub shows no week.
 *  `since` stays empty because no window was measured. */
const NO_DIGEST: CommunityDigestDTO = { since: "", communities: [] };

/** Demo adapter: the spaces come from the fixtures and the digest is empty,
 *  with no request. */
export function demoCommunityHub(env: CommunitySourceEnv): CommunityHubPort {
  return {
    readSubcommunities: (slug) =>
      Promise.resolve(
        (DEMO_SPACES_BY_PARENT[slug] ?? []).map((space) =>
          localizeDemoCommunity(space, env.t),
        ),
      ),
    withSpaceStanding: (spaces) => {
      const { membership } = env.session;
      return spaces.map((space) => ({
        ...space,
        isMember:
          space.slug && membership
            ? membership.isMember(space.slug)
            : space.isMember,
      }));
    },
    readMyCommunityDigest: () => Promise.resolve(NO_DIGEST),
    myCommunityDigestSnapshot: () => NO_DIGEST,
  };
}
