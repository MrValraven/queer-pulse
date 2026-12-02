import { lazy, Suspense, type ReactElement } from "react";
import { ErrorBoundary } from "../../../shared/components/feedback/ErrorBoundary";
import { loadNamespace } from "../../../shared/i18n/catalogs";
import { detectLanguage } from "../../../shared/i18n/locale";
import { cinemaShareLabelText } from "./cinemaShareLabel";
import { cinemaShareTargetKey } from "./cinemaLinkTarget";
import type { CinemaShareCardProps } from "./cinemaShareCardModel";
import {
  CinemaShareCardFrame,
  CinemaShareCardPlaceholder,
  CinemaShareCardUnavailable,
} from "./CinemaShareCardStates";

export type { CinemaShareCardProps } from "./cinemaShareCardModel";

// The card and its Cinema reads load the first time a card mounts (the same
// posture as LazyStudioShareCard). The `cinema` namespace loads alongside, in
// the language the provider starts from, so the card's first paint carries
// its copy. A namespace that fails to load leaves the card to the provider's
// own EN fallback.
const CinemaShareCard = lazy(() =>
  Promise.all([
    import("./CinemaShareCard"),
    loadNamespace(detectLanguage(), "cinema").catch(() => undefined),
  ]).then(([module]) => ({ default: module.CinemaShareCard })),
);

/** The card's entry point: the fallback is the card's own fixed frame, so
 *  nothing moves when the chunk arrives. A chunk that fails to load (lazy
 *  chunks are left out of the precache) or a card that throws paints a generic
 *  link in that same frame, so the chat or post around it stays on screen and
 *  no film detail appears. */
export function LazyCinemaShareCard(props: CinemaShareCardProps): ReactElement {
  const { target, url, surface } = props;
  return (
    <ErrorBoundary
      level="route"
      resetKey={cinemaShareTargetKey(target)}
      fallback={() => (
        <CinemaShareCardFrame surface={surface}>
          <CinemaShareCardUnavailable url={url} />
        </CinemaShareCardFrame>
      )}
    >
      <Suspense
        fallback={
          <CinemaShareCardFrame
            surface={surface}
            label={cinemaShareLabelText()}
          >
            <CinemaShareCardPlaceholder />
          </CinemaShareCardFrame>
        }
      >
        <CinemaShareCard {...props} />
      </Suspense>
    </ErrorBoundary>
  );
}
