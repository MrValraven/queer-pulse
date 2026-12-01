/**
 * The single stale-deploy recovery policy.
 *
 * After a new build ships, a still-open tab's lazy-route `import()` asks for a
 * hashed filename that no longer exists. One full reload picks up the current
 * build; without it the member lands on the route's crash panel. The same thing
 * happens locally on a dev-server restart or a dependency re-optimization.
 *
 * There used to be two implementations of this — the `vite:preloadError`
 * listener in `main.tsx` and `loadChunkWithRetry` in `app/routeHelpers.tsx` —
 * each with its own sessionStorage key and its own cooldown policy. Both could
 * fire for the same failure and then disagree about whether a SECOND failure
 * should reload again. One guard, shared by both entry points, ends that.
 *
 * The guard is a timestamp, not a flag: a genuinely broken chunk keeps failing
 * inside the cooldown and is allowed through to the ErrorBoundary, while a
 * later, unrelated stale deploy in the same long session still recovers.
 */
const RELOAD_KEY = "qp.staleChunkReloadAt";
const RELOAD_COOLDOWN_MILLISECONDS = 10_000;

function readLastReloadAt(): number {
  try {
    return Number(window.sessionStorage.getItem(RELOAD_KEY) ?? 0);
  } catch {
    // Private-mode / blocked storage: treat it as "never reloaded". We accept
    // the small risk of a second attempt rather than showing the crash panel.
    return 0;
  }
}

/**
 * Reload once to pick up the current build.
 *
 * Returns `true` when the reload was started (the caller should stop handling
 * the failure), `false` when the cooldown blocked it (the caller should let the
 * error surface normally).
 */
export function reloadForStaleChunk(): boolean {
  const lastReloadAt = readLastReloadAt();
  if (Date.now() - lastReloadAt < RELOAD_COOLDOWN_MILLISECONDS) return false;
  try {
    window.sessionStorage.setItem(RELOAD_KEY, String(Date.now()));
  } catch {
    /* blocked storage — reload anyway, see readLastReloadAt */
  }
  window.location.reload();
  return true;
}

/**
 * How many speculative imports are in flight right now. It counts because
 * hover prefetch, the idle warm-up and the deep-link kick can overlap, and the
 * window must stay open until the last one settles.
 */
let pendingSpeculativeImportCount = 0;

/**
 * True while at least one {@link runSpeculativeImport} call is still pending.
 * The `vite:preloadError` listener in `main.tsx` reads it to stand aside.
 */
export function isSpeculativeImportPending(): boolean {
  return pendingSpeculativeImportCount > 0;
}

/**
 * Run a background `import()` that nobody is waiting on yet: a hover or idle
 * route prefetch, the deep-link kick in `app/routes.tsx`, or the Studio
 * player's background engine load.
 *
 * Vite 8 wraps every dynamic import in `__vitePreload`, which dispatches
 * `vite:preloadError` on failure. If the global listener reloaded for that,
 * a flaky connection would reload the whole tab while the member is typing a
 * DM, and calling `preventDefault()` makes the import resolve with `undefined`,
 * so a caller reading `module.X` would throw a TypeError. While this wrapper
 * is pending the listener does nothing, the import rejects normally, and the
 * speculative caller swallows the rejection.
 *
 * Trade-off: during that window, a user-initiated chunk failure that happens
 * to overlap is also left alone by the global listener. That is acceptable
 * because user-initiated loads carry their own recovery. Route renders go
 * through `lazyNamed` in `app/routeHelpers.tsx`, whose `loadChunkWithRetry`
 * catches the rejection and calls {@link reloadForStaleChunk} itself, and the
 * Studio player's user-triggered engine load calls {@link reloadForStaleChunk}
 * on its own failure path.
 */
export async function runSpeculativeImport<ModuleShape>(
  load: () => Promise<ModuleShape>,
): Promise<ModuleShape> {
  pendingSpeculativeImportCount += 1;
  try {
    return await load();
  } finally {
    pendingSpeculativeImportCount -= 1;
  }
}
