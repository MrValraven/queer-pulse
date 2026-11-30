import { Suspense } from "react";
import { Navigate, Route, Routes, useLocation } from "react-router-dom";
import { RouteFallback } from "../shared/components/feedback/RouteFallback";
import { PageLoader } from "../shared/components/feedback/PageLoader";
import { ErrorBoundary } from "../shared/components/feedback/ErrorBoundary";
import { lazyNamed } from "./routeHelpers";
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
import { useDemoMode } from "./providers/DemoModeProvider";
import { useReleaseStudioBootTheme } from "./providers/themeContext";
import { useRouteTransitionScope } from "../shared/components/layout/routeTransitionScope";

// Per-feature route groups. Each feature owns its own <Route> registrations in
// `src/features/<feature>/routes.tsx`; this file is the thin composition root
// that assembles them under one <Routes> tree. Ordering across groups is
// behaviour-neutral: react-router v7 matches by path specificity (rank), not
// declaration order, and there are no equal-rank path collisions across groups.
import { memberRoutes } from "../features/members/routes";
import { subprofileRoutes } from "../features/subprofiles/routes";
import { cardRoutes } from "../features/cards/routes";
import { connectRoutes } from "../features/connect/routes";
import { communityRoutes } from "../features/community/routes";
import { feedRoutes } from "../features/feed/routes";
import { messagesRoutes } from "../features/messages/routes";
import { notificationsRoutes } from "../features/notifications/routes";
import { communitiesRoutes } from "../features/communities/routes";
import { gatheringRoutes } from "../features/gatherings/routes";
import { goTogetherRoutes } from "../features/goTogether/routes";
import { myEventsRoutes } from "../features/myevents/routes";
import { magazineRoutes } from "../features/magazine/routes";
import { topicRoutes } from "../features/topics/routes";
import { cultureRoutes } from "../features/culture/routes";
import { marketingRoutes } from "../features/marketing/routes";
import { resourceRoutes } from "../features/resources/routes";
import { safetyRoutes } from "../features/safety/routes";
import { authRoutes } from "../features/auth/routes";
import { onboardingRoutes } from "../features/onboarding/routes";
import { economyRoutes } from "../features/economy/routes";
import { cinemaRoutes } from "../features/cinema/routes";
import { useCinemaAccess } from "../features/cinema/api/useCinemaAccess";
import { studioRoutes } from "../features/studio/routes";
import { useStudioAccess } from "../features/studio/api/useStudioAccess";
import { forumRoutes } from "../features/forum/routes";
import { settingsRoutes } from "../features/settings/routes";
import { governanceRoutes } from "../features/governance/routes";
import { systemRoutes } from "../features/system/routes";
import { adminRoutes } from "../features/admin/routes";
import { simulationRoutes } from "../features/simulations/routes";
import { quizshowRoutes } from "../features/quizshow/routes";
import { useIsQuizshowVisible } from "../features/quizshow/quizshowLaunch";

const HomePage = lazyNamed(
  () => import("../features/homepage/HomePage"),
  "HomePage",
  routes.homepage,
);
const NotFoundPage = lazyNamed(
  () => import("../pages/NotFoundPage"),
  "NotFoundPage",
);

/**
 * The Member Platform surface is now built. Remaining known links resolve to a
 * styled placeholder, and unknown paths fall through to it too, so no link 404s.
 */
export function AppRoutes() {
  // Walled-garden gate: bounce logged-out visitors off member-only routes to
  // sign-in (with a ?next= back-link). Public/marketing pages fall through.
  const { checking, role } = useAuth();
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
  const studioAccess = useStudioAccess();
  const cinemaAccess = useCinemaAccess();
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
    const staffHome = role === "admin" ? routes.admin : routes.adminQueues;
    return isExitingPlane ? null : <Navigate to={staffHome} replace />;
  }

  return (
    // Route-level boundary: a single broken page shows the branded fallback
    // without losing the app frame, and navigating away auto-resets it.
    <ErrorBoundary level="route" resetKey={pathname}>
      <Suspense fallback={<RouteFallback />}>
        <Routes location={location}>
          <Route path={routes.homepage} element={<HomePage />} />

          {feedRoutes()}
          {memberRoutes()}
          {subprofileRoutes()}
          {cardRoutes()}
          {connectRoutes()}
          {myEventsRoutes()}
          {communityRoutes()}
          {messagesRoutes()}
          {notificationsRoutes()}
          {communitiesRoutes()}
          {gatheringRoutes(demoMode)}
          {quizshowRoutes()}
          {goTogetherRoutes()}
          {magazineRoutes()}
          {topicRoutes()}
          {cultureRoutes(demoMode)}
          {marketingRoutes()}
          {governanceRoutes()}
          {resourceRoutes()}
          {safetyRoutes()}
          {authRoutes()}
          {onboardingRoutes()}
          {economyRoutes()}
          {cinemaRoutes({
            demoMode,
            hasCinemaAccess: cinemaAccess.hasAccess,
            isCinemaAccessPending: cinemaAccess.isPending,
          })}
          {studioRoutes({
            demoMode,
            hasStudioAccess: studioAccess.hasAccess,
            isStudioAccessPending: studioAccess.isPending,
          })}
          {forumRoutes()}
          {settingsRoutes()}
          {systemRoutes()}
          {adminRoutes()}
          {simulationRoutes()}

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

          {/* Genuinely unknown paths → 404 */}
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </Suspense>
    </ErrorBoundary>
  );
}
