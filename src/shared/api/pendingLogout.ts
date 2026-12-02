import { safeStorage } from "../storage/safeStorage";
import type { UnversionedPostResult } from "./client";

/**
 * A sign-out whose logout request the server has not confirmed yet.
 *
 * The session cookies are httpOnly, so this tab cannot drop them itself: only
 * `POST /auth/logout` ends the session. Sign-out and Quick Exit set this
 * marker BEFORE that request goes out and clear it once the server answers
 * 2xx. A request that failed (offline, a 5xx, a page that left first) leaves
 * the marker, and the next app load sends the logout again before it trusts
 * `/auth/me`, so a member who signed out is never signed straight back in.
 *
 * localStorage, so the marker outlives the tab (Quick Exit leaves the page at
 * once) and every other tab of the app sees it. Every sign-in start or
 * completion clears it, so a fresh session is never ended by a stale marker.
 * Demo mode never touches it.
 */
export const LOGOUT_PENDING_KEY = "qp.auth.logout-pending";

/**
 * Record that a logout is on its way and not yet confirmed. The value is the
 * time it was set, so every sign-out changes it and fires a `storage` event in
 * the other tabs (the cross-tab sign-out fallback reads that), even when an
 * older marker was still there.
 */
export function markLogoutPending(): void {
  safeStorage.set(LOGOUT_PENDING_KEY, String(Date.now()));
}

/** Forget the pending logout: the server confirmed it, or a sign-in began. */
export function clearLogoutPending(): void {
  safeStorage.remove(LOGOUT_PENDING_KEY);
}

/** Whether a sign-out on this device still waits for the server's answer. */
export function isLogoutPending(): boolean {
  return safeStorage.get(LOGOUT_PENDING_KEY) !== null;
}

/**
 * Settle the marker from a logout request's result: a 2xx clears it, any
 * failure keeps it for the next app load to retry.
 */
export function settleLogoutPending(result: UnversionedPostResult): void {
  if (result.ok) clearLogoutPending();
}
