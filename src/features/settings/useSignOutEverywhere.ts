import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../app/providers/authContext";
import { useDemoMode } from "../../app/providers/DemoModeProvider";
import { useToast } from "../../shared/components/feedback/useToast";
import { useTranslation } from "../../shared/i18n/useTranslation";
import { logError } from "../../shared/observability/logger";
import { routes } from "../../app/routeMap";
import { postLogoutAll } from "./api/account.api";
import {
  settingWriteErrorCopy,
  signOutEverywhereErrorCopy,
} from "./settingsActionErrors";

/**
 * "Sign out everywhere", one act: `POST /auth/logout-all` ends every session
 * the account holds and clears this browser's auth and CSRF cookies, then
 * the client drops its own session state and lands the member on the
 * homepage, exactly where the account menu's sign-out leaves them.
 *
 * Order matters. The server call goes FIRST and only a confirmed
 * `{ ok: true }` signs this device out locally, because a signed-out UI over
 * sessions that are all still live is the opposite of what this control
 * promises, to the member least able to afford it (SEC-155). Every other
 * outcome keeps the member signed in here, keeps the dialog open so they can
 * retry, and names the cause (`signOutEverywhereErrorCopy`). Demo mode has no
 * backend, so it just signs out locally.
 */
export function useSignOutEverywhere() {
  const { t } = useTranslation();
  const { showToast } = useToast();
  const { demoMode } = useDemoMode();
  const navigate = useNavigate();
  const { signOut } = useAuth();
  const [isConfirming, setIsConfirming] = useState(false);
  const [isSigningOut, setIsSigningOut] = useState(false);

  async function signOutEverywhere() {
    setIsSigningOut(true);
    try {
      const result = demoMode ? { ok: true as const } : await postLogoutAll();
      if (!result.ok) {
        logError(new Error("Sign out everywhere was not confirmed"), {
          where: "SessionsPage.signOutEverywhere",
          status: result.status,
          code: result.code,
        });
        const cause = signOutEverywhereErrorCopy(result);
        showToast(t(cause.key, cause.values), "error");
        return;
      }
      setIsConfirming(false);
      signOut();
      void navigate(routes.homepage, { replace: true });
      showToast(t("settings:sessions.toast.signedOutEverywhere"), "success");
    } catch (error) {
      logError(error, { where: "SessionsPage.signOutEverywhere" });
      const cause = settingWriteErrorCopy(error);
      showToast(t(cause.key, cause.values), "error");
    } finally {
      setIsSigningOut(false);
    }
  }

  return {
    isConfirming,
    isSigningOut,
    openConfirm: () => setIsConfirming(true),
    closeConfirm: () => setIsConfirming(false),
    signOutEverywhere,
  };
}
