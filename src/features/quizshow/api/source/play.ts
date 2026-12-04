import type {
  QuizshowJoinInput,
  QuizshowJoinPreview,
  QuizshowJoinResponse,
} from "../../../../shared/contracts/quizshow";
import { getQuizshowJoinPreview, joinQuizshow } from "../quizshow.api";

/** A player's way in: the join itself and the signed-out join card. */
export interface QuizshowPlayPort {
  readonly join: (body: QuizshowJoinInput) => Promise<QuizshowJoinResponse>;
  /** C5.1: the quiz title and status behind an already shaped join code.
   *  `signal` cancels the live read; the demo answers at once. */
  readonly readJoinPreview: (
    code: string,
    signal?: AbortSignal,
  ) => Promise<QuizshowJoinPreview>;
}

/** The demo event store loads on first use from this port. */
function loadDemoStore() {
  return import("../quizshowDemoStore");
}

/** Live: the public join routes. */
export function httpQuizshowPlay(): QuizshowPlayPort {
  return {
    join: (body) => joinQuizshow(body),
    readJoinPreview: (code, signal) => getQuizshowJoinPreview(code, signal),
  };
}

/** Demo: the demo lobbies answer, with the join refusals the server sends. */
export function demoQuizshowPlay(): QuizshowPlayPort {
  return {
    join: async (body) => (await loadDemoStore()).demoJoin(body),
    readJoinPreview: async (code) =>
      (await loadDemoStore()).demoJoinPreview(code),
  };
}
