import type {
  QuizshowImportInput,
  QuizshowImportSource,
  QuizshowOpenSessionInput,
  QuizshowOpenSessionResponse,
  QuizshowQuizInput,
  QuizshowQuizResponse,
  QuizshowResultsResponse,
} from "../../../../shared/contracts/quizshow";
import {
  deleteQuizshowResults,
  getQuizshowImportSources,
  getQuizshowQuiz,
  getQuizshowResults,
  importQuizshowQuiz,
  openQuizshowSession,
  putQuizshowQuiz,
  refreshQuizshowLobby,
} from "../quizshow.api";

/** An event's quiz, its lobby and its kept results, keyed by the event slug. */
export interface QuizshowEventQuizPort {
  readonly readEventQuiz: (slug: string) => Promise<QuizshowQuizResponse>;
  readonly saveEventQuiz: (
    slug: string,
    body: QuizshowQuizInput,
  ) => Promise<QuizshowQuizResponse>;
  readonly importEventQuiz: (
    slug: string,
    body: QuizshowImportInput,
  ) => Promise<QuizshowQuizResponse>;
  /** The quizzes an event's builder may copy from. */
  readonly readEventImportSources: (
    slug: string,
  ) => Promise<{ items: QuizshowImportSource[] }>;
  readonly openEventSession: (
    slug: string,
    body: QuizshowOpenSessionInput,
  ) => Promise<QuizshowOpenSessionResponse>;
  /** C6.10: loads the event's latest saved quiz into its open lobby. */
  readonly refreshEventLobby: (slug: string) => Promise<{ isNoop: boolean }>;
  readonly readEventResults: (slug: string) => Promise<QuizshowResultsResponse>;
  readonly deleteEventResults: (slug: string) => Promise<void>;
}

/** The demo store loads on first use from this port. */
function loadDemoStore() {
  return import("../quizshowDemoStore");
}

/** Live: every call goes to the event's Pulse Live routes. */
export function httpQuizshowEventQuiz(): QuizshowEventQuizPort {
  return {
    readEventQuiz: (slug) => getQuizshowQuiz(slug),
    saveEventQuiz: (slug, body) => putQuizshowQuiz(slug, body),
    importEventQuiz: (slug, body) => importQuizshowQuiz(slug, body),
    readEventImportSources: (slug) => getQuizshowImportSources(slug),
    openEventSession: (slug, body) => openQuizshowSession(slug, body),
    refreshEventLobby: (slug) => refreshQuizshowLobby(slug),
    readEventResults: (slug) => getQuizshowResults(slug),
    deleteEventResults: (slug) => deleteQuizshowResults(slug),
  };
}

/** Demo: every call answers from the demo event store, refusals included. */
export function demoQuizshowEventQuiz(): QuizshowEventQuizPort {
  return {
    readEventQuiz: async (slug) => (await loadDemoStore()).demoGetQuiz(slug),
    saveEventQuiz: async (slug, body) =>
      (await loadDemoStore()).demoPutQuiz(slug, body),
    importEventQuiz: async (slug, body) =>
      (await loadDemoStore()).demoImportQuiz(slug, body),
    readEventImportSources: async (slug) =>
      (await loadDemoStore()).demoImportSources(slug),
    openEventSession: async (slug, body) =>
      (await loadDemoStore()).demoOpenSession(slug, body),
    refreshEventLobby: async (slug) =>
      (await loadDemoStore()).demoRefreshLobby(slug),
    readEventResults: async (slug) => (await loadDemoStore()).demoResults(slug),
    deleteEventResults: async (slug) =>
      (await loadDemoStore()).demoDeleteResults(slug),
  };
}
