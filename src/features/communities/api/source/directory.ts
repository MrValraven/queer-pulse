import type { CommunityMembershipContextValue } from "../../../../app/providers/useCommunityMembership";
import type { TFunction } from "../../../../shared/i18n/types";
import { foldForSearch } from "../../../../shared/lib/foldForSearch";
import { communities } from "../../../homepage/data/communities";
import type { Community, CommunityType } from "../../../homepage/data/types";
import type { LivingCommunity } from "../../community.model";
import { BUSY_THRESHOLD, FILTERS } from "../../communitiesDiscover.data";
import { matchesKindFilter } from "../../communityKind";
import { COMMUNITY_TAGS } from "../../communityTags.data";
import {
  getDemoFeaturedSlug,
  subscribeDemoFeatured,
} from "../../featuredCommunity.demo";
import { getLiving } from "../../livingCommunities.data";
import { localizeDemoCommunity } from "../../memberCountLabel";
import type { Membership } from "../../membership.types";
import { membershipKind } from "../../membershipKind";
import type { CreatedCommunity } from "../../startCommunity/startCommunity.data";
import { demoSuggestedCommunities } from "../../suggestedCommunities.demo";
import { buildDemoCommunities } from "../../useAllCommunities";
import { cardDtoToCommunity } from "../communities.adapters";
import {
  getCommunities,
  getFeaturedCommunity,
  getRelatedCommunities,
  getSuggestedCommunities,
  type AccessTier,
  type CommunitiesQuery,
  type CommunityBrowseFacets,
  type CommunityCardDTO,
  type CommunityKind,
  type RosterRole,
  type UpdateCommunityDto,
} from "../communities.api";
import type { CommunitySourceEnv } from "../communitySource";
import type { CommunitiesListQuery } from "../useCommunities";

/** One page of the directory, every card already mapped to the view model. */
export interface CommunityDirectoryPage {
  items: Community[];
  total: number;
  page: number;
  facets?: CommunityBrowseFacets;
}

/** The fields `accessTierOf` reads off a card, a gate card or a join flow. */
export interface CommunityTierFields {
  slug?: string;
  accessTier?: AccessTier;
  privateBadge?: boolean;
}

/**
 * The living entry a caller already holds for the community: the detail page's
 * loaded hub. Its tier is the freshest the caller has, so it comes first.
 */
export interface CommunityLivingTierFields {
  accessTier?: AccessTier;
}

/** The fields `isJoined` reads off a card. */
export interface CommunityJoinedFields {
  slug?: string;
  myRole?: RosterRole | null;
}

/** The fields `hasPendingJoinRequest` reads off a card. */
export interface CommunityRequestedFields {
  slug?: string;
}

/**
 * The directory slice of the communities port: Discover's paged list and its
 * facets, the whole demo directory, the featured card, the suggested band,
 * the similar communities strip, and the sync view methods every card reads
 * (the living fixture, the access tier, the joined state, a membership's kind).
 */
export interface CommunityDirectoryPort {
  /** One page of the directory for these params (GET /communities). Demo
   *  answers the whole narrowed registry as a single page with its facets. */
  readonly readDirectoryPage: (
    params: CommunitiesListQuery,
    page: number,
  ) => Promise<CommunityDirectoryPage>;
  /**
   * The identity of the list a demo page is cut from, for the query key:
   * joining, leaving, founding or renaming a community changes it with no
   * change to `params`. Null on the live path, where the server owns the list.
   */
  readonly directorySourceKey: (params: CommunitiesListQuery) => string | null;
  /**
   * The demo directory: the communities founded this session, then the static
   * registry, each with its session edit applied. Live answers an empty list
   * by design, so a real community is never described by a fixture. The same
   * array comes back while the stores under it hold still.
   */
  readonly allCommunities: () => Community[];

