import { describe, expect, it } from "vitest";
import {
  QUIZSHOW_LIMITS,
  QUIZSHOW_WHEEL_SETTINGS_DEFAULTS,
  type QuizshowAnswerPayload,
  type QuizshowClosestTolerance,
  type QuizshowPhase,
  type QuizshowPlayMode,
  type QuizshowQuestion,
  type QuizshowRoundKind,
  type QuizshowRoundSettings,
  type QuizshowText,
} from "../../../shared/contracts/quizshow";
import {
  isTypedAnswerMatch,
  normaliseAnswerText,
} from "../../../shared/contracts/generated/quizshow/quizshow-answer-normaliser";
import {
  closestBandWidth,
  scoreLieDetectorVotes,
  scorePartyVotes,
  scoreQuizAnswer,
  teamQuestionPoints,
  wheelBonusWinnerIds,
  type QuizAnswerScoringInput,
} from "../../../shared/contracts/generated/quizshow/quizshow-scoring";
import {
  createQuizshowEngineState,
  currentPlayContext,
} from "./quizshowEngineSetup";
import {
  effectiveAnswerKey,
  rescoreQuestion,
  scoreQuestionOnce,
} from "./quizshowEngineScoringStep";
import type {
  QuizshowEngineAnswer,
  QuizshowEnginePlayer,
  QuizshowEngineQuestionPlay,
  QuizshowEngineState,
  QuizshowEngineTeam,
} from "./quizshowEngineTypes";
import { toAnswerKeyView } from "./quizshowEngineViews";
import { quizshowRandomFrom } from "./quizshowRandom";

const questionShared = {
  id: "question-1",
  prompt: { en: "Which one?", pt: "Qual?" },
  mediaRef: null,
  mediaUrl: null,
  mediaAlt: { en: "", pt: "" },
  mediaReveal: "instant" as const,
  revealNote: { en: "", pt: "" },
  numberUnit: { en: "", pt: "" },
  timeLimitSeconds: null,
};

const EXACT: QuizshowClosestTolerance = { mode: "exact", amount: 0 };
const WITHIN_10: QuizshowClosestTolerance = { mode: "absolute", amount: 10 };
const WITHIN_10_PERCENT: QuizshowClosestTolerance = {
  mode: "percent",
  amount: 10,
};

function multipleChoice(
  points: number,
  correctIndexes: number[] = [1],
): QuizshowQuestion {
  return {
    ...questionShared,
    type: "multiple_choice",
    points,
    options: [
      { id: "first", text: { en: "First", pt: "Primeira" } },
      { id: "second", text: { en: "Second", pt: "Segunda" } },
      { id: "third", text: { en: "Third", pt: "Terceira" } },
    ],
    answer: { correctIndexes },
    acceptedAnswers: [],
  };
}

function orderQuestion(optionIds: string[]): QuizshowQuestion {
  return {
    ...questionShared,
    type: "order",
    points: 1000,
    options: optionIds.map((optionId) => ({
      id: optionId,
      text: { en: optionId, pt: optionId },
    })),
    answer: { orderedIds: optionIds },
    acceptedAnswers: [],
  };
}

/**
 * The question fields of a backend scoring input, read off a quiz question
 * the way the backend phase step reads them (type, points, authored key).
 */
function scoringFieldsOf(
  question: QuizshowQuestion,
): Pick<QuizAnswerScoringInput, "type" | "base" | "answerKey"> {
  const answerKey = toAnswerKeyView({ kind: "quiz" }, question);
  if (
    answerKey === null ||
    question.type === "prompt" ||
    question.type === "poll"
  ) {
    throw new Error(
      `Fixture ${question.id} is a ${question.type} with no answer key to score against.`,
    );
  }
  return { type: question.type, base: question.points, answerKey };
}

const base: QuizAnswerScoringInput = {
  ...scoringFieldsOf(multipleChoice(1000)),
  payload: { type: "multiple_choice", optionIndex: 1 },
  elapsedMs: 0,
  ownLimitMs: 20_000,
  isSpeedBonusOn: true,
  streakBefore: 0,
  isJokerActive: false,
  closestOutcome: null,
  acceptedTexts: new Set(),
  isWarmUp: false,
};

