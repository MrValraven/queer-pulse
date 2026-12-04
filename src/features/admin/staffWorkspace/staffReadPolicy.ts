/** How long a server-kept staff read stays fresh before it reads again. */
export const STAFF_LIVE_STALE_MS = 30_000;

/** The `staleTime` of a staff workspace read: a server-kept read goes stale
 *  after `STAFF_LIVE_STALE_MS`; a read kept in the browser never does. */
export function staffReadStaleTimeMs(isServerKept: boolean): number {
  return isServerKept ? STAFF_LIVE_STALE_MS : Number.POSITIVE_INFINITY;
}
