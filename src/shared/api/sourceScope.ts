import { isPrerendering } from "../prerender";

/**
 * Which adapter answers a feature's source port (see
 * `features/gatherings/api/useEventSource.tsx` and
 * `features/marketing/api/useDirectorySource.tsx`). It is cache identity and
 * nothing more: query keys carry it so a demo answer and a live answer never
 * share a cache entry. Hooks never read it to pick data; the adapter already
 * did that.
 */
export type SourceScope = "demo" | "live";

/** The boolean every existing query key already holds in its mode slot, so
 *  keys built from a scope match keys built from `useDemoMode()` byte for
 *  byte (callers outside the seam still build those). */
export function isDemoScope(scope: SourceScope): boolean {
  return scope === "demo";
}

export function scopeOf(isDemoMode: boolean): SourceScope {
  return isDemoMode ? "demo" : "live";
}

/** The pause a demo adapter takes before it answers a page-level read, so the
 *  prototype still shows its skeleton beat. Zero while the build prerenders
 *  (the snapshot must hold real content) and under the test runner. */
const DEMO_READ_DELAY_MS = 600;

export function demoReadDelayMs(): number {
  if (isPrerendering() || import.meta.env.MODE === "test") return 0;
  return DEMO_READ_DELAY_MS;
}

export function waitForDemoRead(): Promise<void> {
  const delayMs = demoReadDelayMs();
  if (delayMs === 0) return Promise.resolve();
  return new Promise((resolve) => setTimeout(resolve, delayMs));
}