  /** Calls `onChange` when the featured pick moves; answers the unsubscribe.
   *  Live has no local pick and never calls it. */
  readonly subscribeToFeatured: (onChange: () => void) => () => void;
  /** The featured community answered in render (null when none is featured
   *  or the pick names no directory slug), or undefined when the adapter
   *  fetches it (live). Stable for one pick and one language. */
  readonly featuredSnapshot: () => Community | null | undefined;
  /** GET /communities/featured, mapped to the card view model. Demo resolves
   *  the snapshot. */
  readonly readFeatured: () => Promise<Community | null>;

  /** GET /communities/suggested as raw cards; the hook maps them in render so
   *  a language switch needs no refetch. Demo resolves an empty list. */
  readonly readSuggested: () => Promise<CommunityCardDTO[]>;
  /** The suggested band answered in render from the connection slugs, or
   *  undefined when the server ranks it (live). */
  readonly suggestedSnapshot: (
    connectedMemberSlugs: string[],
  ) => Community[] | undefined;

  /** GET /communities/:slug/related as raw cards. Demo resolves an empty list. */
  readonly readSimilar: (slug: string) => Promise<CommunityCardDTO[]>;
  /** The similar strip answered in render, or undefined when the server
   *  ranks it (live). Demo has no curated tag ranking and answers none. */
  readonly similarSnapshot: (
    slug: string | undefined,
  ) => CommunityCardDTO[] | undefined;

  /** The living fixture for a slug (demo), or undefined (live, and any slug
   *  with no fixture). */
  readonly livingFor: (slug: string | undefined) => LivingCommunity | undefined;
  /**
   * The one access tier rule for the detail page, the card, the join modal
   * and onboarding. Precedence: the living entry the caller passes (the
   * detail's loaded hub), then the living fixture's tier (demo only), then
   * the community's own join policy, then the legacy `privateBadge`
   * heuristic. Live never reads a fixture, since one would describe a real
   * community whose slug happens to match one of the prototype's.
   */
  readonly accessTierOf: (
    community: CommunityTierFields,
    living?: CommunityLivingTierFields | null,
  ) => AccessTier;
  /** Whether the viewer sits on the card's roster: live reads the card's own
   *  `myRole`, demo the session membership store (false with no slug). */
  readonly isJoined: (card: CommunityJoinedFields) => boolean;
  /** Whether the viewer has a join request waiting on the card's community.
   *  The live card carries no request, so live answers false; demo reads the
   *  session membership store (false with no slug). */
  readonly hasPendingJoinRequest: (card: CommunityRequestedFields) => boolean;
  /** The kind of the community a membership belongs to. Live trusts the
   *  membership's `kind`; demo also asks the communities founded this session. */
  readonly membershipKindOf: (
    slug: string,
    membership: Membership,
  ) => CommunityKind;
}

/** The live directory of fixtures is empty, the same array every time. */
const NO_COMMUNITIES: Community[] = [];

/** Demo has no curated tag ranking, so every slug answers this one list. */
const NO_SIMILAR_COMMUNITIES: CommunityCardDTO[] = [];

const NO_SUBSCRIPTION = () => {};

/** Live adapter: each read calls its communities endpoint and every view
 *  method answers from the card itself. */
export function httpCommunityDirectory(
  env: CommunitySourceEnv,
): CommunityDirectoryPort {
  return {
    readDirectoryPage: async (params, page) => {
      const response = await getCommunities({
        ...params,
        // `communities.api.ts` types `sort` as `"newest" | "name"` while the
        // endpoint validates `active` too (see `CommunitiesListQuery`). The
        // assertion is the seam between the two, and goes away the moment
        // that union is widened.
        sort: params.sort as CommunitiesQuery["sort"],
        page,
      });
      return {
        items: response.items.map((card) => cardDtoToCommunity(card, env.t)),
        total: response.total,
        page: response.page,
        facets: response.facets,
      };
    },
    directorySourceKey: () => null,
    allCommunities: () => NO_COMMUNITIES,

    subscribeToFeatured: () => NO_SUBSCRIPTION,
    featuredSnapshot: () => undefined,
    readFeatured: async () => {
      const dto = await getFeaturedCommunity();
      return dto ? cardDtoToCommunity(dto, env.t) : null;
    },

    readSuggested: () => getSuggestedCommunities(),
    suggestedSnapshot: () => undefined,

    readSimilar: (slug) => getRelatedCommunities(slug),
    similarSnapshot: () => undefined,

    livingFor: () => undefined,
    accessTierOf: liveAccessTierOf,
    isJoined: (card) => card.myRole != null,
    hasPendingJoinRequest: () => false,
    membershipKindOf: liveMembershipKindOf,
  };
}

