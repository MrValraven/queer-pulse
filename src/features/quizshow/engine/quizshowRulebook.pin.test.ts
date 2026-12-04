/**
 * Pin of the Pulse Live demo rulebook at the engine's public interface: what
 * `reduceQuizshowEngine` emits today for answers, streaks, typed answers,
 * closest number, Lie Detector, party votes, teams, the wheel bonus and tied
 * ranks. Every number was worked out by reading the scoring code. When the
 * demo engine switches to the backend's generated scoring files, this spec
 * must stay green, apart from the expectations marked `BE differs:`.
 */
import { describe, expect, it } from "vitest";
import {
  QUIZSHOW_LIMITS,
  type QuizshowAnswerPayload,
  type QuizshowLobbyJoinInput,
  type QuizshowMyReveal,
  type QuizshowMyScores,
  type QuizshowPhaseChangeFrame,
  type QuizshowQuestion,
  type QuizshowQuiz,
  type QuizshowReveal,
  type QuizshowRound,
  type QuizshowRoundKind,
  type QuizshowScores,
  type QuizshowText,
} from "../../../shared/contracts/quizshow";
import type { QuizshowServerFrame } from "../realtime/quizshowFrames";
import { createQuizshowEngine, reduceQuizshowEngine } from "./quizshowEngine";
import type {
  QuizshowEngineOptions,
  QuizshowEngineState,
  QuizshowEngineStep,
  QuizshowHostFrameName,
  QuizshowPlayerFrameName,
} from "./quizshowEngineTypes";
import { framesForViewer, playerIdOf } from "./quizshowEngineViews";
import {
  WHEEL_TEST_SETTINGS,
  wheelTestQuiz,
  wheelTestRound,
  wheelTestWheel,
} from "./quizshowWheelTestFixtures";

const RITA = "member-rita";
const NUNO = "member-nuno";
const BEA = "member-bea";

function bilingual(english: string): QuizshowText {
  return { en: english, pt: english };
}

const QUESTION_SHARED = {
  prompt: bilingual("Pick one"),
  mediaRef: null,
  mediaUrl: null,
  mediaAlt: bilingual(""),
  mediaReveal: "instant" as const,
  revealNote: bilingual(""),
  numberUnit: bilingual(""),
  timeLimitSeconds: null,
  points: 1000,
  acceptedAnswers: [] as [],
};

function choiceQuestion(id: string): QuizshowQuestion {
  return {
    ...QUESTION_SHARED,
    id,
    type: "multiple_choice",
    options: [
      { id: "a", text: bilingual("First") },
      { id: "b", text: bilingual("Second") },
      { id: "c", text: bilingual("Third") },
    ],
    answer: { correctIndexes: [1] },
  };
}

const TYPED_QUESTION: QuizshowQuestion = {
  ...QUESTION_SHARED,
  id: "question-typed",
  type: "type_answer",
  options: [],
  answer: { text: { en: "Almodóvar", pt: "Almodóvar" } },
};

const NUMBER_QUESTION: QuizshowQuestion = {
  ...QUESTION_SHARED,
  id: "question-number",
  type: "closest_number",
  options: [],
  answer: { value: 100, tolerance: { mode: "percent", amount: 10 } },
};

const LIE_QUESTION: QuizshowQuestion = {
  ...QUESTION_SHARED,
  id: "question-lie",
  type: "prompt",
  options: [],
  answer: { truth: { en: "A sauna", pt: "Uma sauna" } },
};

const CAPTION_QUESTION: QuizshowQuestion = {
  ...QUESTION_SHARED,
  id: "question-caption",
  type: "prompt",
  options: [],
  answer: null,
};

function roundOf(
  kind: QuizshowRoundKind,
  questions: QuizshowQuestion[],
): QuizshowRound {
  return {
    id: `round-${kind}`,
    kind,
    title: bilingual(`Round ${kind}`),
    contentLabel: "none",
    settings: WHEEL_TEST_SETTINGS,
    questions,
  };
}

function quizOf(rounds: QuizshowRound[]): QuizshowQuiz {
  return {
    title: "Rulebook night",
    languages: "both",
    screenLanguage: "en",
    sourceTemplateId: null,
    sourceTemplate: null,
    updatedAt: "2026-12-04T00:00:00.000Z",
    rounds,
  };
}

