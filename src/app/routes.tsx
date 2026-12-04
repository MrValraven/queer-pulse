import { Suspense } from "react";
import { Navigate, Route, Routes, useLocation } from "react-router-dom";
import { RouteFallback } from "../shared/components/feedback/RouteFallback";
import { PageLoader } from "../shared/components/feedback/PageLoader";
import { ErrorBoundary } from "../shared/components/feedback/ErrorBoundary";
import { isPrerendering } from "../shared/prerender";
import { lazyNamed, loadRouteChunk } from "./routeHelpers";
import { routes } from "./routeMap";
import { LEGACY_REDIRECTS } from "./routes.redirects.data";
import { LegacyRedirect } from "./routes.redirects";
import {
  useAuthGateRedirect,
  isGatedPath,
  isGuestOnlyPath,
  isComingSoonPath,
  isQuizshowHostingPath,
  isQuizshowStaffPath,
} from "./authGate";
import { useAuth } from "./providers/authContext";
import { useStaffCapabilities } from "../features/admin/staffCapabilities/useStaffCapabilities";
import { useDemoMode } from "./providers/DemoModeProvider";
import { useReleaseStudioBootTheme } from "./providers/themeContext";
import { useRouteTransitionScope } from "../shared/components/layout/routeTransitionScope";

// The composition root. Each feature owns its <Route> registrations in
// `src/features/<feature>/routes.tsx`; this file assembles them in two levels
// so the route tables stay out of the entry chunk. The entry measured 883 kB
// with every table imported here: the tables themselves were 174 KiB, plus
// ~193 KiB of Vite preload bookkeeping for their lazy pages.
//
// Level one is this outer table. Its static routes (the homepage, culture, the
// legacy redirects and the two aliases) outrank every splat, so they always
// win. Next come the five section splats (`/studio/*`, `/admin/*`,
// `/cinema/*`, `/film/*`, `/magazine/*`): each mounts a lazy section chunk
// whose own table matches what is left of the path. Last comes `*`, the lazy
// RestRoutes chunk holding every other table and the 404 page.
//
// Level two is the tree inside each lazy chunk, ranked by react-router v7 as
// before: by path specificity (rank), never declaration order.
//
// `cultureRoutes` stays eager in this outer table because `/magazine/culture`
// and COMMISSION_INTEREST_PATH have to outrank the `/magazine/*` splat.
import { cultureRoutes } from "../features/culture/routes";
import { useIsQuizshowVisible } from "../features/quizshow/quizshowLaunch";

const HomePage = lazyNamed(
  () => import("../features/homepage/HomePage"),
  "HomePage",
  routes.homepage,
);
const StudioSectionRoutes = lazyNamed(
  () => import("../features/studio/StudioSectionRoutes"),
  "StudioSectionRoutes",
  `${routes.studio}/*`,
);
const AdminSectionRoutes = lazyNamed(
  () => import("../features/admin/AdminSectionRoutes"),
  "AdminSectionRoutes",
  `${routes.admin}/*`,
);
const CinemaSectionRoutes = lazyNamed(
  () => import("../features/cinema/CinemaSectionRoutes"),
  "CinemaSectionRoutes",
  `${routes.cinema}/*`,
);
const FilmSectionRoutes = lazyNamed(
  () => import("../features/cinema/CinemaSectionRoutes"),
  "FilmSectionRoutes",
  `${routes.film}/*`,
);
const MagazineSectionRoutes = lazyNamed(
  () => import("../features/magazine/MagazineSectionRoutes"),
  "MagazineSectionRoutes",
  `${routes.magazine}/*`,
);
const RestRoutes = lazyNamed(() => import("./RestRoutes"), "RestRoutes", "*");

/**
 * The path whose chunk a cold load should fetch: a legacy path's new home
 * when one is listed (that is where the visit ends up), otherwise the path
 * itself, with any query string or hash left off.
 */