const orderInput: QuizAnswerScoringInput = {
  ...base,
  ...scoringFieldsOf(orderQuestion(["a", "b", "c", "d"])),
  payload: { type: "order", orderedIds: ["a", "b", "c", "d"] },
};

/**
 * The backend's typed-answer judgement, read through scoreQuizAnswer: the key
 * in both languages plus every accepted answer, or a normalised text a host
 * accepted (quizshow-scoring.ts).
 */
function isTypedAnswerCorrect(
  submitted: string,
  key: QuizshowText,
  acceptedAnswers: string[],
  acceptedTexts: readonly string[] = [],
): boolean {
  return scoreQuizAnswer({
    ...base,
    type: "type_answer",
    answerKey: { type: "type_answer", text: key, acceptedAnswers },
    payload: { type: "type_answer", text: submitted },
    acceptedTexts: new Set(acceptedTexts),
  }).isCorrect;
}

/** A team of `memberPoints.length` members present when the question opened, averaged by the backend rule. */
function teamMeanOf(memberPoints: readonly number[]): number {
  const members = Array.from(memberPoints.keys(), (position) => ({
    playerId: `member-${position}`,
    teamId: "team-a",
  }));
  const pointsByPlayer = new Map(
    memberPoints.map((points, position) => [`member-${position}`, points]),
  );
  // A team with no member present has no entry, which the engine reads as 0.
  return teamQuestionPoints(members, pointsByPlayer).get("team-a") ?? 0;
}

describe("quizshow scoring", () => {
  it("doubles a joker round after the streak", () => {
    const score = scoreQuizAnswer({
      ...base,
      elapsedMs: 10_000,
      streakBefore: 2,
      isJokerActive: true,
    });
    // Backend rule: the score carries no basePoints; pointsAwarded (750 + 300) x 2 holds it.
    expect(score).toMatchObject({
      streakBonus: 300,
      streakAfter: 3,
      pointsAwarded: 2100,
    });
  });
  it("leaves order positions null for a silent player and for a payload of another type", () => {
    const silent = scoreQuizAnswer({ ...orderInput, payload: null });
    // Backend rule: the score carries no basePoints; pointsAwarded 0 holds it.
    expect(silent).toMatchObject({
      isCorrect: false,
      correctPositions: null,
      pointsAwarded: 0,
      streakAfter: 0,
    });
    const mismatched = scoreQuizAnswer({
      ...orderInput,
      payload: { type: "multiple_choice", optionIndex: 0 },
    });
    expect(mismatched).toMatchObject({
      isCorrect: false,
      correctPositions: null,
      pointsAwarded: 0,
    });
  });
  it("never counts an order with no items as correct", () => {
    const empty = scoreQuizAnswer({
      ...base,
      ...scoringFieldsOf(orderQuestion([])),
      payload: { type: "order", orderedIds: [] },
    });
    // Backend rule: the score carries no basePoints; pointsAwarded 0 holds it.
    expect(empty).toMatchObject({
      isCorrect: false,
      correctPositions: 0,
      pointsAwarded: 0,
      streakAfter: 0,
    });
  });
});

describe("closest-number tolerance", () => {
  it("reads the band width from the tolerance mode", () => {
    expect(closestBandWidth(1969, EXACT)).toBe(0);
    expect(closestBandWidth(1969, WITHIN_10)).toBe(10);
    expect(closestBandWidth(1969, WITHIN_10_PERCENT)).toBeCloseTo(196.9);
    expect(closestBandWidth(-50, WITHIN_10_PERCENT)).toBe(5);
    expect(closestBandWidth(0, WITHIN_10_PERCENT)).toBe(0);
  });
});

describe("several correct options, polls, warm-up and accepted texts", () => {
  const poll: QuizshowQuestion = {
    ...questionShared,
    type: "poll",
    points: 1000,
    options: [
      { id: "first", text: { en: "First", pt: "Primeira" } },
      { id: "second", text: { en: "Second", pt: "Segunda" } },
    ],
    answer: null,
    acceptedAnswers: [],
  };

  it("scores nothing on a poll and keeps the streak", () => {
    // Backend rule: scoreQuizAnswer never sees a poll; the phase step scores
    // it 0 with the streak kept, so this case drives that step.
    const state = scoredState({
      question: poll,
      players: [
        { ...scoringPlayer("rita", 4), hasUsedJoker: true, jokerRoundIndex: 0 },
      ],
      answers: [answerFrom("rita", poll.id, { type: "poll", optionIndex: 1 })],
    });
    expect(standingsOf(state)).toEqual([["rita", 0, 4]]);
    expect(playOf(state).myReveals.rita).toMatchObject({
      isCorrect: null,
      correctPositions: null,
      streakBonus: 0,
      streak: 4,
      pointsAwarded: 0,
    });
  });
});

