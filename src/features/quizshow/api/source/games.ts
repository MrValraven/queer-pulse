import type {
  QuizshowCreateGameInput,
  QuizshowGameInput,
  QuizshowGameListResponse,
  QuizshowGameResponse,
  QuizshowImportInput,
  QuizshowImportSource,
  QuizshowOpenSessionInput,
  QuizshowOpenSessionResponse,
  QuizshowResultsResponse,
} from "../../../../shared/contracts/quizshow";
import {
  createQuizshowGame,
  deleteQuizshowGame,
  deleteQuizshowGameResults,
  duplicateQuizshowGame,
  getQuizshowGame,
  getQuizshowGameImportSources,
  getQuizshowGameResults,
  getQuizshowGames,
  importQuizshowGame,
  openQuizshowGameSession,
  putQuizshowGame,
  refreshQuizshowGameLobby,
} from "../quizshow.api";

/** My games: the member's own games, each with its quiz, lobby and results. */
export interface QuizshowGamesPort {
  readonly readGames: () => Promise<QuizshowGameListResponse>;
  readonly createGame: (
    body: QuizshowCreateGameInput,
  ) => Promise<QuizshowGameResponse>;
  readonly duplicateGame: (gameId: string) => Promise<QuizshowGameResponse>;
  readonly deleteGame: (gameId: string) => Promise<void>;
  /** Only the owner reads a game; anyone else gets 404
   *  `quizshow_game_not_found`. */
  readonly readGame: (gameId: string) => Promise<QuizshowGameResponse>;
  readonly saveGame: (
    gameId: string,
    body: QuizshowGameInput,
  ) => Promise<QuizshowGameResponse>;
  readonly importGame: (
    gameId: string,
    body: QuizshowImportInput,
  ) => Promise<QuizshowGameResponse>;
  /** The quizzes a game's builder may copy from. */
  readonly readGameImportSources: (
    gameId: string,
  ) => Promise<{ items: QuizshowImportSource[] }>;
  readonly openGameSession: (
    gameId: string,
    body: QuizshowOpenSessionInput,
  ) => Promise<QuizshowOpenSessionResponse>;
  /** C6.10: loads the game's latest saved quiz into its open lobby. */
  readonly refreshGameLobby: (gameId: string) => Promise<{ isNoop: boolean }>;
  readonly readGameResults: (
    gameId: string,
  ) => Promise<QuizshowResultsResponse>;
  readonly deleteGameResults: (gameId: string) => Promise<void>;
}

/** The demo games store loads on first use from this port. */
function loadDemoGames() {
  return import("../quizshowDemoGames");
}

/** Live: every call goes to the My games routes. */
export function httpQuizshowGames(): QuizshowGamesPort {
  return {
    readGames: () => getQuizshowGames(),
    createGame: (body) => createQuizshowGame(body),
    duplicateGame: (gameId) => duplicateQuizshowGame(gameId),
    deleteGame: (gameId) => deleteQuizshowGame(gameId),
    readGame: (gameId) => getQuizshowGame(gameId),
    saveGame: (gameId, body) => putQuizshowGame(gameId, body),
    importGame: (gameId, body) => importQuizshowGame(gameId, body),
    readGameImportSources: (gameId) => getQuizshowGameImportSources(gameId),
    openGameSession: (gameId, body) => openQuizshowGameSession(gameId, body),
    refreshGameLobby: (gameId) => refreshQuizshowGameLobby(gameId),
    readGameResults: (gameId) => getQuizshowGameResults(gameId),
    deleteGameResults: (gameId) => deleteQuizshowGameResults(gameId),
  };
}

/** Demo: every call answers from the demo games store, refusals included. */
export function demoQuizshowGames(): QuizshowGamesPort {
  return {
    readGames: async () => (await loadDemoGames()).demoListGames(),
    createGame: async (body) => (await loadDemoGames()).demoCreateGame(body),
    duplicateGame: async (gameId) =>
      (await loadDemoGames()).demoDuplicateGame(gameId),
    deleteGame: async (gameId) =>
      (await loadDemoGames()).demoDeleteGame(gameId),
    readGame: async (gameId) => (await loadDemoGames()).demoGetGame(gameId),
    saveGame: async (gameId, body) =>
      (await loadDemoGames()).demoPutGame(gameId, body),
    importGame: async (gameId, body) =>
      (await loadDemoGames()).demoImportGame(gameId, body),
    readGameImportSources: async (gameId) =>
      (await loadDemoGames()).demoGameImportSources(gameId),
    openGameSession: async (gameId, body) =>
      (await loadDemoGames()).demoOpenGameSession(gameId, body),
    refreshGameLobby: async (gameId) =>
      (await loadDemoGames()).demoRefreshGameLobby(gameId),
    readGameResults: async (gameId) =>
      (await loadDemoGames()).demoGameResults(gameId),
    deleteGameResults: async (gameId) =>
      (await loadDemoGames()).demoDeleteGameResults(gameId),
  };
}
