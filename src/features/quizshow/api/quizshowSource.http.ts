import type {
  QuizshowSource,
  QuizshowSourceCapabilities,
} from "./quizshowSource";
import { httpQuizshowEventQuiz } from "./source/eventQuiz";
import { httpQuizshowGames } from "./source/games";
import { httpQuizshowPlay } from "./source/play";
import { httpQuizshowTemplates } from "./source/templates";
import { httpQuizshowWinBadges } from "./source/winBadges";

const HTTP_QUIZSHOW_CAPABILITIES = {
  isServerKept: true,
  hasOrganizerGate: true,
  hasDevicePairing: true,
} as const satisfies QuizshowSourceCapabilities;

/** The live adapter: every area calls the Pulse Live API. */
export function createHttpQuizshowSource(): QuizshowSource {
  return {
    scope: "live",
    capabilities: HTTP_QUIZSHOW_CAPABILITIES,
    ...httpQuizshowEventQuiz(),
    ...httpQuizshowGames(),
    ...httpQuizshowPlay(),
    ...httpQuizshowTemplates(),
    ...httpQuizshowWinBadges(),
  } satisfies QuizshowSource;
}
