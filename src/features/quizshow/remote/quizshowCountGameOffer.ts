import type {
  QuizshowHostLobby,
  QuizshowHostState,
} from "../../../shared/contracts/quizshow";

/** The players an event game needs to count on its own; the server uses the same number. */
export const QUIZSHOW_COUNTED_GAME_MIN_PLAYERS = 2;

/** The players who took part as the server counts them: the roster's players, co-host players left out. */
export function countedPlayerCountOf(
  lobby: Pick<QuizshowHostLobby, "players">,
): number {
  return lobby.players.filter((player) => !player.isCohostPlayer).length;
}

/**
 * True on the podium of an event game outside practice that fewer than two
 * players took part in: finishing it takes an event game number (and that
 * number's badges) only when the host chooses "Count this game".
 */
export function isCountGameOffered(
  state: Pick<QuizshowHostState, "kind" | "isPractice" | "cursor" | "lobby">,
): boolean {
  return (
    state.kind === "event" &&
    !state.isPractice &&
    state.cursor.phase === "podium" &&
    countedPlayerCountOf(state.lobby) < QUIZSHOW_COUNTED_GAME_MIN_PLAYERS
  );
}
