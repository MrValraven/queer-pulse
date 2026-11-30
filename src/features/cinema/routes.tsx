import { Navigate, Route } from "react-router-dom";
import { routes } from "../../app/routeMap";
import { lazyNamed } from "../../app/routeHelpers";
import { CinemaGateSkeleton } from "./CinemaGateSkeleton";
import { CinemaUngrantedPage } from "./CinemaUngrantedPage";

// The demo showcase pages, each reading its colocated `*.data` mock.
const CinemaPage = lazyNamed(() => import("./CinemaPage"), "CinemaPage");
const CinemaBrowsePage = lazyNamed(
  () => import("./CinemaBrowsePage"),
  "CinemaBrowsePage",
);
const CinemaCollectionsPage = lazyNamed(
  () => import("./CinemaCollectionsPage"),
  "CinemaCollectionsPage",
);
const CinemaCollectionPage = lazyNamed(
  () => import("./CinemaCollectionPage"),
  "CinemaCollectionPage",
);
const CinemaMembershipPage = lazyNamed(
  () => import("./CinemaMembershipPage"),
  "CinemaMembershipPage",
);
const WatchPage = lazyNamed(() => import("./WatchPage"), "WatchPage");
const CinemaFilmmakerPage = lazyNamed(
  () => import("./CinemaFilmmakerPage"),
  "CinemaFilmmakerPage",
);
const CinemaCuratorPage = lazyNamed(
  () => import("./CinemaCuratorPage"),
  "CinemaCuratorPage",
);
const CinemaAboutPage = lazyNamed(
  () => import("./CinemaAboutPage"),
  "CinemaAboutPage",
);
const CinemaSubmitPage = lazyNamed(
  () => import("./CinemaSubmitPage"),
  "CinemaSubmitPage",
);
const CinemaShortsPage = lazyNamed(
  () => import("./CinemaShortsPage"),
  "CinemaShortsPage",
);
const CinemaOpenCallsPage = lazyNamed(
  () => import("./CinemaOpenCallsPage"),
  "CinemaOpenCallsPage",
);
const CinemaRightsPage = lazyNamed(
  () => import("./CinemaRightsPage"),
  "CinemaRightsPage",
);
const FilmPage = lazyNamed(() => import("./FilmPage"), "FilmPage");

// The live pages, reading GET /cinema/* for a member with a Cinema grant.
const LiveCinemaHomePage = lazyNamed(
  () => import("./live/LiveCinemaHomePage"),
  "LiveCinemaHomePage",
);
const LiveCinemaBrowsePage = lazyNamed(
  () => import("./live/LiveCinemaBrowsePage"),
  "LiveCinemaBrowsePage",
);
const LiveCinemaFilmPage = lazyNamed(
  () => import("./live/LiveCinemaFilmPage"),
  "LiveCinemaFilmPage",
);
const LiveCinemaWatchPage = lazyNamed(
  () => import("./live/LiveCinemaWatchPage"),
  "LiveCinemaWatchPage",
);
const LiveCinemaWatchRedirectPage = lazyNamed(
  () => import("./live/LiveCinemaWatchRedirectPage"),
  "LiveCinemaWatchRedirectPage",
);
const LiveCinemaCollectionsPage = lazyNamed(
  () => import("./live/LiveCinemaCollectionsPage"),
  "LiveCinemaCollectionsPage",
);
const LiveCinemaCollectionPage = lazyNamed(
  () => import("./live/LiveCinemaCollectionPage"),
  "LiveCinemaCollectionPage",
);
const LiveCinemaFilmmakerPage = lazyNamed(
  () => import("./live/LiveCinemaFilmmakerPage"),
  "LiveCinemaFilmmakerPage",
);
const LiveCinemaCuratorPage = lazyNamed(
  () => import("./live/LiveCinemaCuratorPage"),
  "LiveCinemaCuratorPage",
);
const LiveCinemaMadeHerePage = lazyNamed(
  () => import("./live/LiveCinemaMadeHerePage"),
  "LiveCinemaMadeHerePage",
);
const LiveCinemaOpenCallsPage = lazyNamed(
  () => import("./live/LiveCinemaOpenCallsPage"),
  "LiveCinemaOpenCallsPage",
);
const LiveCinemaSubmitPage = lazyNamed(
  () => import("./live/LiveCinemaSubmitPage"),
  "LiveCinemaSubmitPage",
);
const LiveCinemaMySubmissionsPage = lazyNamed(
  () => import("./live/LiveCinemaMySubmissionsPage"),
  "LiveCinemaMySubmissionsPage",
);
const LiveCinemaMyCreditsPage = lazyNamed(
  () => import("./live/LiveCinemaMyCreditsPage"),
  "LiveCinemaMyCreditsPage",
);
const LiveCinemaAboutPage = lazyNamed(
  () => import("./live/LiveCinemaAboutPage"),
  "LiveCinemaAboutPage",
);
const LiveCinemaMembershipPage = lazyNamed(
  () => import("./live/LiveCinemaMembershipPage"),
  "LiveCinemaMembershipPage",
);
const LiveCinemaRightsPage = lazyNamed(
  () => import("./live/LiveCinemaRightsPage"),
  "LiveCinemaRightsPage",
);

interface CinemaRouteOptions {
  demoMode: boolean;
  hasCinemaAccess: boolean;
  isCinemaAccessPending: boolean;
}

/** Every demo route from the showcase, plus the film page by slug, its watch
 *  page, and the two member pages that have no demo counterpart (their hooks
 *  carry demo branches). */
