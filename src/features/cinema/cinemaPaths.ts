import { routes } from "../../app/routeMap";

/** The tabs of the Cinema staff console, in display order. `films` is the
 *  default tab and stays off the URL. */
export const CINEMA_ADMIN_TABS = [
  "films",
  "collections",
  "programme",
  "open-calls",
  "submissions",
  "waiting",
] as const;

export type CinemaAdminTabId = (typeof CINEMA_ADMIN_TABS)[number];

export function isCinemaAdminTab(
  value: string | null,
): value is CinemaAdminTabId {
  return (
    value !== null && (CINEMA_ADMIN_TABS as readonly string[]).includes(value)
  );
}

export function cinemaFilmPath(slug: string): string {
  return `${routes.cinema}/films/${encodeURIComponent(slug)}`;
}

export function cinemaFilmWatchPath(slug: string): string {
  return `${cinemaFilmPath(slug)}/watch`;
}

export function cinemaCollectionPath(slug: string): string {
  return `${routes.cinemaCollections}/${encodeURIComponent(slug)}`;
}

export function cinemaFilmmakerPath(handle: string): string {
  return `${routes.cinemaFilmmaker}/${encodeURIComponent(handle)}`;
}

export function cinemaCuratorPath(handle: string): string {
  return `${routes.cinemaCurator}/${encodeURIComponent(handle)}`;
}

/** The submit page, optionally preselecting an open call by slug. */
export function cinemaSubmitPath(openCallSlug?: string | null): string {
  if (!openCallSlug) return routes.cinemaSubmit;
  return `${routes.cinemaSubmit}?call=${encodeURIComponent(openCallSlug)}`;
}

/** The staff console path. The default Films tab stays off the URL. */
export function adminCinemaPath(tab?: CinemaAdminTabId): string {
  if (!tab || tab === "films") return routes.adminCinema;
  return `${routes.adminCinema}?tab=${tab}`;
}

export function adminCinemaFilmPath(titleId: string): string {
  return `${routes.adminCinema}/films/${encodeURIComponent(titleId)}`;
}

/** Cinema paths that render for a signed-in member without a Cinema grant. */
export const CINEMA_GRANT_FREE_PATHS: readonly string[] = [
  routes.cinemaMyCredits,
];

/** Exact match against the grant free paths; one trailing slash is tolerated. */
export function isCinemaGrantFreePath(pathname: string): boolean {
  const normalizedPathname =
    pathname.length > 1 && pathname.endsWith("/")
      ? pathname.slice(0, -1)
      : pathname;
  return CINEMA_GRANT_FREE_PATHS.includes(normalizedPathname);
}
