import type { RouteObject } from "react-router-dom";

/**
 * Rebase a section's route table onto the section's own mount point.
 *
 * A section is mounted in the outer table under `prefix/*` and renders its
 * routes through a descendant `useRoutes`. React Router strips the parent's
 * pathname base before a descendant matches, so inside `/studio/*` the URL
 * `/studio/album` is matched as `/album`. The feature tables keep their full
 * absolute paths (`routes.studioAlbum`, `/studio/*`), and this function turns
 * them into the paths the descendant router actually sees:
 *
 * - `prefix` itself (or `prefix/`) becomes `/`
 * - `prefix/x` becomes `/x`, and a table's own `prefix/*` becomes `/*`
 * - an absolute path outside the prefix is dropped with its whole subtree
 * - relative paths and index routes are kept as written
 * - a pathless layout route is dropped once every child it had is dropped
 *
 * Pure: the input objects are never mutated.
 */
export function rebaseRoutes(
  routeObjects: RouteObject[],
  prefix: string,
): RouteObject[] {
  const normalizedPrefix = normalizePrefix(prefix);
  return rebaseRouteList(routeObjects, normalizedPrefix);
}

/** `/studio/*`, `/studio/` and `/studio` all name the same section. */
function normalizePrefix(prefix: string): string {
  let normalizedPrefix = prefix;
  if (normalizedPrefix.endsWith("/*")) {
    normalizedPrefix = normalizedPrefix.slice(0, -2);
  }
  while (normalizedPrefix.length > 1 && normalizedPrefix.endsWith("/")) {
    normalizedPrefix = normalizedPrefix.slice(0, -1);
  }
  return normalizedPrefix === "" ? "/" : normalizedPrefix;
}

function rebaseRouteList(
  routeObjects: RouteObject[],
  prefix: string,
): RouteObject[] {
  const rebasedRoutes: RouteObject[] = [];
  for (const routeObject of routeObjects) {
    const rebasedRoute = rebaseRoute(routeObject, prefix);
    if (rebasedRoute !== null) rebasedRoutes.push(rebasedRoute);
  }
  return rebasedRoutes;
}

/**
 * The path a descendant router sees for `path`, or `null` when the path lives
 * outside the section. Relative paths come back unchanged.
 */
function rebasePath(path: string, prefix: string): string | null {
  const isAbsolute = path.startsWith("/");
  if (!isAbsolute) return path;
  if (prefix === "/") return path;
  if (path === prefix || path === `${prefix}/`) return "/";
  if (path.startsWith(`${prefix}/`)) return path.slice(prefix.length);
  return null;
}

function rebaseRoute(
  routeObject: RouteObject,
  prefix: string,
): RouteObject | null {
  if (routeObject.index === true) return { ...routeObject };

  let rebasedPath: string | undefined;
  if (routeObject.path !== undefined) {
    const sectionPath = rebasePath(routeObject.path, prefix);
    if (sectionPath === null) return null;
    rebasedPath = sectionPath;
  }

  const originalChildren = routeObject.children;
  if (originalChildren === undefined) {
    return { ...routeObject, path: rebasedPath };
  }

  const rebasedChildren = rebaseRouteList(originalChildren, prefix);
  const isPathlessLayout = routeObject.path === undefined;
  const hasLostEveryChild =
    originalChildren.length > 0 && rebasedChildren.length === 0;
  if (isPathlessLayout && hasLostEveryChild) return null;

  return { ...routeObject, path: rebasedPath, children: rebasedChildren };
}
