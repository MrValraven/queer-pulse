import { Route } from "react-router-dom";
import { lazyNamed } from "../../app/routeHelpers";

const ModPanelPage = lazyNamed(() => import("./ModPanelPage"), "ModPanelPage");

/**
 * The community mod panel route. It lives outside the `/admin` prefix, so it
 * sits apart from `adminRoutes()` (loaded lazily under `/admin/*`) and is
 * mounted by the catch-all rest routes.
 */
export function modPanelRoutes() {
  return <Route path="/mod/:slug" element={<ModPanelPage />} />;
}
