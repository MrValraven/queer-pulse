import { useCallback } from "react";
import {
  ApiError,
  isSessionRefusedByServer,
  refreshSession,
  setSessionState,
} from "../../shared/api/client";
import { fetchMe, type AuthUser } from "../../features/auth/api/auth.api";
import type { AuthErrorCode } from "./authContext";
import {
  adoptConfirmedMember,
  wipeAfterConfirmedSessionLoss,
} from "./wipeMemberLocalData";

type SessionRefreshInput = {
  demoMode: boolean;
  setUser: (user: AuthUser | null) => void;
  setLoggedIn: (loggedIn: boolean) => void;
  setAuthError: (error: AuthErrorCode | null) => void;
};

/**
 * The auth layer's explicit `refresh()` (after a role change, a vouch, a
 * genesis bootstrap). Extracted from `AuthProvider` so the provider stays
 * inside the 200-line rule.
 */
export function useSessionRefresh({
  demoMode,
  setUser,
  setLoggedIn,
  setAuthError,
}: SessionRefreshInput): () => Promise<void> {
  return useCallback(async () => {
    if (demoMode) return;
    // Share the on-401 single-flight + cross-tab lock (see `refreshSession`) so
    // an explicit refresh never races the automatic one and double-spends the
    // rotating token, which the backend would read as reuse and sign out every
    // session. A false result means the rotation failed: treat it as logged out.
    const refreshStartedAt = Date.now();
    const isRefreshed = await refreshSession();
    if (!isRefreshed) {
      setSessionState("none");
      setUser(null);
      setLoggedIn(false);
      // An involuntary loss the server confirmed. A network fault or a 5xx
      // keeps every store and cache.
      if (isSessionRefusedByServer(refreshStartedAt)) {
        wipeAfterConfirmedSessionLoss();
      }
      return;
    }
    const meStartedAt = Date.now();
    try {
      const confirmedUser = await fetchMe();
      setSessionState("active");
      adoptConfirmedMember(confirmedUser.id);
      setUser(confirmedUser);
      setLoggedIn(true);
      setAuthError(null);
    } catch (error: unknown) {
      // Only a confirmed 401 means the session is gone. A 5xx or a network
      // fault during a role-change refresh is transient: keeping the current
      // user avoids dumping the member on the sign-in page (and being bounced
      // off the page they were on) over a blip the next request recovers from.
      const isSignedOut = error instanceof ApiError && error.status === 401;
      if (!isSignedOut) {
        const status = error instanceof ApiError ? error.status : null;
        setAuthError(status ? { kind: "server", status } : { kind: "network" });
        return;
      }
      setSessionState("none");
      setUser(null);
      setLoggedIn(false);
      if (isSessionRefusedByServer(meStartedAt, error)) {
        wipeAfterConfirmedSessionLoss();
      }
    }
  }, [demoMode, setUser, setLoggedIn, setAuthError]);
}
