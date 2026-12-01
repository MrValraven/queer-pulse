import { lazy, Suspense, type ComponentType, type ReactNode } from "react";
import { matchPath } from "react-router-dom";
import { PageLoader } from "../shared/components/feedback/PageLoader";
import {
  reloadForStaleChunk,
  runSpeculativeImport,
} from "../shared/lib/staleChunkReload";
import { logWarn } from "../shared/observability/logger";

/**
 * Wrap an auth/onboarding route element in its own Suspense boundary so its
 * lazy chunk loads behind the bare full-screen {@link PageLoader}: the same
 * loader RouteFallback shows, without the previous page's shell-frame hold
 * that RouteFallback adds, since the auth screens render with no nav.
 */
export const auth = (element: ReactNode) => (
  <Suspense fallback={<PageLoader size="screen" />}>{element}</Suspense>
);

/**
 * A stale tab's dynamic `import()` for a route chunk 404s whenever the chunk it
 * asked for no longer exists on the server: a dev-server restart or dependency
 * re-optimization locally, or a hashed filename that changed after a prod
 * redeploy. Either way the fix is the same: reload once to pick up the current
 * build, rather than leaving the member stuck on the route's ErrorBoundary.
 *
 * The decision itself is `reloadForStaleChunk`, shared with the
 * `vite:preloadError` listener in `main.tsx`. That listener only covers Vite's
 * production preload helper, so this path is what catches a failed import in
 * dev; sharing one cooldown guard means the two can never fire for the same
 * failure and then disagree on what a second failure should do.
 *
 * This is also the user-initiated path that stays covered while a speculative
 * import is pending: the global listener stands aside during that window (see
 * `runSpeculativeImport`), so the import rejects here and this catch makes
 * the reload decision itself.
 */
function loadChunkWithRetry<Module>(
  loader: () => Promise<Module>,
): Promise<Module> {
  return loader().catch((error: unknown) => {
    // Blocked: we already reloaded for this within the cooldown, so a genuinely
    // broken chunk surfaces its error instead of looping.
    if (!reloadForStaleChunk()) throw error;
    // A reload is underway — never resolve, so nothing renders in the meantime.
    return new Promise<Module>(() => {});
  });
}

/**
 * Route path pattern → the raw `import()` for the chunk that serves it.
 *
 * Populated at module-eval time by the `prefetchFor` argument to
 * {@link lazyNamed} below, when the module holding that call evaluates.
 * `routePrefetch.ts` reads it to warm a destination's chunk on hover / focus /
 * touch, so the click that follows renders the page's own frame and skeletons
 * immediately instead of a spinner behind a network round trip.
 *
 * Section splats: the big sections (Studio, Admin, Cinema, Magazine) and the
 * catch-all rest table are lazy chunks of their own, so their page patterns
 * only land here once that section chunk has evaluated. The section component
 * itself registers under a splat pattern (`/studio/*`, or `*` for the rest
 * table). {@link registeredChunkLoaders} hands splats out after every page
 * pattern, and {@link loadRouteChunk} loads the section first when no page
 * pattern is known yet, then looks again for the page it now registered.
 *
 * Deliberately the *raw* loader, never {@link loadChunkWithRetry}: a prefetch is
 * speculative, and a failed one must stay silent so the tab keeps running for
 * someone who has not navigated anywhere. {@link loadRouteChunk} runs each of
 * these loaders through `runSpeculativeImport` for the same reason, which
 * keeps the global `vite:preloadError` listener in `main.tsx` from reloading.
 *
 * A route with no `prefetchFor` is not a bug — it simply behaves as it always
 * has (chunk fetched on click). Add the argument to a page when it turns out to
 * be one members reach often.
 */
const chunkLoadersByPattern = new Map<string, () => Promise<unknown>>();

/** A pattern ending in `*` claims a whole subtree: a section or the rest. */
function isSplatPattern(pattern: string): boolean {
  return pattern.endsWith("*");
}

/**
 * Sort rank for one pattern: page patterns first (literal before dynamic),
 * then splats from the longest to the shortest, so `*` alone comes last.
 */
function compareChunkPatterns(left: string, right: string): number {
  const isLeftSplat = isSplatPattern(left);
  const isRightSplat = isSplatPattern(right);
  if (isLeftSplat !== isRightSplat) return isLeftSplat ? 1 : -1;
  if (isLeftSplat) return right.length - left.length;
  return Number(left.includes(":")) - Number(right.includes(":"));
}

