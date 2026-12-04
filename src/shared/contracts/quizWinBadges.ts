/**
 * Quiz win badges wire contract, the frontend entry: importers keep
 * `from "shared/contracts/quizWinBadges"`. Everything comes from the backend
 * file `src/quiz-win-badges/quiz-win-badges.contract.ts`, which the backend
 * writes into `./generated/quiz-win-badges/` with `pnpm run contracts:emit`
 * (edit the backend source, then rerun it). Dates are ISO strings.
 *
 * Only the names with no backend source live here:
 * - `QuizshowWinBadgesPreviewResponse`: the route 11 response envelope.
 * - `QuizBadgeTint` and `QuizBadgeRarity`: the member types of the emitted
 *   `QUIZ_BADGE_TINTS` and `QUIZ_BADGE_RARITIES` lists.
 */
import type {
  QUIZ_BADGE_RARITIES,
  QUIZ_BADGE_TINTS,
  QuizshowWinBadgesPreview,
} from "./generated/quiz-win-badges/quiz-win-badges.contract";

export * from "./generated/quiz-win-badges/quiz-win-badges.contract";

export type QuizBadgeTint = (typeof QUIZ_BADGE_TINTS)[number];
export type QuizBadgeRarity = (typeof QUIZ_BADGE_RARITIES)[number];

/** Route 11 response (note 16 of the frontend plan). */
export interface QuizshowWinBadgesPreviewResponse {
  preview: QuizshowWinBadgesPreview | null;
}
