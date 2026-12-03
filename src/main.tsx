import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./styles/index.css";
// Captures the first history entry's key at boot (see initialHistoryEntry.ts).
import "./app/initialHistoryEntry";
import { App } from "./app/App.tsx";
import { initObservability } from "./shared/observability/sentry";
import { isSandbox } from "./shared/sandbox/sandbox";
import { installSandboxStorage } from "./shared/sandbox/sandboxStorage";
import {
  isSpeculativeImportPending,
  reloadForStaleChunk,
} from "./shared/lib/staleChunkReload";

// A dev-only simulation sandbox instance gets isolated in-memory storage so
// its writes (auth, onboarding, dismissals) never leak to the real app.
if (isSandbox()) installSandboxStorage();

// Fire-and-forget: the dynamic `@sentry/react` import inside only resolves
// when a DSN + prod build both hold, and must never block first paint.
void initObservability();

// Stale-deploy recovery. Vite 8 wraps every dynamic import in `__vitePreload`,
// which fires `vite:preloadError` when the chunk or one of its preloaded deps
// fails to load, for example a 404 because a new build replaced it. Here we do
// one full reload to pull the fresh build; `preventDefault()` then makes that
// import resolve with `undefined` while the page goes away. The reload policy
// (and its cooldown guard) lives in `reloadForStaleChunk` so this listener and
// the per-chunk retry in `app/routeHelpers.tsx` share ONE decision instead of
// two that could disagree about whether a second failure should reload again.
//
// While a speculative import is pending (hover or idle route prefetch, the
// deep-link kick, the Studio player's background engine load, all run through
// `runSpeculativeImport`), the listener stands aside entirely: no reload and
// no `preventDefault()`, so the import rejects normally and its caller
// swallows the failure. A flaky connection then never reloads the tab out
// from under someone who has not navigated anywhere. User-initiated loads keep
// their own recovery: `lazyNamed` and the player's engine load both call
// `reloadForStaleChunk` on failure.
window.addEventListener("vite:preloadError", (event) => {
  if (isSpeculativeImportPending()) return;
  if (reloadForStaleChunk()) event.preventDefault();
});

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