const SCORING_QUIZ = quizOf([
  roundOf("quiz", [
    choiceQuestion("question-first"),
    choiceQuestion("question-second"),
    TYPED_QUESTION,
    NUMBER_QUESTION,
  ]),
]);

const TIE_QUIZ = quizOf([roundOf("quiz", [choiceQuestion("question-tie")])]);

const LIE_QUIZ = quizOf([roundOf("lie_detector", [LIE_QUESTION])]);

const CAPTION_QUIZ = quizOf([roundOf("caption_this", [CAPTION_QUESTION])]);

/** R0, a pick-a-round wheel with every row after it, then R2 paying +500. */
const WHEEL_BONUS_QUIZ = wheelTestQuiz([
  wheelTestRound("r0", "Opener", 1),
  wheelTestWheel("w1", "round", null),
  wheelTestRound("r2", "Finale", 1, 500),
]);

function engineFor(
  quiz: QuizshowQuiz,
  overrides: Partial<QuizshowEngineOptions> = {},
): QuizshowEngineState {
  return createQuizshowEngine({
    quiz,
    playMode: "solo",
    maxTeamSize: null,
    isReviewOn: true,
    eventSlug: "rulebook",
    eventTitle: "Rulebook",
    joinCode: "QZ7KP4",
    sessionId: "rulebook-session",
    seed: 7,
    now: 0,
    ...overrides,
  });
}

function hostStep(
  state: QuizshowEngineState,
  name: QuizshowHostFrameName,
  payload: unknown,
  now: number,
): QuizshowEngineStep {
  return reduceQuizshowEngine(state, { type: "host", name, payload, now });
}

function playerStep(
  state: QuizshowEngineState,
  memberKey: string,
  name: QuizshowPlayerFrameName,
  payload: unknown,
  now: number,
): QuizshowEngineStep {
  return reduceQuizshowEngine(state, {
    type: "player",
    memberKey,
    name,
    payload,
    now,
  });
}

function nextStep(state: QuizshowEngineState, now: number): QuizshowEngineStep {
  return hostStep(state, "host:next", { phaseId: state.cursor.phaseId }, now);
}

function joinPayload(
  screenName: string,
  team: QuizshowLobbyJoinInput["team"] = null,
): QuizshowLobbyJoinInput {
  return { screenName, isAvatarShown: false, hasExtraTime: false, team };
}

/** Rita, Nuno and Bea joined at 0 in solo play, then the host started at 0. */
function startedSolo(quiz: QuizshowQuiz): QuizshowEngineState {
  let state = engineFor(quiz);
  const members = [
    { memberKey: RITA, screenName: "Rita" },
    { memberKey: NUNO, screenName: "Nuno" },
    { memberKey: BEA, screenName: "Bea" },
  ];
  for (const { memberKey, screenName } of members) {
    const payload = joinPayload(screenName);
    state = playerStep(state, memberKey, "lobby:join", payload, 0).state;
  }
  return hostStep(state, "host:start", { phaseId: "0" }, 0).state;
}

function playerIdFor(state: QuizshowEngineState, memberKey: string): string {
  const playerId = playerIdOf(state, memberKey);
  if (playerId === null) throw new Error(`${memberKey} is not playing.`);
  return playerId;
}

function currentQuestionId(state: QuizshowEngineState): string {
  if (state.current === null) throw new Error("No question in play.");
  return state.current.questionId;
}

function answerStep(
  state: QuizshowEngineState,
  memberKey: string,
  payload: QuizshowAnswerPayload,
  now: number,
): QuizshowEngineStep {
  const submission = {
    phaseId: state.cursor.phaseId,
    questionId: currentQuestionId(state),
    payload,
  };
  return playerStep(state, memberKey, "answer:submit", submission, now);
}

function voteStep(
  state: QuizshowEngineState,
  memberKey: string,
  optionId: string,
  now: number,
): QuizshowEngineStep {
  const vote = {
    phaseId: state.cursor.phaseId,
    questionId: currentQuestionId(state),
    optionId,
  };
  return playerStep(state, memberKey, "vote:submit", vote, now);
}

interface TimedAnswer {
  memberKey: string;
  payload: QuizshowAnswerPayload;
  now: number;
}

