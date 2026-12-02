/**
 * TEMPORARY design comparison (2026-12-02): which full-screen loader option
 * PageLoader renders at `size="screen"`. Delete this file, the `?loader=`
 * switch and the losing options once one is picked.
 *
 * The choice comes from the `loader` URL param and is kept in sessionStorage,
 * so it survives the session check's redirect and real refreshes of a member
 * page in the same tab.
 */
import type { ScreenLoaderVariant } from "./screenLoaderTypes";

/** Every option, in the order the comparison switch lists them. */
export const SCREEN_LOADER_VARIANTS: readonly ScreenLoaderVariant[] = [
  "current",
  "skeleton",
  "bar",
  "wordmark",
  "mark",
];

const STORAGE_KEY = "qp.screenLoaderVariant";
const URL_PARAM = "loader";

function isScreenLoaderVariant(value: unknown): value is ScreenLoaderVariant {
  return (
    typeof value === "string" &&
    (SCREEN_LOADER_VARIANTS as readonly string[]).includes(value)
  );
}

/** Store the choice for the rest of this tab's session. Silent when storage
 *  is blocked (a private window, cleared site data). */
export function writeScreenLoaderVariant(variant: ScreenLoaderVariant): void {
  if (typeof window === "undefined") return;
  try {
    window.sessionStorage.setItem(STORAGE_KEY, variant);
  } catch {
    // Storage unavailable: the URL param still carries the choice.
  }
}

function readStoredVariant(): ScreenLoaderVariant | null {
  try {
    const storedValue = window.sessionStorage.getItem(STORAGE_KEY);
    return isScreenLoaderVariant(storedValue) ? storedValue : null;
  } catch {
    return null;
  }
}

/**
 * The option to render: a valid `?loader=` param first (stored for later
 * loads), then the stored choice, then "current". Always "current" in the
 * prerender, where there is no window.
 */
export function readScreenLoaderVariant(): ScreenLoaderVariant {
  if (typeof window === "undefined") return "current";
  const paramValue = new URLSearchParams(window.location.search).get(URL_PARAM);
  if (isScreenLoaderVariant(paramValue)) {
    writeScreenLoaderVariant(paramValue);
    return paramValue;
  }
  return readStoredVariant() ?? "current";
}
