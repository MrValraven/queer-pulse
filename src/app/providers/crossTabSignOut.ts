import { LOGOUT_PENDING_KEY } from "../../shared/api/pendingLogout";
import { logWarn } from "../../shared/observability/logger";

/**
 * Cross-tab sign-out (SEC-129). The session cookies are shared by every tab of
 * the app, so when one tab signs out (Sign out or Quick Exit) the others hold
 * a member whose session just ended: their user state, the bootstrap cached
 * with `staleTime: Infinity` and every other query. This channel tells them,
 * and each one runs its own local sign-out without sending another logout.
 *
 * A message posted on a BroadcastChannel never reaches the instance that sent
 * it, so one shared instance per tab both posts and listens. Where
 * BroadcastChannel is missing, the `storage` event of the pending-logout
 * marker stands in: `markLogoutPending` writes a new value on every sign-out,
 * and the other tabs see the change.
 */
export const AUTH_CHANNEL_NAME = "qp.auth";

type SignedOutListener = () => void;

const signedOutListeners = new Set<SignedOutListener>();

/** The shared channel: undefined until first asked, null where unsupported. */
let authChannel: BroadcastChannel | null | undefined;

function isSignedOutMessage(data: unknown): boolean {
  return (
    typeof data === "object" &&
    data !== null &&
    (data as { type?: unknown }).type === "signed-out"
  );
}

function notifySignedOutListeners(): void {
  for (const listener of [...signedOutListeners]) {
    try {
      listener();
    } catch {
      logWarn("cross-tab sign-out listener failed");
    }
  }
}

function sharedAuthChannel(): BroadcastChannel | null {
  if (authChannel !== undefined) return authChannel;
  authChannel = null;
  try {
    if (typeof BroadcastChannel === "undefined") return null;
    const channel = new BroadcastChannel(AUTH_CHANNEL_NAME);
    channel.onmessage = (event: MessageEvent) => {
      if (isSignedOutMessage(event.data)) notifySignedOutListeners();
    };
    authChannel = channel;
  } catch {
    authChannel = null;
  }
  return authChannel;
}

/**
 * Tell every other open tab of the app that this one signed out. Best-effort:
 * without BroadcastChannel the pending-logout marker's `storage` event
 * carries the news.
 */
export function announceSignedOut(): void {
  try {
    sharedAuthChannel()?.postMessage({ type: "signed-out" });
  } catch {
    // Best-effort: the marker's storage event still reaches the other tabs.
  }
}

/**
 * Run `listener` when ANOTHER tab of the app signs out. Returns the
 * unsubscribe function.
 */
export function subscribeToCrossTabSignOut(
  listener: SignedOutListener,
): () => void {
  signedOutListeners.add(listener);
  const hasChannel = sharedAuthChannel() !== null;
  if (hasChannel || typeof window === "undefined") {
    return () => {
      signedOutListeners.delete(listener);
    };
  }
  const handleStorage = (event: StorageEvent) => {
    if (event.key === LOGOUT_PENDING_KEY && event.newValue !== null) {
      listener();
    }
  };
  window.addEventListener("storage", handleStorage);
  return () => {
    signedOutListeners.delete(listener);
    window.removeEventListener("storage", handleStorage);
  };
}

/** Tests only: close the shared channel so the next test opens a fresh one. */
export function resetCrossTabSignOutForTests(): void {
  try {
    authChannel?.close();
  } catch {
    // Already closed.
  }
  authChannel = undefined;
  signedOutListeners.clear();
}