/** Submits the answers in order; the last one closes `open` and reveals. */
function revealAfter(
  state: QuizshowEngineState,
  answers: readonly TimedAnswer[],
): QuizshowEngineStep {
  let result: QuizshowEngineStep | null = null;
  let walked = state;
  for (const { memberKey, payload, now } of answers) {
    result = answerStep(walked, memberKey, payload, now);
    walked = result.state;
  }
  if (result === null || result.state.cursor.phase !== "reveal") {
    throw new Error("The answers did not close the question.");
  }
  return result;
}

/** Presses Next until `open`, all at `now`, so `phaseStartedAt` is `now`. */
function openAt(state: QuizshowEngineState, now: number): QuizshowEngineState {
  let walked = state;
  for (let pressCount = 0; walked.cursor.phase !== "open"; pressCount += 1) {
    if (pressCount === 4) throw new Error("Next never reached open.");
    walked = nextStep(walked, now).state;
  }
  return walked;
}

function playerFramesOf(
  result: QuizshowEngineStep,
  memberKey: string,
): QuizshowServerFrame[] {
  const playerId = playerIdFor(result.state, memberKey);
  return framesForViewer(result.frames, { role: "player", playerId });
}

function screenFramesOf(result: QuizshowEngineStep): QuizshowServerFrame[] {
  return framesForViewer(result.frames, { role: "screen", playerId: null });
}

function myRevealOf(
  result: QuizshowEngineStep,
  memberKey: string,
): QuizshowMyReveal {
  for (const frame of playerFramesOf(result, memberKey)) {
    if (frame.event === "reveal:mine") return frame.payload;
  }
  throw new Error(`No reveal:mine for ${memberKey}.`);
}

function myScoresOf(
  result: QuizshowEngineStep,
  memberKey: string,
): QuizshowMyScores {
  for (const frame of playerFramesOf(result, memberKey)) {
    if (frame.event === "scores:mine") return frame.payload;
  }
  throw new Error(`No scores:mine for ${memberKey}.`);
}

function screenRevealOf(result: QuizshowEngineStep): QuizshowReveal {
  for (const frame of screenFramesOf(result)) {
    if (frame.event === "reveal") return frame.payload;
  }
  throw new Error("No reveal frame on the screen.");
}

function screenScoresOf(result: QuizshowEngineStep): QuizshowScores {
  for (const frame of screenFramesOf(result)) {
    if (frame.event === "scores") return frame.payload;
  }
  throw new Error("No scores frame on the screen.");
}

function lastPhaseChangeOf(
  result: QuizshowEngineStep,
): QuizshowPhaseChangeFrame {
  let phaseChange: QuizshowPhaseChangeFrame | null = null;
  for (const frame of screenFramesOf(result)) {
    if (frame.event === "phase:change") phaseChange = frame.payload;
  }
  if (phaseChange === null) throw new Error("No phase:change frame.");
  return phaseChange;
}

/** Points, streak, total and rank as one player's reveal shows them. */
function revealSummaryOf(result: QuizshowEngineStep, memberKey: string) {
  const reveal = myRevealOf(result, memberKey);
  return {
    isCorrect: reveal.isCorrect,
    pointsAwarded: reveal.pointsAwarded,
    streakBonus: reveal.streakBonus,
    streak: reveal.streak,
    score: reveal.score,
    rank: reveal.rank,
  };
}

function leaderboardOf(result: QuizshowEngineStep) {
  return screenScoresOf(result).entries.map((entry) => ({
    name: entry.name,
    rank: entry.rank,
    score: entry.score,
  }));
}

function choice(optionIndex: number): QuizshowAnswerPayload {
  return { type: "multiple_choice", optionIndex };
}

function typedAnswer(text: string): QuizshowAnswerPayload {
  return { type: "type_answer", text };
}

function numberGuess(value: number): QuizshowAnswerPayload {
  return { type: "closest_number", value };
}

function writtenEntry(text: string): QuizshowAnswerPayload {
  return { type: "prompt", text };
}

interface ScoringNight {
  firstReveal: QuizshowEngineStep;
  secondReveal: QuizshowEngineStep;
  typedReveal: QuizshowEngineStep;
  numberReveal: QuizshowEngineStep;
}

/**
 * The four quiz questions with a 20 s limit and speed bonus on. Every
 * question opens by Next at the time shown, so elapsed is `now` minus it.
 */