describe("quizshow answer matching, party points and ranks", () => {
  it("matches typed answers without case, accents or punctuation, with one slip on long answers", () => {
    const key = { en: "Marsha P. Johnson", pt: "Marsha P. Johnson" };
    expect(isTypedAnswerCorrect("marsha p johnson", key, [])).toBe(true);
    expect(isTypedAnswerCorrect("Marsha P Jonson", key, [])).toBe(true);
    expect(
      isTypedAnswerCorrect(
        "Stonewall",
        { en: "Stonewall", pt: "Stonewall" },
        [],
      ),
    ).toBe(true);
    expect(
      isTypedAnswerCorrect("Lisboa", { en: "Lisbon", pt: "Lisboa" }, []),
    ).toBe(true);
    expect(isTypedAnswerCorrect("cat", { en: "car", pt: "" }, [])).toBe(false); // under five letters: exact only
    expect(
      isTypedAnswerCorrect("Conchita", { en: "Conchita Wurst", pt: "" }, [
        "Conchita",
      ]),
    ).toBe(true);
    expect(
      isTypedAnswerCorrect("Conchtia", { en: "Conchita", pt: "" }, []),
    ).toBe(true); // a swap of neighbours
    expect(isTypedAnswerCorrect("RU PAUL", { en: "RuPaul", pt: "" }, [])).toBe(
      true,
    ); // spaces never count
    expect(isTypedAnswerCorrect("", { en: "Stonewall", pt: "" }, [])).toBe(
      false,
    );
    expect(normaliseAnswerText("  Ça   Va?! ")).toBe("ca va");
  });
  it("turns away a fake the typed-answer matcher would accept as the truth", () => {
    // The backend's fake check: the typed-answer matcher against the truth in both languages.
    expect(isTypedAnswerMatch("1969!", ["1969", "1969"])).toBe(true);
    expect(isTypedAnswerMatch("1970", ["1969", "1969"])).toBe(false);
    expect(isTypedAnswerMatch("Amsterdan", ["Amsterdam", "Amesterdão"])).toBe(
      true,
    );
  });
  it("pays party authors per vote plus the favourite, doubled by a joker", () => {
    const isJokerNeverActive = (): boolean => false;
    expect(
      scorePartyVotes({
        votes: ["voter-1", "voter-2", "voter-3"].map((voterPlayerId) => ({
          voterPlayerId,
          authorPlayerId: "author",
        })),
        favouriteAuthorPlayerId: "author",
        isJokerActiveFor: isJokerNeverActive,
      }).get("author"),
    ).toBe(1250);
    expect(
      scorePartyVotes({
        votes: ["voter-1", "voter-2"].map((voterPlayerId) => ({
          voterPlayerId,
          authorPlayerId: "author",
        })),
        favouriteAuthorPlayerId: null,
        isJokerActiveFor: (playerId) => playerId === "author",
      }).get("author"),
    ).toBe(1000);
    expect(
      scoreLieDetectorVotes({
        votes: [
          { voterPlayerId: "player", authorPlayerId: null },
          { voterPlayerId: "fooled-1", authorPlayerId: "player" },
          { voterPlayerId: "fooled-2", authorPlayerId: "player" },
        ],
        isJokerActiveFor: isJokerNeverActive,
      }).get("player"),
    ).toBe(2000);
  });
  it("averages a team over members present when the question opened", () => {
    expect(teamMeanOf([1000, 0, 500])).toBe(500);
    expect(teamMeanOf([750, 760])).toBe(755);
    expect(teamMeanOf([])).toBe(0);
  });
});

