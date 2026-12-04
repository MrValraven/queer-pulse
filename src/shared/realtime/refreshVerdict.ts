import { readLastRefreshSettlement, type RefreshOutcome } from "../api/client";

/** The outcome of a refresh that settled at or after `startedAt`; null when none did. */
export function refreshOutcomeSince(startedAt: number): RefreshOutcome | null {
  const settlement = readLastRefreshSettlement();
  return settlement !== null && settlement.settledAt >= startedAt
    ? settlement.outcome
    : null;
}

/**
 * Only the server rejecting the refresh with 401 says the session is gone:
 * the backend refuses a dead session on `/auth/refresh` with 401 alone. A 403
 * there comes from the CSRF guard (a token fetch that failed and left the
 * retry headerless), so like a 429, a 5xx, a network fault or an abandoned
 * lock wait it says nothing about the session, and the socket reconnects.
 * The same rule as `isSessionRefusedByServer` in the API client.
 */
export function isSessionRejected(outcome: RefreshOutcome | null): boolean {
  return outcome?.kind === "rejected" && outcome.status === 401;
}