function playScoringNight(): ScoringNight {
  const firstOpen = openAt(startedSolo(SCORING_QUIZ), 1_000);
  const firstReveal = revealAfter(firstOpen, [
    { memberKey: RITA, payload: choice(1), now: 1_000 },
    { memberKey: BEA, payload: choice(0), now: 2_000 },
    { memberKey: NUNO, payload: choice(1), now: 11_000 },
  ]);
  const secondOpen = openAt(firstReveal.state, 12_000);
  const secondReveal = revealAfter(secondOpen, [
    { memberKey: RITA, payload: choice(1), now: 12_000 },
    { memberKey: NUNO, payload: choice(2), now: 13_000 },
    { memberKey: BEA, payload: choice(1), now: 32_000 },
  ]);
  const typedOpen = openAt(secondReveal.state, 33_000);
  const typedReveal = revealAfter(typedOpen, [
    { memberKey: RITA, payload: typedAnswer("ALMODOVAR"), now: 33_000 },
    { memberKey: NUNO, payload: typedAnswer("Almodovr"), now: 33_000 },
    { memberKey: BEA, payload: typedAnswer("Almodvr"), now: 33_000 },
  ]);
  const numberOpen = openAt(typedReveal.state, 34_000);
  const numberReveal = revealAfter(numberOpen, [
    { memberKey: RITA, payload: numberGuess(103), now: 39_000 },
    { memberKey: NUNO, payload: numberGuess(108), now: 34_000 },
    { memberKey: BEA, payload: numberGuess(150), now: 34_000 },
  ]);
  return { firstReveal, secondReveal, typedReveal, numberReveal };
}

describe("rulebook pin: quiz answers", () => {
  it("pays a fast right answer the full base plus a streak of one", () => {
    const { firstReveal } = playScoringNight();
    expect(revealSummaryOf(firstReveal, RITA)).toEqual({
      isCorrect: true,
      pointsAwarded: 1_100,
      streakBonus: 100,
      streak: 1,
      score: 1_100,
      rank: 1,
    });
  });

  it("pays a slow right answer by the linear speed fall", () => {
    const { firstReveal } = playScoringNight();
    // 10 s of 20 s elapsed: round(1000 x (1 - 0.25)) = 750, plus 100 streak.
    // BE differs: live elapsed subtracts a latency allowance (half the median
    // measured round trip, capped at 400 ms), so a member with a 400 ms round
    // trip scores 755 + 100 here; the demo allowance is always 0.
    expect(revealSummaryOf(firstReveal, NUNO)).toEqual({
      isCorrect: true,
      pointsAwarded: 850,
      streakBonus: 100,
      streak: 1,
      score: 850,
      rank: 2,
    });
  });

  it("pays a wrong answer 0 and resets the streak", () => {
    const { firstReveal } = playScoringNight();
    expect(revealSummaryOf(firstReveal, BEA)).toEqual({
      isCorrect: false,
      pointsAwarded: 0,
      streakBonus: 0,
      streak: 0,
      score: 0,
      rank: 3,
    });
  });

  it("grows the streak bonus and halves the base at the limit", () => {
    const { secondReveal } = playScoringNight();
    expect(revealSummaryOf(secondReveal, RITA)).toEqual({
      isCorrect: true,
      pointsAwarded: 1_200,
      streakBonus: 200,
      streak: 2,
      score: 2_300,
      rank: 1,
    });
    expect(revealSummaryOf(secondReveal, NUNO)).toMatchObject({
      isCorrect: false,
      pointsAwarded: 0,
      streak: 0,
      score: 850,
    });
    // 20 s of 20 s elapsed: half the base, 500, plus a new streak of one.
    expect(revealSummaryOf(secondReveal, BEA)).toEqual({
      isCorrect: true,
      pointsAwarded: 600,
      streakBonus: 100,
      streak: 1,
      score: 600,
      rank: 3,
    });
  });
});