describe("wheel bonus scoring", () => {
  it("picks the single best entrant", () => {
    expect(
      wheelBonusWinnerIds([
        { entrantId: "a", points: 300 },
        { entrantId: "b", points: 900 },
        { entrantId: "c", points: 500 },
      ]),
    ).toEqual(["b"]);
  });

  it("keeps every tied winner in input order", () => {
    expect(
      wheelBonusWinnerIds([
        { entrantId: "c", points: 900 },
        { entrantId: "a", points: 300 },
        { entrantId: "b", points: 900 },
      ]),
    ).toEqual(["c", "b"]);
  });
});

/* Engine scoring step: one question in play, speed bonus off so points stay round. */

const typedQuestion: QuizshowQuestion = {
  ...questionShared,
  id: "question-typed",
  type: "type_answer",
  points: 1000,
  options: [],
  answer: { text: { en: "Freddie Mercury", pt: "Freddie Mercury" } },
  acceptedAnswers: [],
};

const choiceQuestion: QuizshowQuestion = {
  ...questionShared,
  id: "question-choice",
  type: "multiple_choice",
  points: 1000,
  options: [
    { id: "first", text: { en: "First", pt: "Primeira" } },
    { id: "second", text: { en: "Second", pt: "Segunda" } },
    { id: "third", text: { en: "Third", pt: "Terceira" } },
  ],
  answer: { correctIndexes: [0] },
  acceptedAnswers: [],
};

const pollQuestion: QuizshowQuestion = {
  ...questionShared,
  id: "question-poll",
  type: "poll",
  points: 1000,
  options: [
    { id: "first", text: { en: "First", pt: "Primeira" } },
    { id: "second", text: { en: "Second", pt: "Segunda" } },
  ],
  answer: null,
  acceptedAnswers: [],
};

function scoringPlayer(
  playerId: string,
  streak: number,
  teamId: string | null = null,
): QuizshowEnginePlayer {
  return {
    playerId,
    memberKey: `member-${playerId}`,
    screenName: playerId,
    teamId,
    isAvatarShown: false,
    hasExtraTime: false,
    isCohostPlayer: false,
    score: 0,
    streak,
    hasUsedJoker: false,
    jokerRoundIndex: null,
    joinedAt: 0,
    isRemoved: false,
    leftAt: null,
    disconnectedAt: null,
  };
}

function answerFrom(
  playerId: string,
  questionId: string,
  payload: QuizshowAnswerPayload,
): QuizshowEngineAnswer {
  return {
    answerId: `answer-${playerId}`,
    playerId,
    questionId,
    phaseId: "5",
    payload,
    receivedAt: 101_000,
    elapsedMs: 1_000,
    isHidden: false,
    pointsAwarded: 0,
  };
}

interface ScoredStateInput {
  question: QuizshowQuestion;
  players: QuizshowEnginePlayer[];
  answers: QuizshowEngineAnswer[];
  playMode?: QuizshowPlayMode;
  teams?: QuizshowEngineTeam[];
  phase?: QuizshowPhase;
  settings?: Partial<QuizshowRoundSettings>;
  roundKind?: QuizshowRoundKind;
  votes?: QuizshowEngineQuestionPlay["votes"];
  voteOptions?: QuizshowEngineQuestionPlay["voteOptions"];
}

