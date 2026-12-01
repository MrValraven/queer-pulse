import { SectionRoutes } from "../../app/SectionRoutes";
import { useDemoMode } from "../../app/providers/DemoModeProvider";
import { routes } from "../../app/routeMap";
import { useStudioAccess } from "./api/useStudioAccess";
import { studioRoutes } from "./routes";

/**
 * The whole `/studio/*` route subtree. The composition root loads this
 * component lazily and mounts it under `/studio/*`, so the Studio route table
 * and its pages stay out of the entry chunk. It reads its own demo-mode and
 * access context, so it takes no props.
 *
 * `SectionRoutes` rebases the table: react-router strips the parent's
 * pathnameBase (`/studio`) before a descendant route tree matches, so the
 * table's absolute `/studio/...` paths would otherwise never match. The table
 * itself is unchanged.
 */
export function StudioSectionRoutes() {
  const { demoMode } = useDemoMode();
  const studioAccess = useStudioAccess();
  return (
    <SectionRoutes prefix={routes.studio}>
      {studioRoutes({
        demoMode,
        hasStudioAccess: studioAccess.hasAccess,
        isStudioAccessPending: studioAccess.isPending,
      })}
    </SectionRoutes>
  );
}