/** The tail both adapters share: the community's own join policy, then the
 *  legacy `privateBadge` heuristic. */
function ownAccessTierOf(community: CommunityTierFields): AccessTier {
  return (
    community.accessTier ?? (community.privateBadge ? "private" : "public")
  );
}

/** The live tier rule: the living entry the caller holds, then the card. */
function liveAccessTierOf(
  community: CommunityTierFields,
  living?: CommunityLivingTierFields | null,
): AccessTier {
  return living?.accessTier ?? ownAccessTierOf(community);
}

function liveMembershipKindOf(
  slug: string,
  membership: Membership,
): CommunityKind {
  return membershipKind(slug, membership, false);
}

/** The demo tier rule: the caller's living entry, then the fixture's tier.
 *  Module level, so the method keeps one identity across adapter rebuilds.
 *  Every demo slice that needs a community's tier calls this one function. */
export function demoAccessTierOf(
  community: CommunityTierFields,
  living?: CommunityLivingTierFields | null,
): AccessTier {
  return (
    living?.accessTier ??
    getLiving(community.slug)?.accessTier ??
    ownAccessTierOf(community)
  );
}

/**
 * The demo tier of one community named by slug, from what the env knows: the
 * session's edit override (the freshest answer), the community founded this
 * session, or the static registry entry, all through `demoAccessTierOf`. A
 * slug the demo does not know answers "public". Callers that hold no
 * community object (the badge board reads) use this one.
 */
export function demoAccessTierForSlug(
  env: CommunitySourceEnv,
  slug: string,
): AccessTier {
  const overrideTier = env.session.edits?.overrides[slug]?.accessTier;
  const foundedCommunity = env.session.created.find(
    (candidate) => candidate.slug === slug,
  );
  const knownCommunity =
    foundedCommunity ??
    communities.find((candidate) => candidate.slug === slug);
  return demoAccessTierOf(
    {
      slug,
      accessTier: knownCommunity?.accessTier,
      privateBadge:
        knownCommunity && "privateBadge" in knownCommunity
          ? knownCommunity.privateBadge
          : undefined,
    },
    overrideTier ? { accessTier: overrideTier } : undefined,
  );
}

function demoLivingFor(slug: string | undefined): LivingCommunity | undefined {
  return getLiving(slug);
}

function demoMembershipKindOf(
  slug: string,
  membership: Membership,
): CommunityKind {
  return membershipKind(slug, membership, true);
}

/** Every community type the Category rows offer, "All" aside: the demo
 *  mirror's stand-in for the server's `CommunityType` enum. */
const COMMUNITY_TYPES = FILTERS.flatMap((option): CommunityType[] =>
  option.value === "all" ? [] : [option.value],
);

const NO_OVERRIDES: Readonly<Record<string, UpdateCommunityDto>> = {};

/**
 * The single last demo directory, shared by every adapter instance. The seam
 * rebuilds the adapter whenever any session store moves, and a membership
 * change must not hand `useAllCommunities` callers a new array for the same
 * founded communities, edits and language.
 */
let lastDemoDirectory: {
  created: readonly CreatedCommunity[];
  overrides: Readonly<Record<string, UpdateCommunityDto>>;
  translate: TFunction;
  directory: Community[];
} | null = null;

function demoDirectoryFor(env: CommunitySourceEnv): Community[] {
  const { created } = env.session;
  const overrides = env.session.edits?.overrides ?? NO_OVERRIDES;
  if (
    lastDemoDirectory &&
    lastDemoDirectory.created === created &&
    lastDemoDirectory.overrides === overrides &&
    lastDemoDirectory.translate === env.t
  ) {
    return lastDemoDirectory.directory;
  }
  const directory = buildDemoCommunities(created, overrides, env.t);
  lastDemoDirectory = { created, overrides, translate: env.t, directory };
  return directory;
}

