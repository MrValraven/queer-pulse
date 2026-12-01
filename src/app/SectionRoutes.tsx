import type { ReactElement, ReactNode } from "react";
import {
  createRoutesFromChildren,
  useRoutes,
  type RouteObject,
} from "react-router-dom";
import { NotFoundPage } from "./notFoundRoute";
import { rebaseRoutes } from "./sectionRoutes.rebase";

interface SectionRoutesProps {
  /** The section's mount point in the outer table, without the `/*`. */
  prefix: string;
  /** The feature's unchanged route table, with its absolute paths. */
  children: ReactNode;
}

/**
 * Render a lazily loaded section's route table under its `prefix/*` mount.
 *
 * The outer table mounts the section at `prefix/*`, and a descendant router
 * matches against the pathname with that parent base stripped. The feature
 * tables keep their absolute paths, so they are rebased here (see
 * {@link rebaseRoutes}) and a section-local `*` renders the 404 page for any
 * path inside the section that no table claims. A table's own `prefix/*` splat
 * rebases to `/*`, which outranks the appended `*`.
 *
 * No location is passed to `useRoutes`: the outer `<Routes location>` puts its
 * pinned location in context, and this descendant matches that one. No inner
 * Suspense either: the section and its page both suspend to the one outer
 * boundary, so route transitions keep a single fallback.
 */
export function SectionRoutes({
  prefix,
  children,
}: SectionRoutesProps): ReactElement | null {
  // Tables are rebuilt on every render, so memoizing on `children` would never
  // hit; the conversion is cheap enough to run each time.
  const sectionRoutes: RouteObject[] = [
    ...rebaseRoutes(createRoutesFromChildren(children), prefix),
    { path: "*", element: <NotFoundPage /> },
  ];
  return useRoutes(sectionRoutes);
}
