import { lazy, Suspense, type ComponentProps } from "react";
import type { QuizshowDryRun as QuizshowDryRunComponent } from "./QuizshowDryRun";

/**
 * The try-out loads on first open. It plays the draft through the demo
 * engine, which holds the demo stores, so a studio that never opens it (the
 * live one, mostly) never loads that code.
 */
const LoadedQuizshowDryRun = lazy(() =>
  import("./QuizshowDryRun").then((dryRunModule) => ({
    default: dryRunModule.QuizshowDryRun,
  })),
);

/** What the try-out button shows while the module loads: nothing, as before it opened. */
export function QuizshowDryRunLazy(
  props: ComponentProps<typeof QuizshowDryRunComponent>,
) {
  return (
    <Suspense fallback={null}>
      <LoadedQuizshowDryRun {...props} />
    </Suspense>
  );
}
