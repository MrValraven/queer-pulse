import { useQuery } from "@tanstack/react-query";
import type {
  CommunityGovernanceLogAction,
  CommunityGovernanceLogPageDTO,
} from "./communityGovernanceLog.api";
import {
  communityKeyRoots,
  communityKeysFor,
  communityQueryKeys,
} from "./communityQueryKeys";
import { useCommunitySource } from "./useCommunitySource";

/** The page size lives with the port's demo answer; the pane keeps reading it
 *  from here. */
export { COMMUNITY_GOVERNANCE_LOG_PAGE_SIZE } from "./source/moderation";

/**
 * The exact key one page of this community's governance trail caches under.
 *
 * `demoMode` is part of the key because the toggle flips at runtime: nothing
 * synthesized in demo may survive a switch to live and be read back as real
 * governance history.
 */
export function communityGovernanceLogQueryKey(
  slug: string | undefined,
  demoMode: boolean,
  page: number,
  action: CommunityGovernanceLogAction | undefined,
) {
  return communityQueryKeys.governanceLog(demoMode, slug, page, action);
}

/** Every cached page of one community's trail, for anything that writes a new
 *  entry to invalidate. Slug sits ahead of `demoMode` so this stays a usable
 *  prefix, the same ordering the admin twin uses. */
export function communityGovernanceLogPrefix(slug: string | undefined) {
  return communityKeyRoots.governanceLog(slug);
}

/**
 * One page of this community's governance audit trail, newest first
 * (`GET /communities/:slug/governance-log`).
 *
 * The demo mock carries no governance rows, so demo mode answers with an empty
 * page without touching the network. That renders the pane's real empty state,
 * which is the honest demo outcome rather than an invented removal.
 *
 * The raw query is returned rather than a flattened `{ items, isLoading }`
 * shape, and deliberately so: a moderator has to be able to tell a failed or
 * forbidden request apart from a community that has genuinely never been
 * moderated. Collapsing `isError` into an empty list is how an audit trail
 * lies.
 */
export function useCommunityGovernanceLog(
  slug: string | undefined,
  page: number,
  action: CommunityGovernanceLogAction | undefined,
  isEnabled = true,
) {
  const source = useCommunitySource();
  return useQuery<CommunityGovernanceLogPageDTO>({
    queryKey: communityKeysFor(source.scope).governanceLog(slug, page, action),
    enabled: isEnabled && Boolean(slug),
    // `enabled` holds the slug back, so the read only runs with one.
    queryFn: () => source.readCommunityGovernanceLog(slug!, { page, action }),
  });
}
