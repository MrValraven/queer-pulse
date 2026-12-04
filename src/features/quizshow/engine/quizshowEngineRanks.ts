/**
 * Pulse Live demo engine rank index (contract 7.1, W1): one
 * `competitionRanks` sort per frame batch, then an O(1) rank lookup for every
 * per-player frame. Runs the backend's own generated rank code
 * (quizshow-ranks.ts) over the demo state's entrant totals.
 */
import {
  rankIndexOf,
  type QuizshowRankIndex,
} from "../../../shared/contracts/generated/quizshow/quizshow-ranks";
import { entrantTotals } from "./quizshowEngineSetup";
import type { QuizshowEngineState } from "./quizshowEngineTypes";

export {
  rankOf,
  type QuizshowRankIndex,
} from "../../../shared/contracts/generated/quizshow/quizshow-ranks";

/** One `competitionRanks` sort for a whole frame batch, so a frame per player reads its rank from the map. */
export function buildRankIndex(state: QuizshowEngineState): QuizshowRankIndex {
  return rankIndexOf(entrantTotals(state));
}