describe("rulebook pin: typed answers and closest number", () => {
  it("accepts a typed answer missing the key's accent", () => {
    const { typedReveal } = playScoringNight();
    expect(revealSummaryOf(typedReveal, RITA)).toEqual({
      isCorrect: true,
      pointsAwarded: 1_300,
      streakBonus: 300,
      streak: 3,
      score: 3_600,
      rank: 1,
    });
  });

  it("accepts one typo on a key of five or more letters and refuses two", () => {
    const { typedReveal } = playScoringNight();
    expect(revealSummaryOf(typedReveal, NUNO)).toMatchObject({
      isCorrect: true,
      pointsAwarded: 1_100,
      streak: 1,
      score: 1_950,
    });
    expect(revealSummaryOf(typedReveal, BEA)).toMatchObject({
      isCorrect: false,
      pointsAwarded: 0,
      streak: 0,
      score: 600,
    });
    expect(screenRevealOf(typedReveal).distribution).toEqual({
      kind: "typed",
      correctCount: 2,
      incorrectCount: 1,
    });
  });

  it("pays the closest guess the plain base with no speed fall", () => {
    const { numberReveal } = playScoringNight();
    expect(revealSummaryOf(numberReveal, RITA)).toEqual({
      isCorrect: true,
      pointsAwarded: 1_400,
      streakBonus: 400,
      streak: 4,
      score: 5_000,
      rank: 1,
    });
  });

  it("pays half the base inside the band and 0 outside it", () => {
    const { numberReveal } = playScoringNight();
    expect(revealSummaryOf(numberReveal, NUNO)).toEqual({
      isCorrect: false,
      pointsAwarded: 500,
      streakBonus: 0,
      streak: 0,
      score: 2_450,
      rank: 2,
    });
    expect(revealSummaryOf(numberReveal, BEA)).toEqual({
      isCorrect: false,
      pointsAwarded: 0,
      streakBonus: 0,
      streak: 0,
      score: 600,
      rank: 3,
    });
    expect(screenRevealOf(numberReveal).distribution).toEqual({
      kind: "closest",
      closestValue: 103,
      closestNames: ["Rita"],
      withinBandCount: 1,
    });
  });
});

/** From the write phase: three entries, the review, then the vote. */
function toVote(
  state: QuizshowEngineState,
  entries: readonly TimedAnswer[],
): QuizshowEngineState {
  let walked = state;
  for (const { memberKey, payload, now } of entries) {
    walked = answerStep(walked, memberKey, payload, now).state;
  }
  if (walked.cursor.phase !== "review") throw new Error("No review phase.");
  const phaseId = walked.cursor.phaseId;
  return hostStep(walked, "host:showAnswers", { phaseId }, 4_000).state;
}

function optionIdWrittenBy(
  state: QuizshowEngineState,
  memberKey: string,
): string {
  const authorId = playerIdFor(state, memberKey);
  const answers = state.current?.answers ?? [];
  const options = state.current?.voteOptions ?? [];
  const answer = answers.find((entry) => entry.playerId === authorId);
  const option = options.find((entry) => entry.answerId === answer?.answerId);
  if (answer === undefined || option === undefined) {
    throw new Error(`No option by ${memberKey}.`);
  }
  return option.optionId;
}

function truthOptionId(state: QuizshowEngineState): string {
  const options = state.current?.voteOptions ?? [];
  const truthOption = options.find((option) => option.isTruth);
  if (truthOption === undefined) throw new Error("No truth option.");
  return truthOption.optionId;
}

