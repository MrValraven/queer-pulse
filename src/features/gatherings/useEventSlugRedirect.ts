import { useCallback, useEffect } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import { useQueryClient } from "@tanstack/react-query";
import { eventKeysFor } from "./api/eventKeys";
import type { EventResult } from "./api/useEvent";
import { useEventSource } from "./api/useEventSource";
import { useEventHostScope } from "./eventHostScope";
import {
  pathWithEventRouteParam,
  renamedEventRouteParam,
} from "./eventSlugRedirect";

/** The parts of the current address a renamed-event move rewrites. */
export interface EventRouteLocation {
  pathname: string;
  search: string;
  hash: string;
  /** The raw `:slug` route param. */
  routeParam: string;
}

export interface RenamedEventTarget {
  /** The same address with the slug segment swapped, search and hash kept. */
  path: string;
  renamedRouteParam: string;
}

export function renamedEventTarget(
  location: EventRouteLocation,
  currentSlug: string,
): RenamedEventTarget | null {
  const renamedRouteParam = renamedEventRouteParam(
    location.routeParam,
    currentSlug,
  );
  if (renamedRouteParam === null) return null;
  const pathname = pathWithEventRouteParam(
    location.pathname,
    location.routeParam,
    renamedRouteParam,
  );
  if (pathname === null) return null;
  return {
    path: `${pathname}${location.search}${location.hash}`,
    renamedRouteParam,
  };
}

/**
 * Writes the event detail under the renamed route param's cache key, so the
 * page the move lands on reads it at once (no skeleton, no second request).
 *
 * `freshDetail` is the detail the server just returned. Without one, the
 * entry under the old route param is copied across with its slug swapped;
 * when that entry predates the rename it is marked stale, so the page
 * refetches it on arrival.
 */
export function useEventDetailCacheWriter() {
  const queryClient = useQueryClient();
  const { scope } = useEventSource();
  const { apiTarget } = useEventHostScope();
  return useCallback(
    ({
      fromRouteParam,
      toRouteParam,
      slug,
      freshDetail,
    }: {
      fromRouteParam: string;
      toRouteParam: string;
      slug: string;
      freshDetail?: EventResult | null;
    }) => {
      const keys = eventKeysFor(scope);
      const toKey = keys.detail(toRouteParam, apiTarget);
      if (freshDetail) {
        queryClient.setQueryData<EventResult>(toKey, freshDetail);
        return;
      }
      const fromState = queryClient.getQueryState<EventResult>(
        keys.detail(fromRouteParam, apiTarget),
      );
      const fromDetail = fromState?.data;
      if (!fromState || !fromDetail) return;
      const toState = queryClient.getQueryState<EventResult>(toKey);
      if (toState?.data && toState.dataUpdatedAt >= fromState.dataUpdatedAt) {
        return;
      }
      queryClient.setQueryData<EventResult>(
        toKey,
        { gathering: { ...fromDetail.gathering, slug } },
        { updatedAt: fromState.dataUpdatedAt },
      );
      if (fromDetail.gathering.slug !== slug) {
        void queryClient.invalidateQueries({
          queryKey: toKey,
          exact: true,
          refetchType: "none",
        });
      }
    },
    [queryClient, scope, apiTarget],
  );
}

/**
 * Moves an event page opened on an old slug to the event's current slug.
 *
 * `currentSlug` is the slug the page learnt from the server (the event
 * detail, or an invite's event). When it differs from the `:slug` in the
 * address, this replaces the address with the same path under the current
 * slug, keeping the rest of the path, the search and the hash, and returns
 * true until the move lands so the page can hold its content back. Demo mode
 * never moves (`canFollowRenamedSlug`): its static pages resolve any slug to
 * a sample.
 */
export function useEventSlugRedirect(currentSlug: string | undefined): boolean {
  const { slug: routeParam = "" } = useParams();
  const { pathname, search, hash } = useLocation();
  const navigate = useNavigate();
  const source = useEventSource();
  const writeEventDetailCache = useEventDetailCacheWriter();
  const target =
    !source.canFollowRenamedSlug() || !currentSlug
      ? null
      : renamedEventTarget({ pathname, search, hash, routeParam }, currentSlug);
  const targetPath = target?.path ?? null;
  const renamedRouteParam = target?.renamedRouteParam ?? null;

  useEffect(() => {
    if (targetPath === null || renamedRouteParam === null || !currentSlug) {
      return;
    }
    writeEventDetailCache({
      fromRouteParam: routeParam,
      toRouteParam: renamedRouteParam,
      slug: currentSlug,
    });
    void navigate(targetPath, { replace: true });
  }, [
    targetPath,
    renamedRouteParam,
    routeParam,
    currentSlug,
    writeEventDetailCache,
    navigate,
  ]);

  return targetPath !== null;
}
