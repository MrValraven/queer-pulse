import { useCallback, useRef, type RefObject } from "react";

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), [role="button"][tabindex="0"]';

/** The first thing inside a grid cell a keyboard user can land on. */
function firstFocusableIn(cell: Element | null): HTMLElement | null {
  return cell?.querySelector<HTMLElement>(FOCUSABLE_SELECTOR) ?? null;
}

/**
 * The surface the member is still on once the grid has lost the card they
 * joined: the nearest tab panel, else the page's `main`. A container is not
 * focusable by default, so it gets `tabindex="-1"`, which keeps it out of the
 * tab order while letting it take focus programmatically.
 */
function regionLandingSpotFor(element: HTMLElement | null) {
  const region = element?.closest<HTMLElement>('[role="tabpanel"], main');
  if (!region) return null;
  if (!region.hasAttribute("tabindex")) region.tabIndex = -1;
  return region;
}

/**
 * Focus recovery for a join modal opened from a grid card whose list can drop
 * that card on success (the Not joined pick: joining invalidates the list and
 * the card leaves). `useDismiss` restores focus to the trigger on close, and a
 * detached trigger cannot take it, so focus would fall to `<body>`.
 *
 * `captureLandingSpot` runs at OPEN time, while the card is still in the DOM,
 * and remembers the next card's first control, else the previous card's, else
 * the results region. `focusLandingSpot` runs BEFORE the modal unmounts: a
 * surviving trigger wins focus back from `useDismiss` afterwards, and a
 * detached one leaves this landing spot standing.
 *
 * `gridRef` is the element whose children are the cards, in the same order as
 * `slugs`.
 */
export function useJoinLandingSpot(
  gridRef: RefObject<HTMLElement | null>,
  slugs: ReadonlyArray<string | undefined>,
) {
  const landingSpotRef = useRef<HTMLElement | null>(null);

  const captureLandingSpot = useCallback(
    (joiningSlug: string | undefined) => {
      const grid = gridRef.current;
      const joiningIndex = slugs.findIndex(
        (slug) => slug !== undefined && slug === joiningSlug,
      );
      const joiningCell =
        joiningIndex >= 0 ? grid?.children[joiningIndex] : null;
      landingSpotRef.current =
        firstFocusableIn(joiningCell?.nextElementSibling ?? null) ??
        firstFocusableIn(joiningCell?.previousElementSibling ?? null) ??
        regionLandingSpotFor(grid ?? null);
    },
    [gridRef, slugs],
  );

  const focusLandingSpot = useCallback(() => {
    landingSpotRef.current?.focus();
  }, []);

  return { captureLandingSpot, focusLandingSpot };
}