/** The last featured card, shared by every adapter instance for the same
 *  pick and language. */
let lastDemoFeatured: {
  slug: string | null;
  translate: TFunction;
  community: Community | null;
} | null = null;

function demoFeaturedFor(env: CommunitySourceEnv): Community | null {
  const slug = getDemoFeaturedSlug();
  if (
    lastDemoFeatured &&
    lastDemoFeatured.slug === slug &&
    lastDemoFeatured.translate === env.t
  ) {
    return lastDemoFeatured.community;
  }
  // The demo twin of the live adapter's translated count.
  const found = communities.find((community) => community.slug === slug);
  const community = found ? localizeDemoCommunity(found, env.t) : null;
  lastDemoFeatured = { slug, translate: env.t, community };
  return community;
}

/** The last suggested band, shared by every adapter instance for the same
 *  connections, membership store and language. */
let lastDemoSuggestions: {
  connectedMemberSlugs: string[];
  membership: CommunityMembershipContextValue | null;
  translate: TFunction;
  suggestions: Community[];
} | null = null;

function demoSuggestionsFor(
  env: CommunitySourceEnv,
  connectedMemberSlugs: string[],
): Community[] {
  const { membership } = env.session;
  if (
    lastDemoSuggestions &&
    lastDemoSuggestions.connectedMemberSlugs === connectedMemberSlugs &&
    lastDemoSuggestions.membership === membership &&
    lastDemoSuggestions.translate === env.t
  ) {
    return lastDemoSuggestions.suggestions;
  }
  const suggestions = demoSuggestedCommunities(
    connectedMemberSlugs,
    (communitySlug) => membership?.isMember(communitySlug) ?? false,
  ).map((community) => localizeDemoCommunity(community, env.t));
  lastDemoSuggestions = {
    connectedMemberSlugs,
    membership,
    translate: env.t,
    suggestions,
  };
  return suggestions;
}

/**
 * The list a demo page is cut from, for one membership scope and kind.
 * `filter=mine` is a server-side inner join on the viewer's own membership
 * and `filter=not_joined` its complement (communities.service.ts). Demo has
 * no server, so the session membership store narrows the list here. "mine"
 * reads the whole demo directory, so a community founded this session appears
 * in your own list too. The unfiltered directory and "not_joined" read the
 * static registry, and both hide private communities the viewer is not on,
 * which live never lists to a non-member. "not_joined" also drops your
 * memberships. The facet counts are computed over this same pool, so a badge
 * never counts a community the grid would not show.
 *
 * Every scope also mirrors the live `kind=` filter: the server lists
 * communities only unless the caller asks for `book_club` or `any`, so a book
 * club founded this session stays out of the default list here too.
 */
function demoDirectoryPool(
  env: CommunitySourceEnv,
  params: CommunitiesListQuery,
): Community[] {
  const memberships = env.session.membership?.memberships ?? {};
  const isKindMatch = (community: Community) =>
    matchesKindFilter(community.kind, params.kind);
  const isViewerMember = (community: Community) =>
    community.slug != null && Boolean(memberships[community.slug]);
  if (params.filter === "mine")
    return demoDirectoryFor(env).filter(
      (community) => isViewerMember(community) && isKindMatch(community),
    );
  const registry = communities.map((community) =>
    localizeDemoCommunity(community, env.t),
  );
  const isPrivate = (community: Community) =>
    Boolean(community.privateBadge) || community.accessTier === "private";
  if (params.filter === "not_joined")
    return registry.filter(
      (community) =>
        !isViewerMember(community) &&
        !isPrivate(community) &&
        isKindMatch(community),
    );
  return registry.filter(
    (community) =>
      (!isPrivate(community) || isViewerMember(community)) &&
      isKindMatch(community),
  );
}