function resolveDeepLinkPath(pathname: string): string {
  const legacyTarget = LEGACY_REDIRECTS.find(([from]) => from === pathname);
  const targetPath = legacyTarget ? legacyTarget[1] : pathname;
  return targetPath.split(/[?#]/)[0] || pathname;
}

// A cold deep link would otherwise wait for the first render to discover its
// section, then fetch the section, then the page: a waterfall. Start the
// section (or rest) chunk now, while the rest of the entry still evaluates;
// `loadRouteChunk` then fetches the page itself once the section registers
// it. Skipped for the homepage (eager in this table already) and for the
// prerender pass, which waits for the network to settle anyway. Speculative:
// `loadRouteChunk` never rejects, and the render path retries on its own.
if (typeof window !== "undefined" && !isPrerendering()) {
  const deepLinkPath = resolveDeepLinkPath(window.location.pathname);
  if (deepLinkPath !== routes.homepage) void loadRouteChunk(deepLinkPath);
}

/**
 * The Member Platform surface is now built. Remaining known links resolve to a
 * styled placeholder, and unknown paths fall through to it too, so no link 404s.
 */
export function AppRoutes() {
  // Walled-garden gate: bounce logged-out visitors off member-only routes to
  // sign-in (with a ?next= back-link). Public/marketing pages fall through.
  const { checking } = useAuth();
  // The staff home below follows the demo role switcher, like every staff
  // screen (see `useStaffCapabilities`).
  const { opensAdminHome } = useStaffCapabilities();
  const gateRedirect = useAuthGateRedirect();
  const liveLocation = useLocation();
  // A first load onto a Studio URL starts dark (ThemeProvider). If a gate
  // sends the visit out of Studio before a Studio page mounts, the member's
  // own theme comes back here.
  useReleaseStudioBootTheme(liveLocation.pathname);
  // Inside RouteTransition every plane is pinned to the route it was rendered
  // for, so the outgoing page keeps rendering ITSELF while it fades instead of
  // becoming a second copy of the page the member is arriving on (see
  // routeTransitionScope.ts). Outside one (tests, the prerender pass) the
  // router's own location is the only one there is.
  const transitionScope = useRouteTransitionScope();
  const location = transitionScope?.location ?? liveLocation;
  const { pathname } = location;
  // The fading ghost of the page just left must never steer the live app: a
  // redirect rendered there would fire a second navigation on top of the one
  // in flight. Its content still renders, so the fade shows the page leaving.
  const isExitingPlane = transitionScope ? !transitionScope.isPresent : false;
  const { demoMode } = useDemoMode();
  // Before the early returns below, so the hook order never changes.
  const isQuizshowVisible = useIsQuizshowVisible();
  // The Work & Economy surface isn't launched yet, so bounce its routes to the
  // roadmap, where a "Coming soon" card lists what's landing. Decided before the
  // auth checks because it doesn't depend on a session (the roadmap is public),
  // and inert in local dev (isComingSoonPath is false there) so the area stays
  // reachable while it's being built.
  if (isComingSoonPath(pathname)) {
    return isExitingPlane ? null : <Navigate to={routes.roadmap} replace />;
  }
  // While the live session is still being determined, hold gated routes on the
  // branded loader: showing the page (or bouncing to sign-in) prematurely would
  // flash. Guest-only auth screens are held too, so a signed-in member reloading
  // one doesn't flash the sign-in form before the redirect. Public/marketing
  // pages render immediately. It is the same full-screen PageLoader the route
  // Suspense fallback shows next, so the wait from session check to loaded
  // chunk reads as one loader.
  if (checking && (isGatedPath(pathname) || isGuestOnlyPath(pathname))) {
    return <PageLoader size="screen" />;
  }
  if (gateRedirect) {
    return isExitingPlane ? null : <Navigate to={gateRedirect} replace />;
  }
  // Pulse Live hosting is unlaunched: the early-access grant gates hosting
  // only (My games, game pages, the event screen, remote and print sheet). A
  // signed-in member without it goes to the roadmap from those paths, the same
  // place every other unlaunched surface lands, while `/play`, `/play/tv`,
  // `/play/remote` and `/play/:code` stay open to every signed-in member.
  // Signed out, the hosting paths and `/play` are gated (sign-in with `?next=`
  // kept), whereas `/play/:code` and `/play/tv` are public. Decided after the
  // `checking` hold above (which covers the gated paths) so a grant holder is
  // never bounced before `/auth/me` settles. Demo and `pnpm dev` always pass.
  if (!isQuizshowVisible && isQuizshowHostingPath(pathname)) {
    return isExitingPlane ? null : <Navigate to={routes.roadmap} replace />;
  }
  // The Pulse Live staff console (quiz templates). The role gate has already
  // run by this point: `gateRedirect` above sent anyone below moderator away,
  // so whoever is still here is staff. Staff without Pulse Live access leave,
  // since the backend `@Feature('quizshow')` guard refuses every templates
  // read for them: an admin lands on the admin home, and a moderator lands on
  // the queues console, because the admin home is admin-only.
  if (!isQuizshowVisible && isQuizshowStaffPath(pathname)) {
    const staffHome = opensAdminHome ? routes.admin : routes.adminQueues;
    return isExitingPlane ? null : <Navigate to={staffHome} replace />;
  }

  return (
    // Route-level boundary: a single broken page shows the branded fallback
    // without losing the app frame, and navigating away auto-resets it.
    <ErrorBoundary level="route" resetKey={pathname}>
      <Suspense fallback={<RouteFallback />}>
        <Routes location={location}>
          <Route path={routes.homepage} element={<HomePage />} />

          {/* Lazy sections. Each chunk renders its own table under the
              splat, with a section 404 for paths it does not know. */}
          <Route
            path={`${routes.studio}/*`}
            element={<StudioSectionRoutes />}
          />
          <Route path={`${routes.admin}/*`} element={<AdminSectionRoutes />} />
          <Route
            path={`${routes.cinema}/*`}
            element={<CinemaSectionRoutes />}
          />
          <Route path={`${routes.film}/*`} element={<FilmSectionRoutes />} />
          <Route
            path={`${routes.magazine}/*`}
            element={<MagazineSectionRoutes />}
          />

          {/* Eager, so its static `/magazine/culture` paths outrank the
              `/magazine/*` splat above. */}
          {cultureRoutes(demoMode)}

          {/* Legacy paths → new homes (keeps old links & design hrefs working).
              `LegacyRedirect`, never a bare `<Navigate>`: the query string and
              hash have to survive the hop, or `/article?id=some-slug` arrives
              at `/magazine/article` with no id and shows the not-found wall
              (PRD-100). */}
          {LEGACY_REDIRECTS.map(([from, to]) => (
            <Route
              key={from}
              path={from}
              element={<LegacyRedirect to={to} />}
            />
          ))}

          {/* Legacy aliases → canonical pages */}
          <Route
            path={routes.businessDirectory}
            element={<LegacyRedirect to={routes.directory} />}
          />
          <Route
            path={routes.spacesMap}
            element={<LegacyRedirect to={routes.map} />}
          />

          {/* Every other table, lazily. Its own `*` renders the 404 page for
              genuinely unknown paths. */}
          <Route path="*" element={<RestRoutes />} />
        </Routes>
      </Suspense>
    </ErrorBoundary>
  );
}
