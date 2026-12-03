import { useCallback, useEffect } from "react";
import { setSessionState } from "../../shared/api/client";
import {
  markLogoutPending,
  settleLogoutPending,
} from "../../shared/api/pendingLogout";
import { postLogout, type AuthUser } from "../../features/auth/api/auth.api";
import { logoutAndDetachPush } from "../../features/push/detachPushOnSignOut";
import {
  wipeMemberLocalData,
  wipeMemberSessionCaches,
} from "./wipeMemberLocalData";
import {
  announceSignedOut,
  subscribeToCrossTabSignOut,
} from "./crossTabSignOut";

type SignOutInput = {
  demoMode: boolean;
  /** The signed-in member's id (live), null when nobody is confirmed. */
  memberId: string | null;
  /**
   * The session this sign-out ends (`AuthUser.sessionId`), null when unknown.
   * The marker and the logout request both carry it (ENG-741).
   */
  sessionId: string | null;
  setPreparing: (preparing: boolean) => void;
  setLoggedIn: (loggedIn: boolean) => void;
  setUser: (user: AuthUser | null) => void;
};

/**
 * This tab's own sign-out, with no request: the client session state is
 * cleared before anything else, so a wipe step that fails can never leave the
 * member looking signed in on a device they asked to be signed out of. Then
 * every per-member trace in this browser goes (drafts, the DM outbox, Studio
 * memory, the story draft, recent searches, the issuer details), in demo and
 * live alike. Quick Exit runs the same wipe, so the two never drift. Live, the
 * persisted messaging cache and every authenticated query go last.
 */
function signOutLocally({
  demoMode,
  memberId,
  setPreparing,
  setLoggedIn,
  setUser,
}: Omit<SignOutInput, "sessionId">): void {
  setPreparing(false);
  const scopeId = demoMode ? "demo" : memberId;
  if (!demoMode) setSessionState("none");
  try {
    wipeMemberLocalData(scopeId);
  } finally {
    setLoggedIn(false);
    if (!demoMode) {
      setUser(null);
      wipeMemberSessionCaches();
    }
  }
}

/** A logout that threw: the marker stays for the next app load to retry. */
function keepLogoutPending(): void {}

/**
 * The member's own "Sign out". Live, the pending-logout marker is set before
 * the logout request goes out and cleared only on the server's 2xx, so a
 * request that fails (offline, a 5xx, a tab closed first) is sent again on the
 * next app load. Both are bound to the signed-in session, so neither can ever
 * end a session created after it (ENG-741). Every other open tab of the app
 * hears about it and signs itself out locally.
 */
export function useSignOut({
  demoMode,
  memberId,
  sessionId,
  setPreparing,
  setLoggedIn,
  setUser,
}: SignOutInput): () => void {
  return useCallback(() => {
    const logoutMark = demoMode ? null : markLogoutPending(sessionId);
    try {
      signOutLocally({
        demoMode,
        memberId,
        setPreparing,
        setLoggedIn,
        setUser,
      });
    } finally {
      if (logoutMark) {
        announceSignedOut();
        // One logout request goes out as soon as this device's push endpoint
        // is read (a local read, capped at a few hundred ms) and carries it,
        // so the backend removes the push row in the same request that
        // revokes the session (ENG-225). Its result settles this sign-out's
        // own marker only (ENG-749): a marker a later sign-out wrote stays.
        void logoutAndDetachPush((pushEndpoint?: string) =>
          postLogout(pushEndpoint, sessionId),
        ).then(
          (result) => settleLogoutPending(result, logoutMark),
          keepLogoutPending,
        );
      }
    }
  }, [demoMode, memberId, sessionId, setPreparing, setLoggedIn, setUser]);
}

/**
 * Live: when ANOTHER tab of the app signs out (Sign out or Quick Exit), this
 * tab runs its own local sign-out with no second logout request. Without it
 * a shared device keeps showing the previous member's feed and profile in
 * every other open tab (SEC-129).
 */
export function useCrossTabSignOut({
  demoMode,
  memberId,
  setPreparing,
  setLoggedIn,
  setUser,
}: SignOutInput): void {
  useEffect(() => {
    if (demoMode) return;
    return subscribeToCrossTabSignOut(() => {
      signOutLocally({
        demoMode,
        memberId,
        setPreparing,
        setLoggedIn,
        setUser,
      });
    });
  }, [demoMode, memberId, setPreparing, setLoggedIn, setUser]);
}