/**
 * One demo page over a pool: every live filter, the ordering and the facet
 * counts, mirrored client-side over the static registry so demo reads the way
 * live does. Demo has no pagination, so each params set yields one page.
 */
function demoDirectoryPage(
  pool: Community[],
  params: CommunitiesListQuery,
): CommunityDirectoryPage {
  // Mirror the live endpoint's accent-folded name and tagline search (the
  // mock registry has no separate "purpose" field). A fresh search always
  // yields its own single page, so there is nothing to reset.
  const needle = foldForSearch(params.q?.trim() ?? "");
  const searched = needle
    ? pool.filter((community) =>
        foldForSearch(`${community.name} ${community.description}`).includes(
          needle,
        ),
      )
    : pool;
  // Mirror the live endpoint's `type=` filter (COM-3), applied server-side
  // there and here over the same static registry.
  const typeMatched = params.type
    ? searched.filter((community) => community.type === params.type)
    : searched;
  // Mirror the live endpoint's `access=` filter (the "Open to all" toggle).
  const accessMatched = params.access
    ? typeMatched.filter(
        (community) => (community.accessTier ?? "public") === params.access,
      )
    : typeMatched;
  // Mirror the live endpoint's `busy=true` filter (the "Busy this week"
  // toggle). Demo's `activeThisWeek` is the registry's own number, so the cut
  // has the same shape as the server's `active_this_week >= BUSY_THRESHOLD`.
  const busyMatched = params.busy
    ? accessMatched.filter(
        (community) => (community.activeThisWeek ?? 0) >= BUSY_THRESHOLD,
      )
    : accessMatched;
  // Mirror the live endpoint's `tags=` filter: a community matches if it
  // carries ANY of the selected tag ids, OR within the filter and AND across
  // filters, like every other facet on the page.
  const matchesTags = (community: Community) =>
    !params.tags?.length ||
    params.tags.some((tagId) => community.tags?.includes(tagId));
  const matches = busyMatched.filter(matchesTags);
  // Mirror the live endpoint's ordering. `name` is A to Z; `active` is the
  // busiest first, off the same `activeThisWeek` number the registry carries.
  // `newest` or omitted keeps the registry's own order, as the backend's
  // `created_at DESC` default reads today. The `active` sort leans on
  // `Array.prototype.sort` being stable: ties keep registry order, the demo
  // stand-in for the server's `created_at DESC, id ASC` tiebreak.
  const sorted =
    params.sort === "name"
      ? [...matches].sort((first, second) =>
          first.name.localeCompare(second.name),
        )
      : params.sort === "active"
        ? [...matches].sort(
            (first, second) =>
              (second.activeThisWeek ?? 0) - (first.activeThisWeek ?? 0),
          )
        : matches;
  // Mirror the live endpoint's `facets.tags`: counted over the same set with
  // this filter's own predicate lifted (so `busyMatched` is the base), because
  // a tag's badge answers "how many if I picked this one". Every curated id
  // is present, zeros included, exactly as the server returns them.
  const tagCounts: Record<string, number> = Object.fromEntries(
    COMMUNITY_TAGS.map((tag) => [tag.id, 0]),
  );
  for (const community of busyMatched) {
    for (const tagId of community.tags ?? []) {
      // `undefined` means a tag outside the curated vocabulary, which the
      // live facet would leave uncounted too.
      const soFar = tagCounts[tagId];
      if (soFar !== undefined) tagCounts[tagId] = soFar + 1;
    }
  }
  // Mirror the live endpoint's two toggle facets: each is counted with its
  // OWN predicate lifted and the other one still applied. The base is every
  // other filter (search, category and tags) with NEITHER toggle applied,
  // which is what the server's `browseBaseQuery(query, 'toggles')` builds.
  const toggleFacetBase = typeMatched.filter(matchesTags);
  const isOpenToAll = (community: Community) =>
    (community.accessTier ?? "public") === "public";
  const isBusy = (community: Community) =>
    (community.activeThisWeek ?? 0) >= BUSY_THRESHOLD;
  const openToAllCount = toggleFacetBase.filter(
    (community) =>
      isOpenToAll(community) && (!params.busy || isBusy(community)),
  ).length;
  const busyCount = toggleFacetBase.filter(
    (community) =>
      isBusy(community) &&
      (!params.access || (community.accessTier ?? "public") === params.access),
  ).length;
  // Mirror the live endpoint's `facets.types` and `facets.allTypes`: the
  // Category rows, counted over search, both toggles and tags with the `type`
  // filter itself lifted (`searched`, upstream of `typeMatched`), which is
  // what the server's `browseBaseQuery(query, 'type')` builds. Every type is
  // present, zeros included. A community has exactly one type, so the lifted
  // base's length is the distinct "All" total.
  const typeFacetBase = searched.filter(
    (community) =>
      (!params.access ||
        (community.accessTier ?? "public") === params.access) &&
      (!params.busy || isBusy(community)) &&
      matchesTags(community),
  );
  const typeCounts: Record<string, number> = Object.fromEntries(
    COMMUNITY_TYPES.map((communityType) => [communityType, 0]),
  );
  for (const community of typeFacetBase) {
    const soFar = typeCounts[community.type];
    if (soFar !== undefined) typeCounts[community.type] = soFar + 1;
  }
  return {
    items: sorted,
    total: sorted.length,
    page: 1,
    facets: {
      tags: tagCounts,
      openToAll: openToAllCount,
      busy: busyCount,
      types: typeCounts,
      allTypes: typeFacetBase.length,
    },
  };
}

