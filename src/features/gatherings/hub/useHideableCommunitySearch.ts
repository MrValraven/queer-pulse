import { useCommunityMembership } from "../../../app/providers/useCommunityMembership";
import { useDebouncedValue } from "../../../shared/hooks/useDebouncedValue";
import { foldForSearch } from "../../../shared/lib/foldForSearch";
import { useCommunities } from "../../communities/api/useCommunities";
import {
  HIDEABLE_COMMUNITY_RESULT_LIMIT,
  type HideableCommunity,
} from "../api/source/hidden";
import { useEventSource } from "../api/useEventSource";

export type { HideableCommunity };

/** How long typing has to pause before the term becomes a request. */
const SEARCH_DEBOUNCE_MS = 250;

export interface HideableCommunitySearch {
  /** Communities whose events the member could hide, at most
   *  `HIDEABLE_COMMUNITY_RESULT_LIMIT`. */
  matches: HideableCommunity[];
  /** The typed term's answer is on its way and nothing on hand matches it. */
  isAwaiting: boolean;
  isError: boolean;
  refetch: () => void;
}

/**
 * Communities a member can hide from the events lists, searched by name.
 *
 * A source that answers on the spot (`searchHideableCommunitiesLocally`, the
 * demo one filters `DEMO_EVENT_COMMUNITIES` and drops a private community the
 * demo viewer is outside, the rule `useGuestCommunityCandidates` applies)
 * gives the matches. Otherwise the discover list is read (`useCommunities`,
 * `q`, sorted by name), which already holds every public community plus the
 * private ones the viewer is on.
 *
 * While the debounce catches up, the rows on hand answered an older term, so
 * in that window they are narrowed to names that match what is typed.
 */
export function useHideableCommunitySearch(
  searchTerm: string,
): HideableCommunitySearch {
  const source = useEventSource();
  const { memberships } = useCommunityMembership();
  const trimmedSearchTerm = searchTerm.trim();
  const localMatches = source.searchHideableCommunitiesLocally(
    trimmedSearchTerm,
    (communitySlug) => Boolean(memberships[communitySlug]),
  );
  const debouncedSearchTerm = useDebouncedValue(
    trimmedSearchTerm,
    SEARCH_DEBOUNCE_MS,
  );
  const directory = useCommunities(
    debouncedSearchTerm
      ? { q: debouncedSearchTerm, sort: "name", kind: "any" }
      : { sort: "name", kind: "any" },
    {
      enabled: localMatches === undefined && trimmedSearchTerm !== "",
      shouldKeepPreviousResults: true,
    },
  );
  const typedNeedle = foldForSearch(trimmedSearchTerm);

  if (localMatches !== undefined) {
    return {
      matches: localMatches,
      isAwaiting: false,
      isError: false,
      refetch: noop,
    };
  }

  const isAnswerCurrent =
    debouncedSearchTerm === trimmedSearchTerm &&
    !directory.isLoading &&
    !directory.isShowingPreviousResults;
  const matches: HideableCommunity[] = [];
  for (const community of directory.items) {
    if (matches.length === HIDEABLE_COMMUNITY_RESULT_LIMIT) break;
    const slug = community.slug;
    if (!slug) continue;
    const isStaleMismatch =
      !isAnswerCurrent &&
      typedNeedle !== "" &&
      !foldForSearch(community.name).includes(typedNeedle);
    if (isStaleMismatch) continue;
    matches.push({
      slug,
      name: community.name,
      kind: community.kind ?? "community",
      avatarImageUrl: community.avatarImageUrl ?? null,
    });
  }

  return {
    matches,
    isAwaiting: !isAnswerCurrent && matches.length === 0,
    isError: directory.isError,
    refetch: directory.refetch,
  };
}

function noop() {}
