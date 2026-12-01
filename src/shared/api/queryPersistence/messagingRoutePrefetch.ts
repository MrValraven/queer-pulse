import { loadRouteChunk } from "../../../app/routeHelpers";
import { routes } from "../../../app/routeMap";
import { isSpeculationUnwelcome } from "../../../app/speculationPreference";

/**
 * PRD-375: warm the `/messages` route chunk into the browser's (and, once it
 * fetches, the service worker's runtime `qp-assets`) cache for a signed-in
 * member, so a device holding a saved offline inbox can still open it without
 * a network round trip for the chunk itself. `/messages` is deliberately left
 * out of the precache diet (see `vite.config.ts`/`sw.ts`), so without this it
 * is only ever fetched by actually visiting the route.
 *
 * Goes through `loadRouteChunk()`, the same entry point `RoutePrefetcher`
 * (`src/app/routePrefetch.tsx`) warms on hover/focus/touch and idle for the
 * installed tab bar: the app's one prefetch mechanism. `MessagesPage`'s
 * `lazyNamed(..., routes.messages)` call (`src/features/messages/routes.tsx`)
 * registers the page loader; when the route table holding it has not loaded
 * yet, `loadRouteChunk` loads the section chunk that owns `/messages` first and
 * then the page. The thread pane is not a separate chunk, so warming this one
 * route covers the whole messages surface.
 *
 * Deferred to idle time (`requestIdleCallback`, with a `setTimeout` fallback
 * where that API is missing, e.g. Safari <16.4) and skipped on Data Saver or
 * a 2g-class connection via `isSpeculationUnwelcome()` (`speculationPreference.ts`,
 * shared with `RoutePrefetcher`), so this never competes with the app's own
 * boot work or spends bytes a member's connection settings say not to.
 */
let hasWarmedMessagesRouteChunk = false;
/** True from the moment a warm is scheduled until its load settles, so a call
 *  arriving in between joins the one already underway, without queuing a
 *  second one. */
let isWarmScheduled = false;

/** A few seconds: generous enough that idle time almost always arrives first,
 *  short enough that a busy tab still warms the chunk well before a member
 *  could plausibly go offline and open Messages. Mirrors the idle timeout
 *  `RoutePrefetcher` uses for the tab bar. */
const IDLE_FALLBACK_TIMEOUT_MS = 4_000;

function scheduleIdleWork(run: () => void): void {
  const hasIdleCallback = typeof window.requestIdleCallback === "function";
  if (hasIdleCallback) {
    window.requestIdleCallback(run, { timeout: IDLE_FALLBACK_TIMEOUT_MS });
    return;
  }
  window.setTimeout(run, IDLE_FALLBACK_TIMEOUT_MS);
}

export function prefetchMessagesRouteChunk(): void {
  if (hasWarmedMessagesRouteChunk || isWarmScheduled) return;
  isWarmScheduled = true;
  scheduleIdleWork(() => {
    if (hasWarmedMessagesRouteChunk || isSpeculationUnwelcome()) {
      isWarmScheduled = false;
      return;
    }
    // Only latched once the page chunk actually loaded: a failed fetch, or
    // `routes.messages` missing from the registry (a registration bug), leaves
    // warming retryable on the next call this session. Speculative, so a
    // failure stays silent, the same contract `RoutePrefetcher` honours.
    void loadRouteChunk(routes.messages)
      .catch(() => false)
      .then((hasLoadedPage) => {
        isWarmScheduled = false;
        if (hasLoadedPage) hasWarmedMessagesRouteChunk = true;
      });
  });
}
