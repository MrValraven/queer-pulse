import { useCallback } from "react";
import { useSearchParams } from "react-router-dom";
import type { CommunitiesMembership } from "./communitiesDiscover.data";
import { useTopLevelMemberships } from "./useTopLevelMemberships";

const MEMBERSHIP_PARAM = "membership";
/** The old top-tab param. Read for links made before the page became one,
 *  and dropped from the URL the first time the member changes the control. */
const LEGACY_TAB_PARAM = "tab";

/** The pick a URL asks for, before the viewer's memberships are known. */
function readRequestedMembership(
  params: URLSearchParams,
): CommunitiesMembership {
  const membership = params.get(MEMBERSHIP_PARAM);
  if (membership === "joined" || membership === "not-joined") return membership;
  // Legacy links: `?tab=mine` was the viewer's own communities, and
  // `?tab=discover` the whole directory.
  if (params.get(LEGACY_TAB_PARAM) === "mine") return "joined";
  return "all";
}

/**
 * Owns the `/communities` Membership control (All / Joined / Not joined).
 *
 * The pick lives in `?membership=joined` or `?membership=not-joined`, and an
 * absent param is All, so a hash deep link (`/communities#queer-social`)
 * still lands on a directory that holds its card.
 *
 * A viewer with no memberships never sees the control, so a stale
 * `?membership=joined` for them falls back to All once the membership map
 * resolves. While it is in flight the requested pick stands and
 * `isMembershipsResolving` lets the grid hold its skeletons.
 *
 * `hasMemberships` counts top-level communities only: the Joined list
 * (`filter=mine`) leaves spaces out, so a member whose only memberships are
 * spaces would otherwise be offered a Joined list that is always empty.
 */
export function useCommunitiesMembershipParam(): {
  membership: CommunitiesMembership;
  setMembership: (next: CommunitiesMembership) => void;
  hasMemberships: boolean;
  isMembershipsResolving: boolean;
} {
  const [searchParams, setSearchParams] = useSearchParams();
  const { memberships, isResolving: isMembershipsResolving } =
    useTopLevelMemberships();
  const hasMemberships =
    !isMembershipsResolving && Object.keys(memberships).length > 0;

  const requested = readRequestedMembership(searchParams);
  const membership =
    requested !== "all" && !isMembershipsResolving && !hasMemberships
      ? "all"
      : requested;

  const setMembership = useCallback(
    (next: CommunitiesMembership) => {
      setSearchParams(
        (previous) => {
          const nextParams = new URLSearchParams(previous);
          nextParams.delete(LEGACY_TAB_PARAM);
          if (next === "all") nextParams.delete(MEMBERSHIP_PARAM);
          else nextParams.set(MEMBERSHIP_PARAM, next);
          return nextParams;
        },
        { replace: true },
      );
    },
    [setSearchParams],
  );

  return { membership, setMembership, hasMemberships, isMembershipsResolving };
}