/** A session in `reveal` (or the given phase) with the question already scored once. */
function scoredState(input: ScoredStateInput): QuizshowEngineState {
  const created = createQuizshowEngineState({
    quiz: {
      title: "Fixture",
      languages: "en",
      screenLanguage: "en",
      sourceTemplateId: null,
      sourceTemplate: null,
      updatedAt: "2026-11-24T00:00:00.000Z",
      rounds: [
        {
          id: "round-quiz",
          kind: input.roundKind ?? "quiz",
          title: { en: "Round", pt: "Ronda" },
          contentLabel: "none",
          settings: {
            timeLimitSeconds: 20,
            isSpeedBonusOn: false,
            isJokerAllowed: true,
            writeSeconds: 60,
            voteSeconds: 30,
            ...QUIZSHOW_WHEEL_SETTINGS_DEFAULTS,
            isWarmUp: false,
            talkSeconds: 0,
            ...input.settings,
          },
          questions: [input.question],
        },
      ],
    },
    playMode: input.playMode ?? "solo",
    maxTeamSize: null,
    isReviewOn: false,
    eventSlug: "fixture",
    eventTitle: "Fixture",
    joinCode: "QZ7KP4",
    sessionId: "session",
    seed: 7,
    now: 0,
  });
  const state: QuizshowEngineState = {
    ...created,
    players: input.players,
    teams: input.teams ?? [],
    cursor: {
      ...created.cursor,
      phaseId: "6",
      status: "running",
      phase: input.phase ?? "reveal",
      roundIndex: 0,
      questionIndex: 0,
      phaseStartedAt: 120_000,
    },
    current: {
      questionId: input.question.id,
      roundIndex: 0,
      questionIndex: 0,
      eligiblePlayerIds: input.players.map((player) => player.playerId),
      extraTimePlayerIds: [],
      answers: input.answers,
      votes: input.votes ?? [],
      voteOptions: input.voteOptions ?? null,
      favouriteOptionId: null,
      isScored: false,
      wasSkipped: false,
      pointsByPlayer: {},
      teamPoints: {},
      myReveals: {},
      awayPlayerIds: [],
      readMs: 4_000,
      streakBeforeByPlayer: {},
      keyOverride: null,
      acceptedTexts: [],
      wasCorrected: false,
    },
  };
  scoreQuestionOnce(state, currentPlayContext(state));
  return state;
}

function playOf(state: QuizshowEngineState) {
  if (state.current === null) throw new Error("expected a question in play");
  return state.current;
}

function rescore(state: QuizshowEngineState) {
  return rescoreQuestion({ state, random: quizshowRandomFrom(1) });
}

function standingsOf(state: QuizshowEngineState) {
  return state.players.map((player) => [
    player.playerId,
    player.score,
    player.streak,
  ]);
}

/** Rita answered the key, Nuno a name the host may accept, Ines nothing. */
function typedNight(overrides: Partial<ScoredStateInput> = {}) {
  return scoredState({
    question: typedQuestion,
    players: [
      scoringPlayer(
        "rita",
        2,
        overrides.playMode === "teams" ? "team-a" : null,
      ),
      scoringPlayer(
        "nuno",
        1,
        overrides.playMode === "teams" ? "team-a" : null,
      ),
      scoringPlayer(
        "ines",
        4,
        overrides.playMode === "teams" ? "team-b" : null,
      ),
    ],
    answers: [
      answerFrom("rita", typedQuestion.id, {
        type: "type_answer",
        text: "Freddie Mercury",
      }),
      answerFrom("nuno", typedQuestion.id, {
        type: "type_answer",
        text: "Farrokh Bulsara",
      }),
    ],
    ...overrides,
  });
}

function acceptFarrokh(state: QuizshowEngineState) {
  playOf(state).acceptedTexts.push(normaliseAnswerText("Farrokh Bulsara"));
  return rescore(state);
}

