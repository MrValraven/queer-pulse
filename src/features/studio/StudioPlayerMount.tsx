import { Suspense } from "react";
import { AnimatePresence } from "motion/react";
import { lazyNamed } from "../../app/routeHelpers";
import { useStudioAccess } from "./api/useStudioAccess";
import { useStudioPlayerInset } from "./useStudioPlayerInset";
import { useStudioPlayerPassive } from "./player/studioPlayerContext";

// Lazy: the bar's chunk loads the first time a member presses play.
const StudioPlayer = lazyNamed(() => import("./StudioPlayer"), "StudioPlayer");

/** The bar shows only while something is queued and the member has access.
 *  When the queue empties (the member closed the player) the bar plays its
 *  exit before it unmounts; a Play during that exit brings it straight back.
 *  It reads the player passively, so it never loads the player engine; the
 *  episode tracker and the listening notice live in the engine. */
export function StudioPlayerMount() {
  const player = useStudioPlayerPassive();
  const { hasAccess } = useStudioAccess();
  const barRef = useStudioPlayerInset();
  const isShown = player.hasQueue && hasAccess;
  return (
    <AnimatePresence>
      {isShown && (
        <Suspense key="studio-player" fallback={null}>
          <StudioPlayer barRef={barRef} />
        </Suspense>
      )}
    </AnimatePresence>
  );
}