/**
 * Registered `[pattern, loader]` pairs, literal patterns first and section
 * splats last.
 *
 * The ordering matters when two patterns could claim one pathname: a literal
 * `/members/saved` and a dynamic `/members/:slug` both match `/members/saved`.
 * Handing the literal out first means the caller's "first match wins" picks the
 * chunk that will actually render. A section splat such as `/magazine/*` also
 * matches `/magazine`, so it comes after every page pattern, and a longer
 * splat comes before a shorter one (`/studio/*` before `*`).
 */
export function registeredChunkLoaders(): [string, () => Promise<unknown>][] {
  return [...chunkLoadersByPattern].sort(([left], [right]) =>
    compareChunkPatterns(left, right),
  );
}

/**
 * Load the chunk that renders `pathname`, resolving `true` once a page chunk
 * has loaded and `false` when nothing registered claims it or a load failed.
 *
 * A page pattern that matches is loaded straight away. When only a section
 * splat matches, the page patterns inside it are not registered yet, so the
 * section chunk loads first and the registry is scanned again for the page.
 * On that second pass only splats the section itself added are considered, so
 * a miss inside `/studio/*` never goes on to fetch the catch-all rest chunk.
 *
 * Speculative like every prefetch: it uses the raw loaders, each run through
 * `runSpeculativeImport` so a failed chunk never reloads the tab. It never
 * rejects: a failed load is logged through `logWarn` and resolves `false`, and
 * a load that resolves with no module (the shape a `vite:preloadError`
 * listener produces when it calls `preventDefault()`) also resolves `false`.
 */
export async function loadRouteChunk(pathname: string): Promise<boolean> {
  const attemptedSplatPatterns = new Set<string>();
  let candidatePatterns: ReadonlySet<string> | null = null;
  try {
    for (;;) {
      const matchingLoaders = registeredChunkLoaders().filter(
        ([pattern]) => matchPath(pattern, pathname) !== null,
      );
      const pageMatch = matchingLoaders.find(
        ([pattern]) => !isSplatPattern(pattern),
      );
      if (pageMatch !== undefined) {
        const [, loadPage] = pageMatch;
        const pageModule = await runSpeculativeImport(loadPage);
        return pageModule !== undefined;
      }
      const knownPatterns = candidatePatterns;
      const splatMatch = matchingLoaders.find(
        ([pattern]) =>
          !attemptedSplatPatterns.has(pattern) &&
          (knownPatterns === null || !knownPatterns.has(pattern)),
      );
      if (splatMatch === undefined) return false;
      const [splatPattern, loadSection] = splatMatch;
      attemptedSplatPatterns.add(splatPattern);
      const patternsBeforeSection = new Set(chunkLoadersByPattern.keys());
      const sectionModule = await runSpeculativeImport(loadSection);
      if (sectionModule === undefined) return false;
      candidatePatterns = patternsBeforeSection;
    }
  } catch (error: unknown) {
    logWarn("Route chunk prefetch failed", { pathname, error });
    return false;
  }
}

/**
 * Collapse the repetitive
 * `lazy(() => import(...).then((module) => ({ default: module.X })))` boilerplate:
 * name the export once and get a code-split component back.
 *
 * Shared by every per-feature route module so each feature can declare its own
 * lazily-loaded page components with the same terse call. Wraps the import in
 * {@link loadChunkWithRetry} so a stale/missing chunk self-heals with a reload
 * instead of tripping the route ErrorBoundary.
 *
 * `prefetchFor` names the route path pattern(s) this component is registered
 * under in the `<Route>` below — pass the same `routes.*` expression, so the two
 * cannot drift apart silently. See {@link chunkLoadersByPattern}.
 */
export function lazyNamed<
  Name extends string,
  Module extends Record<Name, ComponentType>,
>(loader: () => Promise<Module>, name: Name, prefetchFor?: string | string[]) {
  if (prefetchFor !== undefined) {
    const patterns =
      typeof prefetchFor === "string" ? [prefetchFor] : prefetchFor;
    for (const pattern of patterns) chunkLoadersByPattern.set(pattern, loader);
  }
  return lazy(() =>
    loadChunkWithRetry(loader).then((module) => ({
      default: module[name],
    })),
  );
}
