import { gatheringShortId, gatheringSlugFromParam } from "./gatheringPaths";

/**
 * Pure helpers behind the renamed-event redirect (`useEventSlugRedirect`).
 *
 * Renaming an event gives it a new slug, and the server keeps answering its
 * old slugs with the event as it now stands. A page opened on an old link
 * therefore learns the current slug from the detail it reads, and these
 * helpers work out the address it should move to.
 */

/**
 * The route param that names `currentSlug` in the same style as
 * `routeParam`, or null when `routeParam` already names it.
 *
 * Our own links carry `<slug>-<shortId>` and backend-built links carry the
 * bare slug (see `gatheringSlugFromParam`), so the new param keeps whichever
 * style the old one had.
 */
export function renamedEventRouteParam(
  routeParam: string,
  currentSlug: string,
): string | null {
  if (routeParam === "" || currentSlug === "") return null;
  // The raw param counts too: a slug whose own last segment happens to read
  // as a short id is still the slug it names.
  const routeSlug = gatheringSlugFromParam(routeParam);
  if (routeSlug === currentSlug || routeParam === currentSlug) return null;
  const hasShortId = routeSlug !== routeParam;
  return hasShortId
    ? `${currentSlug}-${gatheringShortId(currentSlug)}`
    : currentSlug;
}

/**
 * `pathname` with the segment holding `routeParam` swapped for
 * `renamedRouteParam`, keeping every other segment. Null when no segment
 * holds `routeParam`.
 */
export function pathWithEventRouteParam(
  pathname: string,
  routeParam: string,
  renamedRouteParam: string,
): string | null {
  const segments = pathname.split("/");
  const segmentIndex = segments.findIndex(
    (segment) => safeDecode(segment) === routeParam,
  );
  if (segmentIndex === -1) return null;
  segments[segmentIndex] = encodeURIComponent(renamedRouteParam);
  return segments.join("/");
}

function safeDecode(segment: string): string {
  try {
    return decodeURIComponent(segment);
  } catch {
    return segment;
  }
}