describe("engine scoring step", () => {
  it("records each streak before the first scoring", () => {
    const state = typedNight();
    expect(playOf(state).streakBeforeByPlayer).toEqual({
      rita: 2,
      nuno: 1,
      ines: 4,
    });
    expect(standingsOf(state)).toEqual([
      ["rita", 1300, 3],
      ["nuno", 0, 0],
      ["ines", 0, 0],
    ]);
  });

  it("rescores after an accept from the streaks before the question", () => {
    const state = typedNight();
    const effects = acceptFarrokh(state);
    expect(standingsOf(state)).toEqual([
      ["rita", 1300, 3],
      ["nuno", 1200, 2],
      ["ines", 0, 0],
    ]);
    expect(playOf(state).wasCorrected).toBe(true);
    expect(playOf(state).myReveals.nuno).toMatchObject({
      isCorrect: true,
      pointsAwarded: 1200,
      streak: 2,
    });
    expect(effects).toEqual([
      {
        kind: "reveal_updated",
        playerIds: ["rita", "nuno", "ines"],
        scope: "everyone",
      },
      { kind: "lobby_changed" },
      { kind: "me_changed", playerIds: ["rita", "nuno", "ines"] },
    ]);
  });

  it("gives the same totals when it rescores twice", () => {
    const state = typedNight();
    acceptFarrokh(state);
    rescore(state);
    expect(standingsOf(state)).toEqual([
      ["rita", 1300, 3],
      ["nuno", 1200, 2],
      ["ines", 0, 0],
    ]);
    expect(playOf(state).pointsByPlayer).toEqual({
      rita: 1300,
      nuno: 1200,
      ines: 0,
    });
  });

  it("rescores a player who left after the reveal and leaves a host-removed player untouched", () => {
    const state = typedNight();
    const [rita, nuno] = state.players;
    if (rita === undefined || nuno === undefined) {
      throw new Error("expected Rita and Nuno");
    }
    rita.isRemoved = true;
    nuno.leftAt = 130_000;
    const effects = acceptFarrokh(state);
    expect(standingsOf(state)).toEqual([
      ["rita", 1300, 3],
      ["nuno", 1200, 2],
      ["ines", 0, 0],
    ]);
    expect(playOf(state).pointsByPlayer).toEqual({
      rita: 1300,
      nuno: 1200,
      ines: 0,
    });
    expect(effects).toContainEqual({
      kind: "me_changed",
      playerIds: ["ines"],
    });
  });

  it("leaves a player who left before the reveal unpaid", () => {
    const state = typedNight({
      players: [
        scoringPlayer("rita", 2),
        { ...scoringPlayer("nuno", 1), leftAt: 110_000 },
        scoringPlayer("ines", 4),
      ],
    });
    expect(Object.keys(playOf(state).streakBeforeByPlayer)).toEqual([
      "rita",
      "ines",
    ]);
    acceptFarrokh(state);
    expect(standingsOf(state)).toEqual([
      ["rita", 1300, 3],
      ["nuno", 0, 1],
      ["ines", 0, 0],
    ]);
    expect(playOf(state).pointsByPlayer).not.toHaveProperty("nuno");
  });

  it("clamps at 0 when a take-back follows an adjustment to 0", () => {
    const state = scoredState({
      question: choiceQuestion,
      players: [scoringPlayer("rita", 2), scoringPlayer("nuno", 1)],
      answers: [
        answerFrom("rita", choiceQuestion.id, {
          type: "multiple_choice",
          optionIndex: 0,
        }),
        answerFrom("nuno", choiceQuestion.id, {
          type: "multiple_choice",
          optionIndex: 1,
        }),
      ],
    });
    const [rita] = state.players;
    if (rita === undefined) throw new Error("expected Rita");
    expect(rita.score).toBe(1300);
    rita.score -= 1300;
    playOf(state).keyOverride = {
      type: "multiple_choice",
      correctIndexes: [1],
    };
    rescore(state);
    expect(standingsOf(state)).toEqual([
      ["rita", 0, 0],
      ["nuno", 1200, 2],
    ]);
  });

  it("keeps a host adjustment through a rescore", () => {
    const state = typedNight();
    const rita = state.players.find((player) => player.playerId === "rita");
    if (rita === undefined) throw new Error("expected Rita");
    rita.score += 500;
    acceptFarrokh(state);
    expect(standingsOf(state)).toEqual([
      ["rita", 1800, 3],
      ["nuno", 1200, 2],
      ["ines", 0, 0],
    ]);
  });
});

