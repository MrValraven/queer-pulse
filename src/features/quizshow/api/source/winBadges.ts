import type { QuizshowWinBadgesPreviewResponse } from "../../../../shared/contracts/quizWinBadges";
import { getQuizshowWinBadgesPreview } from "../../winBadges/quizWinBadges.api";

/** The "Win to earn" badges an event's next game hands out (route 11). */
export interface QuizshowWinBadgesPort {
  readonly readWinBadgesPreview: (
    eventSlug: string,
  ) => Promise<QuizshowWinBadgesPreviewResponse>;
}

/** The demo badges store loads on first use from this port. */
function loadDemoWinBadges() {
  return import("../../winBadges/quizWinBadgesDemoStore");
}

/** Live: the event's win badges route. */
export function httpQuizshowWinBadges(): QuizshowWinBadgesPort {
  return {
    readWinBadgesPreview: (eventSlug) => getQuizshowWinBadgesPreview(eventSlug),
  };
}

/** Demo: the demo badges store answers. */
export function demoQuizshowWinBadges(): QuizshowWinBadgesPort {
  return {
    readWinBadgesPreview: async (eventSlug) =>
      (await loadDemoWinBadges()).demoGetWinBadgesPreview(eventSlug),
  };
}
