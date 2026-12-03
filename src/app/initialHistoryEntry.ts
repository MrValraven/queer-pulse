/**
 * react-router reports the app's first history entry as a POP, the same as a
 * browser Back/Forward. This module tells that first entry apart from a real
 * return. `createBrowserHistory` reads the first `location.key` from
 * `window.history.state.key` and falls back to "default", and a refresh keeps
 * the same history state, so reading it the same way here gives the same key.
 *
 * `main.tsx` imports this module first thing, so the key is captured at boot,
 * before any in-app navigation can change history state.
 */
function readInitialHistoryKey(): string {
  if (typeof window === "undefined") return "default";
  const historyState: unknown = window.history.state;
  if (
    typeof historyState === "object" &&
    historyState !== null &&
    "key" in historyState &&
    typeof historyState.key === "string"
  ) {
    return historyState.key;
  }
  return "default";
}

const initialHistoryKey = readInitialHistoryKey();

/** Whether `historyKey` is the entry the app opened on (first load or refresh). */
export function isInitialHistoryEntry(historyKey: string): boolean {
  return historyKey === initialHistoryKey;
}