describe("rulebook pin: Lie Detector and party votes", () => {
  it("refuses a fake that matches the truth after accents and punctuation", () => {
    const writing = nextStep(startedSolo(LIE_QUIZ), 0).state;
    expect(writing.cursor.phase).toBe("write");
    const refused = answerStep(writing, RITA, writtenEntry("Uma Saúna!"), 500);
    expect(refused.ack).toMatchObject({
      ok: false,
      code: "quizshow_fake_too_close",
    });
  });

  it("pays the truth to its voter and each fooled player to the fake's author", () => {
    const writing = nextStep(startedSolo(LIE_QUIZ), 0).state;
    const voting = toVote(writing, [
      { memberKey: RITA, payload: writtenEntry("a basement"), now: 1_000 },
      { memberKey: NUNO, payload: writtenEntry("a rooftop"), now: 2_000 },
      { memberKey: BEA, payload: writtenEntry("a ferry"), now: 3_000 },
    ]);
    const ritaOptionId = optionIdWrittenBy(voting, RITA);
    const nunoOptionId = optionIdWrittenBy(voting, NUNO);
    let state = voteStep(voting, RITA, truthOptionId(voting), 5_000).state;
    state = voteStep(state, NUNO, ritaOptionId, 5_000).state;
    const revealed = voteStep(state, BEA, nunoOptionId, 6_000);
    expect(revealed.state.cursor.phase).toBe("reveal");
    // Rita: truth 1000 plus Nuno fooled 500. Nuno: Bea fooled 500.
    expect(revealSummaryOf(revealed, RITA)).toEqual({
      isCorrect: null,
      pointsAwarded: 1_500,
      streakBonus: 0,
      streak: 0,
      score: 1_500,
      rank: 1,
    });
    expect(revealSummaryOf(revealed, NUNO)).toMatchObject({
      pointsAwarded: 500,
      rank: 2,
    });
    expect(revealSummaryOf(revealed, BEA)).toMatchObject({
      pointsAwarded: 0,
      rank: 3,
    });
  });

  it("pays 250 a vote and 500 for the host's favourite", () => {
    const writing = nextStep(startedSolo(CAPTION_QUIZ), 0).state;
    const voting = toVote(writing, [
      { memberKey: RITA, payload: writtenEntry("glitter storm"), now: 1_000 },
      { memberKey: NUNO, payload: writtenEntry("disco nap"), now: 2_000 },
      { memberKey: BEA, payload: writtenEntry("sequin rain"), now: 3_000 },
    ]);
    const ritaOptionId = optionIdWrittenBy(voting, RITA);
    const nunoOptionId = optionIdWrittenBy(voting, NUNO);
    const beaOptionId = optionIdWrittenBy(voting, BEA);
    let state = voteStep(voting, RITA, nunoOptionId, 5_000).state;
    state = voteStep(state, NUNO, ritaOptionId, 5_000).state;
    const revealed = voteStep(state, BEA, nunoOptionId, 6_000);
    expect(revealSummaryOf(revealed, NUNO)).toMatchObject({
      isCorrect: null,
      pointsAwarded: 500,
      rank: 1,
    });
    expect(revealSummaryOf(revealed, RITA)).toMatchObject({
      pointsAwarded: 250,
      rank: 2,
    });
    expect(revealSummaryOf(revealed, BEA)).toMatchObject({
      pointsAwarded: 0,
      rank: 3,
    });
    const favouritePayload = {
      phaseId: revealed.state.cursor.phaseId,
      questionId: currentQuestionId(revealed.state),
      optionId: beaOptionId,
    };
    const favourite = hostStep(
      revealed.state,
      "host:pickFavourite",
      favouritePayload,
      7_000,
    );
    // Bea ties Nuno at 500, so both rank 1 and Rita ranks 3.
    expect(revealSummaryOf(favourite, BEA)).toEqual({
      isCorrect: null,
      pointsAwarded: 500,
      streakBonus: 0,
      streak: 0,
      score: 500,
      rank: 1,
    });
  });
});

/** Rita and Nuno in Circles, Bea in Triangles, then the host started at 0. */
function startedTeams(quiz: QuizshowQuiz): QuizshowEngineState {
  let state = engineFor(quiz, { playMode: "teams", maxTeamSize: 4 });
  const circles = joinPayload("Rita", {
    newTeam: { name: "Circles", colorKey: "circle" },
  });
  state = playerStep(state, RITA, "lobby:join", circles, 0).state;
  const circlesTeam = state.teams.find((team) => team.name === "Circles");
  if (circlesTeam === undefined) throw new Error("No Circles team.");
  const joinCircles = joinPayload("Nuno", { teamId: circlesTeam.teamId });
  state = playerStep(state, NUNO, "lobby:join", joinCircles, 0).state;
  const triangles = joinPayload("Bea", {
    newTeam: { name: "Triangles", colorKey: "triangle" },
  });
  state = playerStep(state, BEA, "lobby:join", triangles, 0).state;
  return hostStep(state, "host:start", { phaseId: "0" }, 0).state;
}

