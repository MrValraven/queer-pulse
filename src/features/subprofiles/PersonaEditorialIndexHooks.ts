import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type RefObject,
} from "react";
import { useMediaQuery } from "../../shared/hooks/useMediaQuery";
import {
  EDITORIAL_INDEX_HOVER_INTENT_MS,
  EDITORIAL_INDEX_HOVER_QUERY,
  EDITORIAL_INDEX_SPLIT_MIN_WIDTH,
} from "./PersonaEditorialIndex.data";

export type EditorialIndexLayout = "split" | "stacked";

/**
 * Split (list beside a hover preview) only for a fine hover pointer AND a
 * container wide enough for display-size names; everything else stacks. The
 * width is the component's own box, measured before paint, so a narrow
 * column inside a wide window stacks too.
 */
export function useEditorialIndexLayout(
  rootRef: RefObject<HTMLElement | null>,
): EditorialIndexLayout {
  const hasHoverPointer = useMediaQuery(EDITORIAL_INDEX_HOVER_QUERY);
  const [containerWidth, setContainerWidth] = useState(0);

  useLayoutEffect(() => {
    const rootElement = rootRef.current;
    if (!rootElement) return;
    setContainerWidth(rootElement.getBoundingClientRect().width);
    const observer = new ResizeObserver(([entry]) => {
      if (entry) setContainerWidth(entry.contentRect.width);
    });
    observer.observe(rootElement);
    return () => observer.disconnect();
  }, [rootRef]);

  const isWideEnough = containerWidth >= EDITORIAL_INDEX_SPLIT_MIN_WIDTH;
  return hasHoverPointer && isWideEnough ? "split" : "stacked";
}

/**
 * Hover intent for the index rows. Every pointer move over a row restarts a
 * short timer, and the row only takes the preview once the pointer has rested
 * for `EDITORIAL_INDEX_HOVER_INTENT_MS`. A diagonal sweep from one row to the
 * panel's Visit button crosses the rows between without resting, so the
 * preview stays on the row it started from. `cancel` runs when the pointer
 * leaves a row or enters the panel, which freezes the active persona while
 * the pointer is in the gap or on the panel.
 */
export function useEditorialIndexHoverIntent(
  onActivate: (personaId: string) => void,
) {
  const timerRef = useRef<number | undefined>(undefined);

  const cancel = useCallback(() => {
    window.clearTimeout(timerRef.current);
    timerRef.current = undefined;
  }, []);

  const schedule = useCallback(
    (personaId: string) => {
      cancel();
      timerRef.current = window.setTimeout(() => {
        timerRef.current = undefined;
        onActivate(personaId);
      }, EDITORIAL_INDEX_HOVER_INTENT_MS);
    },
    [cancel, onActivate],
  );

  useEffect(() => cancel, [cancel]);

  return { schedule, cancel };
}