describe("engine scoring step: teams, keys and question kinds", () => {
  it("moves a team by the difference so its adjustment stays", () => {
    const team = (teamId: string, colorKey: "circle" | "triangle") => ({
      teamId,
      name: teamId,
      colorKey,
      score: 0,
      hasUsedJoker: false,
      jokerRoundIndex: null,
      isHostMade: false,
    });
    const state = typedNight({
      playMode: "teams",
      teams: [team("team-a", "circle"), team("team-b", "triangle")],
    });
    const [teamA] = state.teams;
    if (teamA === undefined) throw new Error("expected a team");
    expect(teamA.score).toBe(650);
    teamA.score += 100;
    acceptFarrokh(state);
    expect(teamA.score).toBe(1350);
    expect(playOf(state).teamPoints).toEqual({ "team-a": 1250, "team-b": 0 });
  });

  it("takes the corrected totals as the frame totals in scores", () => {
    const state = typedNight({ phase: "scores" });
    const effects = acceptFarrokh(state);
    expect(state.scoresAtLastFrame).toEqual({
      rita: 1300,
      nuno: 1200,
      ines: 0,
    });
    expect(effects.map((effect) => effect.kind)).toEqual([
      "reveal_updated",
      "scores_shown",
      "lobby_changed",
      "me_changed",
    ]);
  });

  it("judges again by a changed key", () => {
    const state = scoredState({
      question: choiceQuestion,
      players: [scoringPlayer("rita", 2), scoringPlayer("nuno", 1)],
      answers: [
        answerFrom("rita", choiceQuestion.id, {
          type: "multiple_choice",
          optionIndex: 0,
        }),
        answerFrom("nuno", choiceQuestion.id, {
          type: "multiple_choice",
          optionIndex: 1,
        }),
      ],
    });
    const keyOverride = {
      type: "multiple_choice" as const,
      correctIndexes: [1],
    };
    playOf(state).keyOverride = keyOverride;
    expect(effectiveAnswerKey(state, playOf(state))).toEqual(keyOverride);
    rescore(state);
    expect(standingsOf(state)).toEqual([
      ["rita", 0, 0],
      ["nuno", 1200, 2],
    ]);
  });

  it("doubles the corrected points under a joker", () => {
    const nuno = { ...scoringPlayer("nuno", 1), hasUsedJoker: true };
    const state = typedNight({
      players: [
        scoringPlayer("rita", 2),
        { ...nuno, jokerRoundIndex: 0 },
        scoringPlayer("ines", 4),
      ],
    });
    acceptFarrokh(state);
    expect(standingsOf(state)[1]).toEqual(["nuno", 2400, 2]);
  });

  it("judges a warm-up question at 0 points and keeps every streak", () => {
    const state = typedNight({ settings: { isWarmUp: true } });
    expect(standingsOf(state)).toEqual([
      ["rita", 0, 2],
      ["nuno", 0, 1],
      ["ines", 0, 4],
    ]);
    expect(playOf(state).myReveals.rita).toMatchObject({
      isCorrect: true,
      pointsAwarded: 0,
      streak: 2,
    });
    expect(playOf(state).myReveals.nuno?.isCorrect).toBe(false);
  });

  it("never scores a poll", () => {
    const state = scoredState({
      question: pollQuestion,
      players: [scoringPlayer("rita", 2), scoringPlayer("nuno", 1)],
      answers: [
        answerFrom("rita", pollQuestion.id, { type: "poll", optionIndex: 0 }),
      ],
    });
    expect(standingsOf(state)).toEqual([
      ["rita", 0, 2],
      ["nuno", 0, 1],
    ]);
    expect(playOf(state).myReveals.rita).toMatchObject({
      hasAnswered: true,
      isCorrect: null,
      pointsAwarded: 0,
    });
  });

  it("pays nobody for the vote of a voter removed with rejoin during the vote", () => {
    const captionQuestion: QuizshowQuestion = {
      ...questionShared,
      id: "question-caption",
      type: "prompt",
      points: 1000,
      mediaRef: "covers/caption.jpg",
      options: [],
      answer: null,
      acceptedAnswers: [],
    };
    const state = scoredState({
      question: captionQuestion,
      roundKind: "caption_this",
      players: [
        scoringPlayer("rita", 0),
        scoringPlayer("nuno", 0),
        scoringPlayer("ines", 0),
        { ...scoringPlayer("tomas", 0), leftAt: 125_000 },
      ],
      answers: [
        answerFrom("rita", captionQuestion.id, {
          type: "prompt",
          text: "rita line",
        }),
        answerFrom("nuno", captionQuestion.id, {
          type: "prompt",
          text: "nuno line",
        }),
      ],
      voteOptions: [
        {
          optionId: "option-rita",
          answerId: "answer-rita",
          isTruth: false,
          text: "rita line",
        },
        {
          optionId: "option-nuno",
          answerId: "answer-nuno",
          isTruth: false,
          text: "nuno line",
        },
      ],
      votes: [
        { voterPlayerId: "ines", optionId: "option-rita" },
        { voterPlayerId: "tomas", optionId: "option-rita" },
        { voterPlayerId: "rita", optionId: "option-nuno" },
      ],
    });
    expect(standingsOf(state)).toEqual([
      ["rita", QUIZSHOW_LIMITS.partyVotePoints, 0],
      ["nuno", QUIZSHOW_LIMITS.partyVotePoints, 0],
      ["ines", 0, 0],
      ["tomas", 0, 0],
    ]);
  });
});