describe("rulebook pin: teams, wheel bonus and ranks", () => {
  it("gives a team the rounded mean of its members' points", () => {
    const opened = openAt(startedTeams(TIE_QUIZ), 1_000);
    const revealed = revealAfter(opened, [
      { memberKey: RITA, payload: choice(1), now: 1_000 },
      { memberKey: NUNO, payload: choice(1), now: 6_000 },
      { memberKey: BEA, payload: choice(1), now: 11_000 },
    ]);
    // Circles: (1100 + 975) / 2 = 1037.5, rounded to 1038.
    expect(myRevealOf(revealed, RITA)).toMatchObject({
      pointsAwarded: 1_100,
      score: 1_100,
      teamScore: 1_038,
      rank: 1,
    });
    expect(myRevealOf(revealed, NUNO)).toMatchObject({
      pointsAwarded: 975,
      score: 975,
      teamScore: 1_038,
      rank: 1,
    });
    expect(myRevealOf(revealed, BEA)).toMatchObject({
      pointsAwarded: 850,
      score: 850,
      teamScore: 850,
      rank: 2,
    });
  });

  it("pays the wheel bonus to the best scorer since the slice opened", () => {
    const firstOpen = openAt(startedSolo(WHEEL_BONUS_QUIZ), 1_000);
    let state = revealAfter(firstOpen, [
      { memberKey: RITA, payload: choice(1), now: 1_000 },
      { memberKey: NUNO, payload: choice(0), now: 1_000 },
      { memberKey: BEA, payload: choice(0), now: 1_000 },
    ]).state;
    state = nextStep(nextStep(state, 2_000).state, 2_000).state;
    expect(state.cursor.phase).toBe("leaderboard");
    state = nextStep(state, 3_000).state;
    expect(state.cursor.phase).toBe("wheel");
    const spinPayload = { phaseId: state.cursor.phaseId };
    state = hostStep(state, "host:spin", spinPayload, 4_000).state;
    const landedAt = 4_000 + QUIZSHOW_LIMITS.wheelSpinMs;
    state = nextStep(state, landedAt).state;
    expect(state.cursor).toMatchObject({ phase: "round_intro", roundIndex: 2 });
    const sliceOpen = openAt(state, 10_000);
    state = revealAfter(sliceOpen, [
      { memberKey: RITA, payload: choice(0), now: 10_000 },
      { memberKey: NUNO, payload: choice(1), now: 10_000 },
      { memberKey: BEA, payload: choice(1), now: 20_000 },
    ]).state;
    state = nextStep(state, 21_000).state;
    const leaderboard = nextStep(state, 22_000);
    expect(leaderboard.state.cursor.phase).toBe("leaderboard");
    // Since the slice opened: Rita 0, Nuno 1100, Bea 850; Nuno takes +500.
    expect(lastPhaseChangeOf(leaderboard).wheelBonus).toEqual({
      points: 500,
      pick: "round",
      sliceRoundIndex: 2,
      sliceTitle: { en: "Finale", pt: "Finale" },
      winners: [
        {
          entrantId: playerIdFor(leaderboard.state, NUNO),
          kind: "player",
          name: "Nuno",
          colorKey: null,
        },
      ],
    });
    expect(leaderboardOf(leaderboard)).toEqual([
      { name: "Nuno", rank: 1, score: 1_600 },
      { name: "Rita", rank: 2, score: 1_100 },
      { name: "Bea", rank: 3, score: 850 },
    ]);
  });

  it("shares a rank on equal scores and skips the next one (1, 1, 3)", () => {
    const opened = openAt(startedSolo(TIE_QUIZ), 1_000);
    const revealed = revealAfter(opened, [
      { memberKey: RITA, payload: choice(1), now: 1_000 },
      { memberKey: NUNO, payload: choice(1), now: 1_000 },
      { memberKey: BEA, payload: choice(0), now: 1_000 },
    ]);
    expect(myRevealOf(revealed, RITA).rank).toBe(1);
    expect(myRevealOf(revealed, NUNO).rank).toBe(1);
    expect(myRevealOf(revealed, BEA).rank).toBe(3);
    const scores = nextStep(revealed.state, 2_000);
    // Equal scores list by name, so Nuno comes before Rita.
    expect(leaderboardOf(scores)).toEqual([
      { name: "Nuno", rank: 1, score: 1_100 },
      { name: "Rita", rank: 1, score: 1_100 },
      { name: "Bea", rank: 3, score: 0 },
    ]);
    expect(screenScoresOf(scores).entrantCount).toBe(3);
    expect(myScoresOf(scores, BEA)).toMatchObject({ rank: 3, score: 0 });
  });
});