function demoCinemaRoutes() {
  return (
    <>
      <Route path={routes.cinema} element={<CinemaPage />} />
      <Route path={routes.cinemaBrowse} element={<CinemaBrowsePage />} />
      <Route
        path={routes.cinemaCollections}
        element={<CinemaCollectionsPage />}
      />
      <Route
        path={`${routes.cinemaCollections}/:slug`}
        element={<CinemaCollectionPage />}
      />
      <Route
        path={routes.cinemaMembership}
        element={<CinemaMembershipPage />}
      />
      <Route path={routes.cinemaWatch} element={<WatchPage />} />
      <Route
        path={`${routes.cinemaFilmmaker}/:slug`}
        element={<CinemaFilmmakerPage />}
      />
      <Route
        path={`${routes.cinemaCurator}/:slug`}
        element={<CinemaCuratorPage />}
      />
      <Route path={routes.cinemaAbout} element={<CinemaAboutPage />} />
      <Route path={routes.cinemaSubmit} element={<CinemaSubmitPage />} />
      <Route path={routes.cinemaShorts} element={<CinemaShortsPage />} />
      <Route path={routes.cinemaOpenCalls} element={<CinemaOpenCallsPage />} />
      <Route path={routes.cinemaRights} element={<CinemaRightsPage />} />
      <Route path={routes.film} element={<FilmPage />} />
      <Route path={routes.cinemaFilm} element={<FilmPage />} />
      <Route path={routes.cinemaFilmWatch} element={<WatchPage />} />
      <Route
        path={routes.cinemaSubmitMine}
        element={<LiveCinemaMySubmissionsPage />}
      />
      <Route
        path={routes.cinemaMyCredits}
        element={<LiveCinemaMyCreditsPage />}
      />
    </>
  );
}

/** Cinema for a member with a grant. `/film` was the one demo film page and
 *  now lands on Browse. No `/cinema/*` catch-all: an unknown Cinema path
 *  falls through to the app's NotFoundPage. */
function grantedCinemaRoutes() {
  return (
    <>
      <Route path={routes.cinema} element={<LiveCinemaHomePage />} />
      <Route path={routes.cinemaBrowse} element={<LiveCinemaBrowsePage />} />
      <Route path={routes.cinemaFilm} element={<LiveCinemaFilmPage />} />
      <Route path={routes.cinemaFilmWatch} element={<LiveCinemaWatchPage />} />
      <Route
        path={routes.cinemaWatch}
        element={<LiveCinemaWatchRedirectPage />}
      />
      <Route
        path={routes.cinemaCollections}
        element={<LiveCinemaCollectionsPage />}
      />
      <Route
        path={routes.cinemaCollection}
        element={<LiveCinemaCollectionPage />}
      />
      <Route
        path={routes.cinemaFilmmakerProfile}
        element={<LiveCinemaFilmmakerPage />}
      />
      <Route
        path={routes.cinemaCuratorProfile}
        element={<LiveCinemaCuratorPage />}
      />
      <Route path={routes.cinemaShorts} element={<LiveCinemaMadeHerePage />} />
      <Route
        path={routes.cinemaOpenCalls}
        element={<LiveCinemaOpenCallsPage />}
      />
      <Route path={routes.cinemaSubmit} element={<LiveCinemaSubmitPage />} />
      <Route
        path={routes.cinemaSubmitMine}
        element={<LiveCinemaMySubmissionsPage />}
      />
      <Route
        path={routes.cinemaMyCredits}
        element={<LiveCinemaMyCreditsPage />}
      />
      <Route path={routes.cinemaAbout} element={<LiveCinemaAboutPage />} />
      <Route
        path={routes.cinemaMembership}
        element={<LiveCinemaMembershipPage />}
      />
      <Route path={routes.cinemaRights} element={<LiveCinemaRightsPage />} />
      <Route
        path={routes.film}
        element={<Navigate to={routes.cinemaBrowse} replace />}
      />
    </>
  );
}

/**
 * QueerPulse Cinema. Demo renders the full showcase. Live mode shows Cinema
 * to members with a Cinema access grant (GET /cinema/me) and the teaser to
 * everyone else, signed-out visitors included; a failed read shows the
 * access error with Retry instead (CinemaUngrantedPage). While the grant is
 * still being read every Cinema path holds on the gate skeleton, so the
 * teaser never flashes. My credits (`/cinema/credits`) answers every
 * signed-in member, grant or not, so a credited filmmaker can always manage
 * their credits. Copies `studioRoutes`.
 */
export function cinemaRoutes({
  demoMode,
  hasCinemaAccess,
  isCinemaAccessPending,
}: CinemaRouteOptions) {
  if (demoMode) return demoCinemaRoutes();
  if (isCinemaAccessPending) {
    // `/film` sits outside the `/cinema` prefix, so it needs its own entry.
    return (
      <>
        <Route path="/cinema/*" element={<CinemaGateSkeleton />} />
        <Route path={routes.film} element={<CinemaGateSkeleton />} />
      </>
    );
  }
  if (!hasCinemaAccess) {
    return (
      <>
        <Route
          path={routes.cinemaMyCredits}
          element={<LiveCinemaMyCreditsPage />}
        />
        <Route path="/cinema/*" element={<CinemaUngrantedPage />} />
        <Route path={routes.film} element={<CinemaUngrantedPage />} />
      </>
    );
  }
  return grantedCinemaRoutes();
}
