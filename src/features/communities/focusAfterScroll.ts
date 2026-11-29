/** The longest a smooth scroll is given before focus moves anyway: a scroll
 *  that had no distance to cover never fires `scrollend`, and an engine
 *  without the event never fires it at all. */
const SCROLL_SETTLE_FALLBACK_MS = 900;

/**
 * Runs `moveFocus` once the window's scroll has settled. With an instant
 * scroll (reduced motion) it runs at once. Otherwise it waits for
 * `scrollend`, with a timeout for the cases where that never comes, so focus
 * lands after the page has stopped moving.
 */
export function focusAfterScroll(
  moveFocus: () => void,
  isScrollInstant: boolean,
): void {
  if (isScrollInstant) {
    moveFocus();
    return;
  }
  let hasRun = false;
  const finish = () => {
    if (hasRun) return;
    hasRun = true;
    window.removeEventListener("scrollend", finish);
    window.clearTimeout(fallbackTimer);
    moveFocus();
  };
  const fallbackTimer = window.setTimeout(finish, SCROLL_SETTLE_FALLBACK_MS);
  window.addEventListener("scrollend", finish, { once: true });
}
