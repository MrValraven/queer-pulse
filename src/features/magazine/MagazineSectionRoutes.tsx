import { SectionRoutes } from "../../app/SectionRoutes";
import { routes } from "../../app/routeMap";
import { magazineRoutes } from "./routes";

/**
 * The `/magazine/*` route subtree. The composition root loads this component
 * lazily and mounts it under `/magazine/*`, so the magazine route table and
 * its pages stay out of the entry chunk. It needs no context, so it takes no
 * props.
 *
 * `SectionRoutes` rebases the table: react-router strips the parent's
 * pathnameBase (`/magazine`) before a descendant route tree matches, so the
 * table's absolute `/magazine/...` paths would otherwise never match. The
 * table itself is unchanged. The culture page (`/magazine/culture`) is served
 * by the eager outer table and never reaches this section.
 */
export function MagazineSectionRoutes() {
  return (
    <SectionRoutes prefix={routes.magazine}>{magazineRoutes()}</SectionRoutes>
  );
}
