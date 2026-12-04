import type {
  QuizshowSource,
  QuizshowSourceCapabilities,
} from "./quizshowSource";
import { demoQuizshowEventQuiz } from "./source/eventQuiz";
import { demoQuizshowGames } from "./source/games";
import { demoQuizshowPlay } from "./source/play";
import { demoQuizshowTemplates } from "./source/templates";
import { demoQuizshowWinBadges } from "./source/winBadges";

const DEMO_QUIZSHOW_CAPABILITIES = {
  isServerKept: false,
  hasOrganizerGate: false,
  hasDevicePairing: false,
} as const satisfies QuizshowSourceCapabilities;

/**
 * The demo adapter: every area answers from the in-memory demo stores, which
 * load on first use, and never touches the network.
 */
export function createDemoQuizshowSource(): QuizshowSource {
  return {
    scope: "demo",
    capabilities: DEMO_QUIZSHOW_CAPABILITIES,
    ...demoQuizshowEventQuiz(),
    ...demoQuizshowGames(),
    ...demoQuizshowPlay(),
    ...demoQuizshowTemplates(),
    ...demoQuizshowWinBadges(),
  } satisfies QuizshowSource;
}
