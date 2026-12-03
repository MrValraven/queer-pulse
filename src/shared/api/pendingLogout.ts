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
 * once) and every other tab of the app sees it. Demo mode never touches it.
 *
 * ENG-741: the marker names the session it means to end (`sessionId`, as
 * `GET /auth/me` reported it), and the logout carries that id, so the server
 * can only ever end that one session. A bound marker therefore survives a
 * sign-in (the next load still ends an abandoned old session and keeps the new
 * one). An unbound marker (no session id known, or a value written by an
 * older build) could end whatever session the browser holds, so every sign-in
 * clears it (`clearUnboundLogoutPending`).
 */
export const LOGOUT_PENDING_KEY = "qp.auth.logout-pending";

/** What a stored marker says: the session it means to end, when known. */
export type PendingLogout = { sessionId: string | null };

/**
 * ENG-749: the one marker a sign-out wrote, as its logout's answer later
 * settles it: the session it names, plus the time it was set (null for a
 * value an older build wrote). A logout's 2xx clears the stored marker only
 * when it is this one (see `clearLogoutPendingFor`).
 */
export type LogoutPendingMark = {
  sessionId: string | null;
  markedAt: number | null;
};

/**
 * Record that a logout of `sessionId` is on its way and not yet confirmed.
 * The value carries the time it was set, so every sign-out changes it and
 * fires a `storage` event in the other tabs (the cross-tab sign-out fallback
 * reads that), even when an older marker was still there. Returns the mark
 * it wrote, for the logout's answer to settle.
 */
export function markLogoutPending(sessionId: string | null): LogoutPendingMark {
  const mark: LogoutPendingMark = { sessionId, markedAt: Date.now() };
  safeStorage.set(LOGOUT_PENDING_KEY, JSON.stringify(mark));
  return mark;
}

/**
 * ENG-749: the stored marker with the time it was set, or `null` when none
 * waits. Reads session ids the same way as `readLogoutPending`; a value this
 * build did not write has no `markedAt`.
 */
export function readLogoutPendingMark(): LogoutPendingMark | null {
  const pendingLogout = readLogoutPending();
  if (pendingLogout === null) return null;
  let markedAt: number | null = null;
  try {
    const parsed: unknown = JSON.parse(
      safeStorage.get(LOGOUT_PENDING_KEY) ?? "null",
    );
    if (typeof parsed === "object" && parsed !== null) {
      const stored = (parsed as { markedAt?: unknown }).markedAt;
      if (typeof stored === "number") markedAt = stored;
    }
  } catch {
    // Unreadable: no time known.
  }
  return { sessionId: pendingLogout.sessionId, markedAt };
}

/**
 * The pending logout, or `null` when none waits. A value this build did not
 * write (the bare timestamp older builds stored, or anything unreadable)
 * reads as unbound.
 */
export function readLogoutPending(): PendingLogout | null {
  const stored = safeStorage.get(LOGOUT_PENDING_KEY);
  if (stored === null) return null;
  try {
    const parsed: unknown = JSON.parse(stored);
    if (typeof parsed === "object" && parsed !== null) {
      const { sessionId } = parsed as { sessionId?: unknown };
      if (typeof sessionId === "string" && sessionId.length > 0) {
        return { sessionId };
      }
    }
  } catch {
    // Unreadable: treated as unbound below.
  }
  return { sessionId: null };
}

/**
 * A sign-in began or completed: forget a pending logout that names no
 * session, since it could end the new one. A bound marker stays, because its
 * logout can only end the session it names.
 */
export function clearUnboundLogoutPending(): void {
  if (readLogoutPending()?.sessionId === null) clearLogoutPending();
}

/** Forget the pending logout: the server confirmed it. */
export function clearLogoutPending(): void {
  safeStorage.remove(LOGOUT_PENDING_KEY);
}

/**
 * ENG-749: the server confirmed the logout `settled` named, so forget the
 * stored marker only when it is about that same logout. A later sign-out may
 * have replaced the marker while this logout was in flight, and that newer
 * marker must stay until its own logout is confirmed.
 *
 * A bound logout ended the session it named, so any marker naming that
 * session is settled. An unbound logout names no session, so it settles only
 * the exact marker it was sent for (same `markedAt`).
 */
export function clearLogoutPendingFor(settled: LogoutPendingMark): void {
  const stored = readLogoutPendingMark();
  if (stored === null) return;
  const isSameLogout =
    settled.sessionId !== null
      ? stored.sessionId === settled.sessionId
      : stored.sessionId === null && stored.markedAt === settled.markedAt;
  if (isSameLogout) clearLogoutPending();
}

/** Whether a sign-out on this device still waits for the server's answer. */
export function isLogoutPending(): boolean {
  return safeStorage.get(LOGOUT_PENDING_KEY) !== null;
}

/**
 * Settle the marker from a logout request's result: a 2xx clears the marker
 * `settled` names (ENG-749: a marker a later sign-out wrote stays), any
 * failure keeps it for the next app load to retry.
 */
export function settleLogoutPending(
  result: UnversionedPostResult,
  settled: LogoutPendingMark,
): void {
  if (result.ok) clearLogoutPendingFor(settled);
}
