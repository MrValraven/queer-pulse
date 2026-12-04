import type { FeatureSourceBase } from "../../../shared/api/featureSourceSeam";
import type { QuizshowEventQuizPort } from "./source/eventQuiz";
import type { QuizshowGamesPort } from "./source/games";
import type { QuizshowPlayPort } from "./source/play";
import type { QuizshowTemplatesPort } from "./source/templates";
import type { QuizshowWinBadgesPort } from "./source/winBadges";

/**
 * What the adapter behind the port can do, named after the UI each flag
 * enables. Hooks and pages read these to decide what to run and show.
 */
export interface QuizshowSourceCapabilities {
  /**
   * Quizzes, lobbies and results live on a server. The quiz read polls for
   * the live panel and a new lobby; the screen and remote session hooks hold
   * a live session across a failed refetch and read the session id from it
   * (without it they read the demo session id); the event studio waits for
   * the event so an old slug redirects first; and the studio's print sheet
   * opens in a new tab (without it the sheet opens in this tab, where the
   * demo store lives).
   */
  readonly isServerKept: boolean;
  /**
   * Hosting checks that the viewer organises the event or owns the game:
   * the print page, the event page's results card delete and the screen and
   * remote session hooks' `isOrganizer`. Without it every demo visitor hosts
   * everything.
   */
  readonly hasOrganizerGate: boolean;
  /**
   * TV and helper pairing exist: the TV page shows a pairing code, the
   * helper pair page shows one too and the helper remote opens a paired
   * session. Without it those pages show the note that pairing needs the
   * live app and call nothing.
   */
  readonly hasDevicePairing: boolean;
}

/**
 * Pulse Live's data port (ADR 0002). `useQuizshowSource` picks the HTTP or
 * the demo adapter once; each area file in `source/` holds one area's port
 * slice with both adapters. TV and helper pairing (`quizshowPairing.api.ts`)
 * have no demo twin and stay outside this port.
 */
export interface QuizshowSource
  extends
    FeatureSourceBase,
    QuizshowEventQuizPort,
    QuizshowGamesPort,
    QuizshowPlayPort,
    QuizshowTemplatesPort,
    QuizshowWinBadgesPort {
  readonly capabilities: QuizshowSourceCapabilities;
}
