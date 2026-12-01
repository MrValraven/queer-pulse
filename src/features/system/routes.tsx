import { Route } from "react-router-dom";
import { routes } from "../../app/routeMap";
import { lazyNamed } from "../../app/routeHelpers";
// Static on purpose: OfflineGate already pulls OfflinePage into the entry shell
// so it renders without network (see OfflineGate), which makes a lazy load pointless.
import { OfflinePage } from "./OfflinePage";

const MaintenancePage = lazyNamed(
  () => import("./MaintenancePage"),
  "MaintenancePage",
);
const PwaPromptPage = lazyNamed(
  () => import("./PwaPromptPage"),
  "PwaPromptPage",
);
const AccountBannedPage = lazyNamed(
  () => import("./AccountBannedPage"),
  "AccountBannedPage",
);
const AccountLockedPage = lazyNamed(
  () => import("./AccountLockedPage"),
  "AccountLockedPage",
);
const AccountSuspendedPage = lazyNamed(
  () => import("./AccountSuspendedPage"),
  "AccountSuspendedPage",
);
const InviteExpiredPage = lazyNamed(
  () => import("./InviteExpiredPage"),
  "InviteExpiredPage",
);
const VerificationNeededPage = lazyNamed(
  () => import("./VerificationNeededPage"),
  "VerificationNeededPage",
);
const StatusPage = lazyNamed(() => import("./StatusPage"), "StatusPage");
const GenesisPage = lazyNamed(() => import("./GenesisPage"), "GenesisPage");

/** System, error & account-state screens, plus the one-time founder bootstrap. */
export function systemRoutes() {
  return (
    <>
      <Route path={routes.maintenance} element={<MaintenancePage />} />
      <Route path={routes.offline} element={<OfflinePage />} />
      <Route path={routes.pwaPrompt} element={<PwaPromptPage />} />
      <Route path={routes.accountBanned} element={<AccountBannedPage />} />
      <Route path={routes.accountLocked} element={<AccountLockedPage />} />
      <Route
        path={routes.accountSuspended}
        element={<AccountSuspendedPage />}
      />
      <Route
        path={routes.inviteExpired}
        element={<InviteExpiredPage preview />}
      />
      <Route
        path={routes.verificationNeeded}
        element={<VerificationNeededPage />}
      />
      <Route path={routes.status} element={<StatusPage />} />
      <Route path={routes.genesis} element={<GenesisPage />} />
    </>
  );
}