/**
 * Demo adapter: the directory reads answer from the static registry and the
 * session stores with no request. The paged list keeps its query (it always
 * did, as a local read), so its cache and loading beat stay the same; the
 * featured card, the suggested band and the similar strip answer in render.
 */
export function demoCommunityDirectory(
  env: CommunitySourceEnv,
): CommunityDirectoryPort {
  const poolsByScope = new Map<string, Community[]>();
  const sourceKeysByScope = new Map<string, string>();

  function poolFor(params: CommunitiesListQuery): Community[] {
    const scopeKey = JSON.stringify([
      params.filter ?? null,
      params.kind ?? null,
    ]);
    const cachedPool = poolsByScope.get(scopeKey);
    if (cachedPool) return cachedPool;
    const pool = demoDirectoryPool(env, params);
    poolsByScope.set(scopeKey, pool);
    return pool;
  }

  function directorySourceKey(params: CommunitiesListQuery): string {
    const scopeKey = JSON.stringify([
      params.filter ?? null,
      params.kind ?? null,
    ]);
    const cachedKey = sourceKeysByScope.get(scopeKey);
    if (cachedKey !== undefined) return cachedKey;
    const sourceKey = poolFor(params)
      .map((community) => `${community.slug}:${community.name}`)
      .join(",");
    sourceKeysByScope.set(scopeKey, sourceKey);
    return sourceKey;
  }

  return {
    readDirectoryPage: (params) =>
      Promise.resolve(demoDirectoryPage(poolFor(params), params)),
    directorySourceKey,
    allCommunities: () => demoDirectoryFor(env),

    subscribeToFeatured: subscribeDemoFeatured,
    featuredSnapshot: () => demoFeaturedFor(env),
    readFeatured: () => Promise.resolve(demoFeaturedFor(env)),

    readSuggested: () => Promise.resolve([]),
    suggestedSnapshot: (connectedMemberSlugs) =>
      demoSuggestionsFor(env, connectedMemberSlugs),

    readSimilar: () => Promise.resolve(NO_SIMILAR_COMMUNITIES),
    similarSnapshot: () => NO_SIMILAR_COMMUNITIES,

    livingFor: demoLivingFor,
    accessTierOf: demoAccessTierOf,
    isJoined: (card) =>
      card.slug
        ? (env.session.membership?.isMember(card.slug) ?? false)
        : false,
    hasPendingJoinRequest: (card) =>
      card.slug
        ? (env.session.membership?.hasRequested(card.slug) ?? false)
        : false,
    membershipKindOf: demoMembershipKindOf,
  };
}
