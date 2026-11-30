import { useCallback, useEffect, useRef } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import { useTranslation } from "../../shared/i18n/useTranslation";
import type { TFunction } from "../../shared/i18n/types";
import { detailToGathering } from "./api/events.adapters";
import type { EventDetailDTO } from "./api/events.api";
import type { EventResult } from "./api/useEvent";
import { gatheringSlugFromParam } from "./gatheringPaths";
import {
  renamedEventTarget,
  useEventDetailCacheWriter,
  type EventRouteLocation,
} from "./useEventSlugRedirect";

/**
 * After a save renamed the event, moves the page to the new slug.
 *
 * Returns a callback for the update mutation (`useUpdateEvent`'s
 * `onRenamed`): given the slug the save was sent to, the slug the server
 * answered with and the detail it returned, it seeds the detail cache under
 * the new route param and replaces the address with the same path under it,
 * search and hash kept. Every link the page builds from the detail's slug
 * (Copy link, share, calendar) then carries the new one. It does nothing
 * once the page has unmounted or moved to another event while the save was
 * in flight.
 */
export function useFollowRenamedEvent(): (
  previousSlug: string,
  renamedSlug: string,
  updatedEvent: EventDetailDTO | null,
) => void {
  const { t } = useTranslation();
  const { slug: routeParam = "" } = useParams();
  const { pathname, search, hash } = useLocation();
  const navigate = useNavigate();
  const writeEventDetailCache = useEventDetailCacheWriter();
  const latestRouteRef = useRef<EventRouteLocation | null>(null);

  useEffect(() => {
    latestRouteRef.current = { pathname, search, hash, routeParam };
  }, [pathname, search, hash, routeParam]);
  useEffect(
    () => () => {
      latestRouteRef.current = null;
    },
    [],
  );

  return useCallback(
    (previousSlug, renamedSlug, updatedEvent) => {
      const latestRoute = latestRouteRef.current;
      if (latestRoute === null || renamedSlug === previousSlug) return;
      const isSameEvent =
        latestRoute.routeParam === previousSlug ||
        gatheringSlugFromParam(latestRoute.routeParam) === previousSlug;
      if (!isSameEvent) return;
      const target = renamedEventTarget(latestRoute, renamedSlug);
      if (target === null) return;
      writeEventDetailCache({
        fromRouteParam: latestRoute.routeParam,
        toRouteParam: target.renamedRouteParam,
        slug: renamedSlug,
        freshDetail: freshDetailOf(updatedEvent, t),
      });
      void navigate(target.path, { replace: true });
    },
    [t, writeEventDetailCache, navigate],
  );
}

/**
 * The saved detail as the page reads it, or null when the update answered
 * without one the adapter can read. The cache writer then copies the entry
 * under the old route param and marks it stale instead.
 */
function freshDetailOf(
  updatedEvent: EventDetailDTO | null,
  t: TFunction,
): EventResult | null {
  if (!updatedEvent?.slug) return null;
  try {
    return { gathering: detailToGathering(updatedEvent, t) };
  } catch {
    return null;
  }
}
