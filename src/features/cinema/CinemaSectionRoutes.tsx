import { SectionRoutes } from "../../app/SectionRoutes";
import { routes } from "../../app/routeMap";
import { useCinemaAccess } from "./api/useCinemaAccess";
import { useCinemaSource } from "./api/useCinemaSource";
import { cinemaRoutes } from "./routes";

/** Builds the Cinema route table from the same context the root used to read. */
function useCinemaRouteTable() {
  const { capabilities } = useCinemaSource();
  const cinemaAccess = useCinemaAccess();
  return cinemaRoutes({
    // The route table's option keeps its name: it picks the showcase table.
    demoMode: capabilities.hasShowcasePages,
    hasCinemaAccess: cinemaAccess.hasAccess,
    isCinemaAccessPending: cinemaAccess.isPending,
  });
}

/**
 * The `/cinema/*` route subtree. The composition root loads this component
 * lazily and mounts it under `/cinema/*`, so the Cinema route table and its
 * pages stay out of the entry chunk.
 *
 * `SectionRoutes` rebases the table: react-router strips the parent's
 * pathnameBase (`/cinema`) before a descendant route tree matches, so the
 * table's absolute `/cinema/...` paths would otherwise never match. The table
 * itself is unchanged. Its `/film` entries sit outside this prefix and are
 * dropped by the rebase; `FilmSectionRoutes` serves them.
 */
export function CinemaSectionRoutes() {
  const cinemaRouteTable = useCinemaRouteTable();
  return (
    <SectionRoutes prefix={routes.cinema}>{cinemaRouteTable}</SectionRoutes>
  );
}

/**
 * The `/film/*` mount of the same Cinema table (`/film` is the short film
 * link and sits outside the `/cinema` prefix). Loaded lazily by the
 * composition root like `CinemaSectionRoutes`, and rebased for the same
 * reason (the parent's pathnameBase `/film` is stripped), so only the table's
 * `/film` entries match here.
 */
export function FilmSectionRoutes() {
  const cinemaRouteTable = useCinemaRouteTable();
  return <SectionRoutes prefix={routes.film}>{cinemaRouteTable}</SectionRoutes>;
}
