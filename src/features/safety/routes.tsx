import { Route } from "react-router-dom";
import { businessPath, routes } from "../../app/routeMap";
import { lazyNamed } from "../../app/routeHelpers";
import { ParamRedirect } from "../../app/routes.redirects";

const HateCrimePage = lazyNamed(
  () => import("./HateCrimePage"),
  "HateCrimePage",
);
const ReportPage = lazyNamed(() => import("./ReportPage"), "ReportPage");
const ReportingGuidePage = lazyNamed(
  () => import("./ReportingGuidePage"),
  "ReportingGuidePage",
);
const BlockMutePage = lazyNamed(
  () => import("./BlockMutePage"),
  "BlockMutePage",
);
const AppealOutcomePage = lazyNamed(
  () => import("./AppealOutcomePage"),
  "AppealOutcomePage",
);
const AppealSubmitPage = lazyNamed(
  () => import("./AppealSubmitPage"),
  "AppealSubmitPage",
);
const MyReportsPage = lazyNamed(
  () => import("./MyReportsPage"),
  "MyReportsPage",
);

/** Safety & trust-and-safety surfaces: hate-crime reporting, the reporting
 *  guide, block/mute, appeals, and the member's own reports. Also holds the
 *  param redirects for the retired safe-space detail URLs; the bare
 *  `/local/safe-spaces` path redirects through `LEGACY_REDIRECTS`. */
export function safetyRoutes() {
  return (
    <>
      <Route path={routes.hateCrime} element={<HateCrimePage />} />
      <Route path={routes.report} element={<ReportPage />} />
      <Route path={routes.reporting} element={<ReportingGuidePage />} />
      {/* An `/account/*` path registered from its own DOMAIN's route file, the
          same way `cards/routes.tsx` owns `/account/cards`: the reports the
          member filed are a safety surface that happens to live behind the
          account gate. */}
      <Route path={routes.myReports} element={<MyReportsPage />} />
      <Route path={routes.blockMute} element={<BlockMutePage />} />
      <Route path={routes.appealSubmit} element={<AppealSubmitPage />} />
      <Route path={routes.appealOutcome} element={<AppealOutcomePage />} />
      {/* Retired safe-space detail URLs: the space's trust section lives on
          its directory detail page, so old links land there. */}
      <Route
        path="/local/safe-spaces/:slug"
        element={<ParamRedirect build={(p) => businessPath(p.slug ?? "")} />}
      />
      <Route
        path="/safe-space/:slug"
        element={<ParamRedirect build={(p) => businessPath(p.slug ?? "")} />}
      />
    </>
  );
}
