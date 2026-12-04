import { createFeatureSourceSeam } from "../../../shared/api/featureSourceSeam";
import type { QuizshowSource } from "./quizshowSource";
import { createDemoQuizshowSource } from "./quizshowSource.demo";
import { createHttpQuizshowSource } from "./quizshowSource.http";

/** The Pulse Live adapters read nothing from the tree. */
function useQuizshowSourceEnv(): undefined {
  return undefined;
}

const quizshowSeam = createFeatureSourceSeam<QuizshowSource, undefined>({
  useEnv: useQuizshowSourceEnv,
  createHttpSource: createHttpQuizshowSource,
  createDemoSource: createDemoQuizshowSource,
});

/** Injects one Pulse Live adapter for everything below it (tests). */
export const QuizshowSourceProvider = quizshowSeam.SourceProvider;

/**
 * Pulse Live's data seam: its quizzes, games, templates, joins and win
 * badges, and the hosting and pairing choices, read the demo flag here.
 * The launch gate, the event summary, the realtime session and the demo
 * engine switches on the play, screen and remote pages still read it
 * themselves. Pair it with `quizshowKeysFor(source.scope)`.
 */
export const useQuizshowSource = quizshowSeam.useSource;
