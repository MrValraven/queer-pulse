import { describe, expect, it } from "vitest";
import {
  QUIZSHOW_CLOSEST_TOLERANCE_DEFAULT,
  QUIZSHOW_LIMITS,
  QUIZSHOW_TEAM_COLOR_KEYS,
  type QuizshowAnswerPayload,
  type QuizshowLobbyJoinInput,
  type QuizshowQuestion,
  type QuizshowQuiz,
  type QuizshowRound,
  type QuizshowRoundKind,
  type QuizshowText,
} from "../../../shared/contracts/quizshow";
import {
  drawnWheelSliceRoundIndexes,
  isWheelSpinLanded,
  wheelSpinLandsAt,
} from "../quizshowWheel";
import type { QuizshowServerFrame } from "../realtime/quizshowFrames";
import { createQuizshowEngine, reduceQuizshowEngine } from "./quizshowEngine";
import type {
  QuizshowEngineAction,
  QuizshowEngineOptions,
  QuizshowEngineState,
  QuizshowEngineStep,
  QuizshowHostFrameName,
  QuizshowPlayerFrameName,
} from "./quizshowEngineTypes";
import {
  engineSessionStateFor,
  framesForViewer,
  playerIdOf,
} from "./quizshowEngineViews";
import {
  PICK_ROUND_NIGHT,
  UNPLANNED_NIGHT,
  WHEEL_FIRST_NIGHT,
  WHEEL_TEST_SETTINGS,
} from "./quizshowWheelTestFixtures";

function bilingual(english: string): QuizshowText {
  return { en: english, pt: english };
}

const QUESTION_SHARED = {
  mediaRef: null,
  mediaUrl: null,
  mediaAlt: bilingual(""),
  mediaReveal: "instant",
  revealNote: bilingual(""),
  numberUnit: bilingual(""),
  timeLimitSeconds: null,
  points: 1000,
} as const;

const CHOICE_QUESTION: QuizshowQuestion = {
  ...QUESTION_SHARED,
  id: "question-choice",
  type: "multiple_choice",
  prompt: bilingual("Which option is the right one?"),
  options: [
    { id: "a", text: bilingual("First") },
    { id: "b", text: bilingual("Second") },
    { id: "c", text: bilingual("Third") },
    { id: "d", text: bilingual("Fourth") },
  ],
  answer: { correctIndexes: [1] },
  acceptedAnswers: [],
};

const NUMBER_QUESTION: QuizshowQuestion = {
  ...QUESTION_SHARED,
  id: "question-number",
  type: "closest_number",
  prompt: bilingual("How many glitter cannons fired?"),
  options: [],
  answer: { value: 100, tolerance: { ...QUIZSHOW_CLOSEST_TOLERANCE_DEFAULT } },
  acceptedAnswers: [],
};

const LIE_QUESTION: QuizshowQuestion = {
  ...QUESTION_SHARED,
  id: "question-lie",
  type: "prompt",
  prompt: bilingual("Where did the club hold its first night?"),
  options: [],
  answer: { truth: { en: "A sauna", pt: "Uma sauna" } },
  acceptedAnswers: [],
};

function roundOf(
  id: string,
  kind: QuizshowRoundKind,
  questions: QuizshowQuestion[],
): QuizshowRound {
  return {
    id,
    kind,
    title: bilingual(`Round ${id}`),
    contentLabel: "none",
    settings: WHEEL_TEST_SETTINGS,
    questions,
  };
}

function quizOf(rounds: QuizshowRound[]): QuizshowQuiz {
  return {
    title: "Demo night",
    languages: "both",
    screenLanguage: "en",
    sourceTemplateId: null,
    sourceTemplate: null,
    updatedAt: "2026-10-19T00:00:00.000Z",
    rounds,
  };
}

const DEMO_QUIZ = quizOf([
  roundOf("quiz", "quiz", [CHOICE_QUESTION, NUMBER_QUESTION]),
  roundOf("lie", "lie_detector", [LIE_QUESTION]),
]);

const RITA = "member-rita";
const NUNO = "member-nuno";
const BEA = "member-bea";
const MEMBERS = [
  { memberKey: RITA, screenName: "Rita" },
  { memberKey: NUNO, screenName: "Nuno" },
  { memberKey: BEA, screenName: "Bea" },
] as const;

function at<Item>(items: readonly Item[], index: number): Item {
  const item = items[index];
  if (item === undefined) throw new Error(`Nothing at index ${index}.`);
  return item;
}

function engineWith(
  overrides: Partial<QuizshowEngineOptions> = {},
): QuizshowEngineState {
  return createQuizshowEngine({
    quiz: DEMO_QUIZ,
    playMode: "solo",
    maxTeamSize: null,
    isReviewOn: true,
    eventSlug: "pride-brunch-jun",
    eventTitle: "Pride brunch",
    joinCode: "QZ7KP4",
    sessionId: "demo-session",
    seed: 7,
    now: 0,
    ...overrides,
  });
}

function step(
  state: QuizshowEngineState,
  action: QuizshowEngineAction,
): QuizshowEngineStep {
  return reduceQuizshowEngine(state, action);
}

function hostStep(
  state: QuizshowEngineState,
  name: QuizshowHostFrameName,
  payload: unknown,
  now: number,
): QuizshowEngineStep {
  return step(state, { type: "host", name, payload, now });
}

function playerStep(
  state: QuizshowEngineState,
  memberKey: string,
  name: QuizshowPlayerFrameName,
  payload: unknown,
  now: number,
): QuizshowEngineStep {
  return step(state, { type: "player", memberKey, name, payload, now });
}

function tickStep(state: QuizshowEngineState, now: number): QuizshowEngineStep {
  return step(state, { type: "tick", now });
}

function joinPayload(
  screenName: string,
  overrides: Partial<QuizshowLobbyJoinInput> = {},
): QuizshowLobbyJoinInput {
  return {
    screenName,
    isAvatarShown: false,
    hasExtraTime: false,
    team: null,
    ...overrides,
  };
}

/** Rita, Nuno and Bea joined at 0; `extraTimeMemberKey` joins with extra time. */
function joinedEngine(
  overrides: Partial<QuizshowEngineOptions> = {},
  extraTimeMemberKey: string | null = null,
): QuizshowEngineState {
  let state = engineWith(overrides);
  for (const member of MEMBERS) {
    state = playerStep(
      state,
      member.memberKey,
      "lobby:join",
      joinPayload(member.screenName, {
        hasExtraTime: member.memberKey === extraTimeMemberKey,
      }),
      0,
    ).state;
  }
  return state;
}

function nextStep(state: QuizshowEngineState, now: number): QuizshowEngineStep {
  return hostStep(state, "host:next", { phaseId: state.cursor.phaseId }, now);
}

function skipStep(state: QuizshowEngineState, now: number): QuizshowEngineStep {
  return hostStep(state, "host:skip", { phaseId: state.cursor.phaseId }, now);
}

/** Started at 0, then the first question's `read` (phase id 2; the scaled read ends by 4000). */
function toRead(state: QuizshowEngineState): QuizshowEngineState {
  const started = hostStep(state, "host:start", { phaseId: "0" }, 0).state;
  return nextStep(started, 0).state;
}

/** The first question's `open` from 4000 (deadline 24000, extra time 34000). */
function toOpen(state: QuizshowEngineState): QuizshowEngineState {
  return tickStep(toRead(state), 4_000).state;
}

/** Both quiz questions skipped, then the Lie Detector question's `write` at 0. */
function toLieWrite(state: QuizshowEngineState): QuizshowEngineState {
  let walked = toRead(state);
  walked = skipStep(walked, 0).state;
  walked = skipStep(walked, 0).state;
  walked = nextStep(walked, 0).state;
  return nextStep(walked, 0).state;
}

function currentQuestionId(state: QuizshowEngineState): string {
  const current = state.current;
  if (current === null) throw new Error("No question in play.");
  return current.questionId;
}

function answerStep(
  state: QuizshowEngineState,
  memberKey: string,
  payload: QuizshowAnswerPayload,
  now: number,
): QuizshowEngineStep {
  return playerStep(
    state,
    memberKey,
    "answer:submit",
    {
      phaseId: state.cursor.phaseId,
      questionId: currentQuestionId(state),
      payload,
    },
    now,
  );
}

function truthOptionId(state: QuizshowEngineState): string {
  const truthOption = (state.current?.voteOptions ?? []).find(
    (option) => option.isTruth,
  );
  if (truthOption === undefined) throw new Error("No truth option.");
  return truthOption.optionId;
}

function voteStep(
  state: QuizshowEngineState,
  memberKey: string,
  optionId: string,
  now: number,
): QuizshowEngineStep {
  return playerStep(
    state,
    memberKey,
    "vote:submit",
    {
      phaseId: state.cursor.phaseId,
      questionId: currentQuestionId(state),
      optionId,
    },
    now,
  );
}

function screenFrames(result: QuizshowEngineStep): QuizshowServerFrame[] {
  return framesForViewer(result.frames, { role: "screen", playerId: null });
}

function hostFrames(result: QuizshowEngineStep): QuizshowServerFrame[] {
  return framesForViewer(result.frames, { role: "host", playerId: null });
}

type QuizshowServerFrameName = QuizshowServerFrame["event"];
type PayloadByEvent = {
  [Frame in QuizshowServerFrame as Frame["event"]]: Frame["payload"];
};

function payloadsOf<Event extends QuizshowServerFrameName>(
  frames: readonly QuizshowServerFrame[],
  event: Event,
): Array<PayloadByEvent[Event]> {
  // The one narrow cast, approved for this test helper: a generic event name does not correlate with its payload.
  return frames
    .filter((frame) => frame.event === event)
    .map((frame) => frame.payload as PayloadByEvent[Event]);
}

const KIKO = "member-kiko";

const CAPTION_QUESTION: QuizshowQuestion = {
  ...QUESTION_SHARED,
  id: "question-caption",
  type: "prompt",
  prompt: bilingual(""),
  mediaRef: "event-cover/demo/caption.jpg",
  mediaUrl: "https://example.test/caption.jpg",
  options: [],
  answer: null,
  acceptedAnswers: [],
};

const CAPTION_QUIZ = quizOf([
  roundOf("caption", "caption_this", [CAPTION_QUESTION]),
]);

const LIE_TEXTS = [
  { memberKey: RITA, text: "a basement" },
  { memberKey: NUNO, text: "a rooftop" },
  { memberKey: BEA, text: "a ferry" },
] as const;

/** The Lie Detector `vote` at 4000, after the three fakes went through review. */
function toLieVote(state: QuizshowEngineState): QuizshowEngineState {
  let walked = toLieWrite(state);
  for (const [textIndex, { memberKey, text }] of LIE_TEXTS.entries()) {
    walked = answerStep(
      walked,
      memberKey,
      { type: "prompt", text },
      1_000 * (textIndex + 1),
    ).state;
  }
  return hostStep(
    walked,
    "host:showAnswers",
    { phaseId: walked.cursor.phaseId },
    4_000,
  ).state;
}

function playerIdFor(state: QuizshowEngineState, memberKey: string): string {
  const playerId = playerIdOf(state, memberKey);
  if (playerId === null) throw new Error(`${memberKey} has not joined.`);
  return playerId;
}

function answerIdOf(state: QuizshowEngineState, memberKey: string): string {
  const playerId = playerIdFor(state, memberKey);
  const answer = (state.current?.answers ?? []).find(
    (candidate) => candidate.playerId === playerId,
  );
  if (answer === undefined) throw new Error(`${memberKey} has no answer.`);
  return answer.answerId;
}

/** The vote option made from the member's own answer. */
function optionIdOf(state: QuizshowEngineState, memberKey: string): string {
  const answerId = answerIdOf(state, memberKey);
  const option = (state.current?.voteOptions ?? []).find(
    (candidate) => candidate.answerId === answerId,
  );
  if (option === undefined) throw new Error(`${memberKey} has no option.`);
  return option.optionId;
}

function scoreOf(state: QuizshowEngineState, memberKey: string): number {
  const playerId = playerIdFor(state, memberKey);
  const player = state.players.find(
    (candidate) => candidate.playerId === playerId,
  );
  if (player === undefined) throw new Error(`${memberKey} is missing.`);
  return player.score;
}

function playerFrames(
  result: QuizshowEngineStep,
  memberKey: string,
): QuizshowServerFrame[] {
  return framesForViewer(result.frames, {
    role: "player",
    playerId: playerIdOf(result.state, memberKey),
  });
}

function joinTeamed(
  state: QuizshowEngineState,
  memberKey: string,
  screenName: string,
  team: QuizshowLobbyJoinInput["team"],
  now = 0,
): QuizshowEngineStep {
  return playerStep(
    state,
    memberKey,
    "lobby:join",
    joinPayload(screenName, { team }),
    now,
  );
}

/** Started, then the Caption This question's `write` at 0. */
function toCaptionWrite(state: QuizshowEngineState): QuizshowEngineState {
  const started = hostStep(state, "host:start", { phaseId: "0" }, 0).state;
  return nextStep(started, 0).state;
}

describe("demo engine moving commands", () => {
  it("advances once when two host:next frames carry the same phase id and acks the second as a noop", () => {
    const started = hostStep(
      joinedEngine(),
      "host:start",
      { phaseId: "0" },
      0,
    ).state;
    const first = hostStep(started, "host:next", { phaseId: "1" }, 0);
    expect(first.ack).toEqual({ ok: true, isNoop: false });
    expect(first.state.cursor).toMatchObject({ phaseId: "2", phase: "read" });
    const second = hostStep(first.state, "host:next", { phaseId: "1" }, 10);
    expect(second.ack).toEqual({ ok: true, isNoop: true });
    expect(second.state.cursor).toMatchObject({ phaseId: "2", phase: "read" });
    expect(second.frames).toEqual([]);
  });

  it("treats host:next after a timer moved the phase as a noop", () => {
    const opened = tickStep(toRead(joinedEngine()), 4_000).state;
    expect(opened.cursor).toMatchObject({ phaseId: "3", phase: "open" });
    const result = hostStep(opened, "host:next", { phaseId: "2" }, 4_100);
    expect(result.ack).toEqual({ ok: true, isNoop: true });
    expect(result.state.cursor.phase).toBe("open");
  });

  it("acks a host:next with an older phase id as stale with the cursor", () => {
    const reading = toRead(joinedEngine());
    const result = hostStep(reading, "host:next", { phaseId: "0" }, 100);
    expect(result.ack).toMatchObject({
      ok: false,
      code: "quizshow_stale_phase",
      message: "quizshow_stale_phase",
      cursor: { phaseId: "2", phase: "read", status: "running" },
    });
  });
});

describe("demo engine submissions", () => {
  it("takes the first answer and acks a resend as a duplicate", () => {
    const state = toOpen(joinedEngine());
    const first = answerStep(
      state,
      RITA,
      { type: "multiple_choice", optionIndex: 1 },
      5_000,
    );
    expect(first.ack).toMatchObject({ ok: true, isDuplicate: false });
    expect(
      at(payloadsOf(playerFrames(first, RITA), "answer:ack"), 0).receivedAt,
    ).toBe(5_000);
    const resend = answerStep(
      first.state,
      RITA,
      { type: "multiple_choice", optionIndex: 2 },
      6_000,
    );
    expect(resend.ack).toEqual({
      ok: true,
      isDuplicate: true,
      answer: {
        questionId: "question-choice",
        phaseId: "3",
        payload: { type: "multiple_choice", optionIndex: 1 },
        receivedAt: 5_000,
      },
    });
    expect(resend.frames).toEqual([]);
  });

  it("refuses answers and votes while paused", () => {
    const opened = toOpen(joinedEngine());
    const pausedOpen = hostStep(
      opened,
      "host:pause",
      { phaseId: opened.cursor.phaseId },
      5_000,
    ).state;
    expect(pausedOpen.cursor.status).toBe("paused");
    expect(
      answerStep(
        pausedOpen,
        RITA,
        { type: "multiple_choice", optionIndex: 1 },
        5_100,
      ).ack,
    ).toMatchObject({
      ok: false,
      code: "quizshow_phase_closed",
    });
    const voting = toLieVote(joinedEngine());
    const pausedVote = hostStep(
      voting,
      "host:pause",
      { phaseId: voting.cursor.phaseId },
      5_000,
    ).state;
    expect(
      voteStep(pausedVote, RITA, truthOptionId(pausedVote), 5_100).ack,
    ).toMatchObject({
      ok: false,
      code: "quizshow_phase_closed",
    });
  });

  it("freezes the remaining time on pause and restores it on resume", () => {
    const opened = toOpen(joinedEngine());
    const paused = hostStep(opened, "host:pause", { phaseId: "3" }, 9_000);
    expect(paused.ack).toEqual({ ok: true, isNoop: false });
    expect(paused.state.cursor).toMatchObject({
      phaseId: "3",
      status: "paused",
      deadline: null,
      extraTimeDeadline: null,
      pausedRemainingMs: 15_000,
      pausedExtraTimeRemainingMs: 25_000,
    });
    expect(
      at(payloadsOf(screenFrames(paused), "phase:change"), 0).cursor.phaseId,
    ).toBe("3");
    const resumed = hostStep(
      paused.state,
      "host:resume",
      { phaseId: "3" },
      69_000,
    );
    expect(resumed.state.cursor).toMatchObject({
      phaseId: "3",
      status: "running",
      deadline: 84_000,
      extraTimeDeadline: 94_000,
      phaseStartedAt: 64_000,
      pausedRemainingMs: null,
    });
    let state = answerStep(
      resumed.state,
      RITA,
      { type: "multiple_choice", optionIndex: 1 },
      70_000,
    ).state;
    state = answerStep(
      state,
      NUNO,
      { type: "multiple_choice", optionIndex: 0 },
      70_500,
    ).state;
    const revealed = answerStep(
      state,
      BEA,
      { type: "multiple_choice", optionIndex: 0 },
      71_000,
    );
    expect(revealed.state.cursor.phase).toBe("reveal");
    // Speed of 6000 ms elapsed of 20000: 850, plus the first streak step of 100.
    expect(scoreOf(revealed.state, RITA)).toBe(950);
    expect(
      at(payloadsOf(playerFrames(revealed, RITA), "reveal:mine"), 0)
        .pointsAwarded,
    ).toBe(950);
  });

  it("adds time once when two remotes send the same expected deadline", () => {
    const opened = toOpen(joinedEngine());
    const command = {
      phaseId: opened.cursor.phaseId,
      seconds: 15,
      expectedDeadline: 24_000,
    };
    const first = hostStep(opened, "host:addTime", command, 5_000);
    expect(first.ack).toEqual({ ok: true, isNoop: false });
    expect(first.state.cursor).toMatchObject({
      deadline: 39_000,
      extraTimeDeadline: 49_000,
    });
    const second = hostStep(first.state, "host:addTime", command, 5_010);
    expect(second.ack).toEqual({ ok: true, isNoop: true });
    expect(second.state.cursor.deadline).toBe(39_000);
  });

  it("ignores added time that is not a whole number from 5 to 60 seconds", () => {
    const opened = toOpen(joinedEngine());
    for (const seconds of [4, 61, 7.5, Number.NaN, undefined]) {
      const result = hostStep(
        opened,
        "host:addTime",
        { phaseId: opened.cursor.phaseId, seconds, expectedDeadline: 24_000 },
        5_000,
      );
      expect(result.ack).toEqual({ ok: true, isNoop: true });
      expect(result.state.cursor.deadline).toBe(24_000);
    }
  });

  it("refuses blank typed and party text", () => {
    const writing = toLieWrite(joinedEngine());
    expect(
      answerStep(writing, RITA, { type: "prompt", text: "   " }, 1_000).ack,
    ).toMatchObject({
      ok: false,
      code: "quizshow_text_blank",
    });
  });
});

describe("demo engine scoring", () => {
  it("scores a quiz question with speed, streak and joker, and averages teams over eligible members", () => {
    let state = engineWith({ playMode: "teams" });
    state = joinTeamed(state, RITA, "Rita", {
      newTeam: { name: "Quizzly Bears", colorKey: "circle" },
    }).state;
    const bearsId = at(state.teams, 0).teamId;
    state = joinTeamed(state, NUNO, "Nuno", { teamId: bearsId }).state;
    state = joinTeamed(state, BEA, "Bea", {
      newTeam: { name: "Spill the Tea", colorKey: "triangle" },
    }).state;
    const teaId = at(state.teams, 1).teamId;
    state = playerStep(state, RITA, "joker:play", { roundIndex: 0 }, 0).state;
    state = toOpen(state);
    state = joinTeamed(state, KIKO, "Kiko", { teamId: bearsId }, 5_000).state;
    state = answerStep(
      state,
      RITA,
      { type: "multiple_choice", optionIndex: 1 },
      4_000,
    ).state;
    state = answerStep(
      state,
      NUNO,
      { type: "multiple_choice", optionIndex: 1 },
      14_000,
    ).state;
    const revealed = answerStep(
      state,
      BEA,
      { type: "multiple_choice", optionIndex: 3 },
      15_000,
    );
    expect(revealed.state.cursor.phase).toBe("reveal");
    // Rita: (1000 + 100) doubled; Nuno at half the limit: (750 + 100) doubled.
    expect(scoreOf(revealed.state, RITA)).toBe(2_200);
    expect(scoreOf(revealed.state, NUNO)).toBe(1_700);
    expect(scoreOf(revealed.state, BEA)).toBe(0);
    const teamScores = Object.fromEntries(
      revealed.state.teams.map((team) => [team.teamId, team.score]),
    );
    // Kiko joined late, so the Bears average is over Rita and Nuno only.
    expect(teamScores).toEqual({ [bearsId]: 1_950, [teaId]: 0 });
    expect(
      at(payloadsOf(playerFrames(revealed, RITA), "reveal:mine"), 0),
    ).toMatchObject({
      isCorrect: true,
      pointsAwarded: 2_200,
      streakBonus: 100,
      streak: 1,
      isJokerActive: true,
      teamScore: 1_950,
      rank: 1,
    });
    expect(
      at(payloadsOf(playerFrames(revealed, BEA), "reveal:mine"), 0),
    ).toMatchObject({
      isCorrect: false,
      pointsAwarded: 0,
      streak: 0,
    });
  });

  it("refuses a vote for your own answer", () => {
    const voting = toLieVote(joinedEngine());
    expect(
      voteStep(voting, RITA, optionIdOf(voting, RITA), 5_000).ack,
    ).toMatchObject({
      ok: false,
      code: "quizshow_own_answer_vote",
    });
  });

  it("turns away a fake too close to the truth", () => {
    const writing = toLieWrite(joinedEngine());
    for (const fake of ["a sauna!", "Uma sauna", "a saunaa"]) {
      expect(
        answerStep(writing, RITA, { type: "prompt", text: fake }, 1_000).ack,
      ).toMatchObject({
        ok: false,
        code: "quizshow_fake_too_close",
        message: "quizshow_fake_too_close",
      });
    }
  });

  it("scores Lie Detector votes and Caption This votes with the favourite", () => {
    let lie = toLieVote(joinedEngine());
    lie = voteStep(lie, RITA, truthOptionId(lie), 5_000).state;
    lie = voteStep(lie, NUNO, optionIdOf(lie, RITA), 5_100).state;
    const lieReveal = voteStep(lie, BEA, optionIdOf(lie, RITA), 5_200);
    expect(lieReveal.state.cursor.phase).toBe("reveal");
    // Rita: the truth (1000) plus two players fooled (2 x 500).
    expect(scoreOf(lieReveal.state, RITA)).toBe(2_000);
    expect(scoreOf(lieReveal.state, NUNO)).toBe(0);
    const lieDistribution = at(
      payloadsOf(screenFrames(lieReveal), "reveal"),
      0,
    ).distribution;
    if (lieDistribution.kind !== "votes") throw new Error("Expected votes.");
    expect(
      lieDistribution.entries.find((entry) => entry.authorName === "Rita"),
    ).toMatchObject({
      voteCount: 2,
      authorPoints: 1_000,
      isTruth: false,
    });
    expect(
      lieDistribution.entries.find((entry) => entry.isTruth),
    ).toMatchObject({
      voteCount: 1,
      authorName: null,
      answerId: null,
      text: "A sauna",
    });

    let caption = toCaptionWrite(
      joinedEngine({ quiz: CAPTION_QUIZ, isReviewOn: false }),
    );
    const captions = [
      { memberKey: RITA, text: "me when the dj plays the one song" },
      { memberKey: NUNO, text: "waiting for my oat latte like" },
      { memberKey: BEA, text: "the group chat at 2am" },
    ];
    for (const { memberKey, text } of captions) {
      caption = answerStep(
        caption,
        memberKey,
        { type: "prompt", text },
        1_000,
      ).state;
    }
    expect(caption.cursor.phase).toBe("vote");
    caption = voteStep(caption, RITA, optionIdOf(caption, NUNO), 2_000).state;
    caption = voteStep(caption, NUNO, optionIdOf(caption, RITA), 2_100).state;
    caption = voteStep(caption, BEA, optionIdOf(caption, RITA), 2_200).state;
    expect(caption.cursor.phase).toBe("reveal");
    expect(scoreOf(caption, RITA)).toBe(500);
    expect(scoreOf(caption, NUNO)).toBe(250);
    const favourite = {
      phaseId: caption.cursor.phaseId,
      questionId: "question-caption",
      optionId: optionIdOf(caption, NUNO),
    };
    const picked = hostStep(caption, "host:pickFavourite", favourite, 3_000);
    expect(picked.ack).toEqual({ ok: true, isNoop: false });
    expect(scoreOf(picked.state, NUNO)).toBe(750);
    const updatedReveal = at(payloadsOf(screenFrames(picked), "reveal"), 0);
    expect(updatedReveal.distribution).toMatchObject({
      kind: "votes",
      favouriteOptionId: favourite.optionId,
    });
    expect(
      at(payloadsOf(playerFrames(picked, NUNO), "reveal:mine"), 0)
        .pointsAwarded,
    ).toBe(750);
    const secondPick = hostStep(
      picked.state,
      "host:pickFavourite",
      { ...favourite, optionId: optionIdOf(picked.state, RITA) },
      3_100,
    );
    expect(secondPick.ack).toEqual({ ok: true, isNoop: true });
    expect(scoreOf(secondPick.state, RITA)).toBe(500);
    expect(scoreOf(secondPick.state, NUNO)).toBe(750);
  });
});

describe("demo engine hides while scores are on show", () => {
  it("sends the scores again with the new totals when a hide lands on the leaderboard or the podium", () => {
    const toCaptionReveal = (quiz: QuizshowQuiz): QuizshowEngineState => {
      let walked = toCaptionWrite(joinedEngine({ quiz, isReviewOn: false }));
      for (const memberKey of [RITA, NUNO, BEA]) {
        walked = answerStep(
          walked,
          memberKey,
          { type: "prompt", text: `caption by ${memberKey}` },
          1_000,
        ).state;
      }
      for (const memberKey of [NUNO, BEA]) {
        walked = voteStep(
          walked,
          memberKey,
          optionIdOf(walked, RITA),
          2_000,
        ).state;
      }
      walked = voteStep(walked, RITA, optionIdOf(walked, BEA), 2_100).state;
      expect(walked.cursor.phase).toBe("reveal");
      return walked;
    };
    const hideRita = (shown: QuizshowEngineState): QuizshowEngineStep =>
      hostStep(
        shown,
        "host:hideAnswer",
        { answerId: answerIdOf(shown, RITA), isHidden: true },
        4_000,
      );
    const leaderboardState = nextStep(
      toCaptionReveal(
        quizOf([
          roundOf("caption", "caption_this", [CAPTION_QUESTION]),
          roundOf("quiz", "quiz", [CHOICE_QUESTION]),
        ]),
      ),
      3_000,
    ).state;
    expect(leaderboardState.cursor.phase).toBe("leaderboard");
    const ritaId = playerIdFor(leaderboardState, RITA);
    expect(scoreOf(leaderboardState, RITA)).toBe(500);
    expect(leaderboardState.scoresAtLastFrame[ritaId]).toBe(500);
    const hiddenOnLeaderboard = hideRita(leaderboardState);
    expect(hiddenOnLeaderboard.ack).toEqual({ ok: true, isNoop: false });
    expect(hiddenOnLeaderboard.state.scoresAtLastFrame[ritaId]).toBe(0);
    const resentScores = at(
      payloadsOf(screenFrames(hiddenOnLeaderboard), "scores"),
      0,
    );
    expect(resentScores.scope).toBe("round");
    expect(
      resentScores.entries.find((entry) => entry.entrantId === ritaId),
    ).toMatchObject({ score: 0, previousScore: 0 });
    const podiumState = nextStep(toCaptionReveal(CAPTION_QUIZ), 3_000).state;
    expect(podiumState.cursor.phase).toBe("podium");
    const podiumRitaId = playerIdFor(podiumState, RITA);
    expect(podiumState.scoresAtLastFrame[podiumRitaId]).toBe(500);
    const hiddenOnPodium = hideRita(podiumState);
    expect(hiddenOnPodium.state.scoresAtLastFrame[podiumRitaId]).toBe(0);
    // The podium opens with every place hidden, so only the hosts' scores still list Rita (contract 6.7).
    const podiumScores = at(
      payloadsOf(hostFrames(hiddenOnPodium), "scores"),
      0,
    );
    expect(podiumScores.scope).toBe("final");
    expect(
      podiumScores.entries.find((entry) => entry.entrantId === podiumRitaId),
    ).toMatchObject({ score: 0 });
    expect(payloadsOf(screenFrames(hiddenOnPodium), "podium")).toHaveLength(1);
  });

  it("keeps the scores frames out of a hide during reveal", () => {
    let state = toCaptionWrite(
      joinedEngine({ quiz: CAPTION_QUIZ, isReviewOn: false }),
    );
    for (const memberKey of [RITA, NUNO, BEA]) {
      state = answerStep(
        state,
        memberKey,
        { type: "prompt", text: `caption by ${memberKey}` },
        1_000,
      ).state;
    }
    for (const memberKey of [NUNO, BEA]) {
      state = voteStep(state, memberKey, optionIdOf(state, RITA), 2_000).state;
    }
    state = voteStep(state, RITA, optionIdOf(state, BEA), 2_100).state;
    expect(state.cursor.phase).toBe("reveal");
    const hidden = hostStep(
      state,
      "host:hideAnswer",
      { answerId: answerIdOf(state, RITA), isHidden: true },
      3_000,
    );
    expect(hidden.ack).toEqual({ ok: true, isNoop: false });
    expect(payloadsOf(screenFrames(hidden), "scores")).toEqual([]);
  });
});

describe("demo engine hiding and removal", () => {
  it("takes back a hidden answer's points and recomputes the team", () => {
    let state = engineWith({
      playMode: "teams",
      quiz: CAPTION_QUIZ,
      isReviewOn: false,
    });
    state = joinTeamed(state, RITA, "Rita", {
      newTeam: { name: "Quizzly Bears", colorKey: "circle" },
    }).state;
    const bearsId = at(state.teams, 0).teamId;
    state = joinTeamed(state, NUNO, "Nuno", { teamId: bearsId }).state;
    state = joinTeamed(state, BEA, "Bea", {
      newTeam: { name: "Disco Inferno", colorKey: "star" },
    }).state;
    const discoId = at(state.teams, 1).teamId;
    state = joinTeamed(state, KIKO, "Kiko", { teamId: discoId }).state;
    state = toCaptionWrite(state);
    for (const memberKey of [RITA, NUNO, BEA, KIKO]) {
      state = answerStep(
        state,
        memberKey,
        { type: "prompt", text: `caption by ${memberKey}` },
        1_000,
      ).state;
    }
    for (const memberKey of [NUNO, BEA, KIKO]) {
      state = voteStep(state, memberKey, optionIdOf(state, RITA), 2_000).state;
    }
    state = voteStep(state, RITA, optionIdOf(state, BEA), 2_100).state;
    expect(state.cursor.phase).toBe("reveal");
    expect(scoreOf(state, RITA)).toBe(750);
    const teamScore = (
      current: QuizshowEngineState,
      teamId: string,
    ): number | undefined =>
      current.teams.find((team) => team.teamId === teamId)?.score;
    expect(teamScore(state, bearsId)).toBe(375);
    expect(teamScore(state, discoId)).toBe(125);
    const ritaOptionId = optionIdOf(state, RITA);
    const hidden = hostStep(
      state,
      "host:hideAnswer",
      { answerId: answerIdOf(state, RITA), isHidden: true },
      3_000,
    );
    expect(hidden.ack).toEqual({ ok: true, isNoop: false });
    expect(scoreOf(hidden.state, RITA)).toBe(0);
    expect(teamScore(hidden.state, bearsId)).toBe(0);
    expect(teamScore(hidden.state, discoId)).toBe(125);
    expect(
      at(payloadsOf(screenFrames(hidden), "answer:hidden"), 0),
    ).toMatchObject({
      questionId: "question-caption",
      optionId: ritaOptionId,
    });
    const updatedReveal = at(payloadsOf(screenFrames(hidden), "reveal"), 0);
    if (updatedReveal.distribution.kind !== "votes") {
      throw new Error("Expected votes.");
    }
    expect(
      updatedReveal.distribution.entries.map((entry) => entry.optionId),
    ).not.toContain(ritaOptionId);
  });

  it("allows un-hiding during review only", () => {
    let state = toLieWrite(joinedEngine());
    for (const { memberKey, text } of LIE_TEXTS) {
      state = answerStep(
        state,
        memberKey,
        { type: "prompt", text },
        1_000,
      ).state;
    }
    expect(state.cursor.phase).toBe("review");
    const ritaAnswerId = answerIdOf(state, RITA);
    const hidden = hostStep(
      state,
      "host:hideAnswer",
      { answerId: ritaAnswerId, isHidden: true },
      2_000,
    );
    const hostView = framesForViewer(hidden.frames, {
      role: "host",
      playerId: null,
    });
    const submissions = at(payloadsOf(hostView, "review:list"), 0).submissions;
    expect(
      submissions.find((submission) => submission.answerId === ritaAnswerId)
        ?.isHidden,
    ).toBe(true);
    expect(at(payloadsOf(hostView, "answer:hidden"), 0)).toMatchObject({
      answerId: ritaAnswerId,
      optionId: null,
    });
    expect(screenFrames(hidden)).toEqual([]);
    const shown = hostStep(
      hidden.state,
      "host:hideAnswer",
      { answerId: ritaAnswerId, isHidden: false },
      2_100,
    );
    expect(shown.ack).toEqual({ ok: true, isNoop: false });
    state = hostStep(
      shown.state,
      "host:hideAnswer",
      { answerId: ritaAnswerId, isHidden: true },
      2_200,
    ).state;
    state = hostStep(
      state,
      "host:showAnswers",
      { phaseId: state.cursor.phaseId },
      3_000,
    ).state;
    expect(state.cursor.phase).toBe("vote");
    expect(
      state.current?.voteOptions?.some(
        (option) => option.answerId === ritaAnswerId,
      ),
    ).toBe(false);
    expect(
      hostStep(
        state,
        "host:hideAnswer",
        { answerId: ritaAnswerId, isHidden: false },
        3_100,
      ).ack,
    ).toMatchObject({
      ok: false,
      code: "quizshow_unhide_review_only",
      cursor: { phase: "vote" },
    });
  });

  it("removes a player, hides their party answers and closes the phase when they were the last to answer", () => {
    let state = toLieVote(joinedEngine());
    const beaOptionId = optionIdOf(state, BEA);
    state = voteStep(state, RITA, truthOptionId(state), 5_000).state;
    state = voteStep(state, NUNO, truthOptionId(state), 5_100).state;
    expect(state.cursor.phase).toBe("vote");
    const beaId = playerIdFor(state, BEA);
    const removed = hostStep(
      state,
      "host:removePlayer",
      { playerId: beaId },
      6_000,
    );
    expect(removed.ack).toEqual({ ok: true, isNoop: false });
    expect(removed.state.cursor.phase).toBe("reveal");
    expect(payloadsOf(playerFrames(removed, BEA), "player:removed")).toEqual([
      { sessionId: "demo-session", canRejoin: false },
    ]);
    const screenView = screenFrames(removed);
    expect(at(screenView, 0).event).toBe("phase:change");
    expect(at(payloadsOf(screenView, "answer:hidden"), 0).optionId).toBe(
      beaOptionId,
    );
    expect(at(payloadsOf(screenView, "lobby:update"), 0).playerCount).toBe(2);
    const distribution = at(payloadsOf(screenView, "reveal"), 0).distribution;
    if (distribution.kind !== "votes") throw new Error("Expected votes.");
    expect(distribution.entries.map((entry) => entry.text)).not.toContain(
      "a ferry",
    );
    expect(
      hostStep(removed.state, "host:removePlayer", { playerId: beaId }, 6_100)
        .ack,
    ).toEqual({
      ok: true,
      isNoop: true,
    });
    expect(
      playerStep(
        removed.state,
        BEA,
        "settings:extraTime",
        { hasExtraTime: true },
        6_200,
      ).ack,
    ).toMatchObject({
      ok: false,
      code: "quizshow_player_removed",
    });
  });
});

describe("demo engine double taps", () => {
  it("acks a joker double tap on the same round with the player's me, even once the moment has passed", () => {
    const played = playerStep(
      joinedEngine(),
      RITA,
      "joker:play",
      { roundIndex: 0 },
      0,
    );
    const doubleTap = playerStep(
      played.state,
      RITA,
      "joker:play",
      { roundIndex: 0 },
      100,
    );
    expect(doubleTap.ack).toMatchObject({
      ok: true,
      me: { hasUsedJoker: true, jokerRoundIndex: 0 },
    });
    expect(doubleTap.frames).toEqual([]);
    const reading = toRead(played.state);
    expect(reading.cursor.phase).toBe("read");
    expect(
      playerStep(reading, RITA, "joker:play", { roundIndex: 0 }, 200).ack,
    ).toMatchObject({
      ok: true,
      me: { hasUsedJoker: true, jokerRoundIndex: 0 },
    });
  });

  it("acks a teammate's joker tap on the round the team already played it on", () => {
    let state = engineWith({ playMode: "teams" });
    state = joinTeamed(state, RITA, "Rita", {
      newTeam: { name: "Quizzly Bears", colorKey: "circle" },
    }).state;
    const bearsId = at(state.teams, 0).teamId;
    state = joinTeamed(state, NUNO, "Nuno", { teamId: bearsId }).state;
    state = playerStep(state, RITA, "joker:play", { roundIndex: 0 }, 0).state;
    const teammateTap = playerStep(
      state,
      NUNO,
      "joker:play",
      { roundIndex: 0 },
      100,
    );
    expect(teammateTap.ack).toMatchObject({
      ok: true,
      me: { teamId: bearsId },
    });
    expect(teammateTap.frames).toEqual([]);
    expect(
      teammateTap.state.teams.find((team) => team.teamId === bearsId),
    ).toMatchObject({ hasUsedJoker: true, jokerRoundIndex: 0 });
  });

  it("acks a create-team double tap with the team the player already holds", () => {
    const joined = joinTeamed(engineWith({ playMode: "teams" }), RITA, "Rita", {
      newTeam: { name: "Disco Inferno", colorKey: "star" },
    });
    const first = playerStep(
      joined.state,
      RITA,
      "lobby:createTeam",
      { name: "Quizzly Bears", colorKey: "circle" },
      0,
    );
    // Rita was Disco Inferno's only player, so the lobby deleted it as she left.
    const bearsId = at(first.state.teams, 0).teamId;
    expect(first.ack).toMatchObject({ ok: true, teamId: bearsId });
    const doubleTap = playerStep(
      first.state,
      RITA,
      "lobby:createTeam",
      { name: " quizzly bears ", colorKey: "circle" },
      100,
    );
    expect(doubleTap.ack).toMatchObject({
      ok: true,
      teamId: bearsId,
      me: { teamId: bearsId },
    });
    expect(doubleTap.frames).toEqual([]);
    expect(doubleTap.state.teams).toHaveLength(1);
    // A tap in another colour is a new team request. Nuno keeps the Bears
    // occupied, so their name stays taken (a sole player may reuse it).
    const sharedBears = joinTeamed(first.state, NUNO, "Nuno", {
      teamId: bearsId,
    }).state;
    expect(
      playerStep(
        sharedBears,
        RITA,
        "lobby:createTeam",
        { name: "Quizzly Bears", colorKey: "triangle" },
        100,
      ).ack,
    ).toMatchObject({ ok: false, code: "quizshow_team_name_taken" });
  });
});

describe("demo engine host:renameTeam names (contract 6.13)", () => {
  it("refuses a name another team holds by the fold key: accents, case and repeated spaces", () => {
    let state = engineWith({ playMode: "teams" });
    state = joinTeamed(state, RITA, "Rita", {
      newTeam: { name: "Quizzly Bears", colorKey: "circle" },
    }).state;
    state = joinTeamed(state, NUNO, "Nuno", {
      newTeam: { name: "Spill the Tea", colorKey: "triangle" },
    }).state;
    const teaId = at(state.teams, 1).teamId;
    expect(
      hostStep(
        state,
        "host:renameTeam",
        { teamId: teaId, name: "Quízzly   BEARS" },
        100,
      ).ack,
    ).toMatchObject({ ok: false, code: "quizshow_team_name_taken" });
    expect(
      hostStep(state, "host:renameTeam", { teamId: teaId, name: "   " }, 100)
        .ack,
    ).toMatchObject({ ok: false, code: "quizshow_text_blank" });
    const renamed = hostStep(
      state,
      "host:renameTeam",
      { teamId: teaId, name: "Tea Time" },
      100,
    );
    expect(renamed.ack).toMatchObject({ ok: true, isNoop: false });
    expect(at(renamed.state.teams, 1).name).toBe("Tea Time");
  });
});

describe("demo engine lobby teams with nobody left in them", () => {
  it("deletes a lobby team when its last player picks another team, freeing its name and colour", () => {
    let state = engineWith({ playMode: "teams" });
    state = joinTeamed(state, RITA, "Rita", {
      newTeam: { name: "Quizzly Bears", colorKey: "circle" },
    }).state;
    const bearsId = at(state.teams, 0).teamId;
    state = joinTeamed(state, NUNO, "Nuno", {
      newTeam: { name: "Spill the Tea", colorKey: "triangle" },
    }).state;
    const picked = playerStep(
      state,
      NUNO,
      "lobby:pickTeam",
      { teamId: bearsId },
      100,
    );
    expect(picked.ack).toMatchObject({ ok: true, me: { teamId: bearsId } });
    expect(picked.state.teams.map((team) => team.teamId)).toEqual([bearsId]);
    const lobby = at(payloadsOf(screenFrames(picked), "lobby:update"), 0);
    expect(lobby.teams.map((team) => team.teamId)).toEqual([bearsId]);
    expect(
      joinTeamed(
        picked.state,
        BEA,
        "Bea",
        { newTeam: { name: "Spill the Tea", colorKey: "triangle" } },
        200,
      ).ack,
    ).toMatchObject({ ok: true });
  });

  it("deletes the team a player starts a new one from only once nobody is left in it", () => {
    let state = engineWith({ playMode: "teams" });
    state = joinTeamed(state, RITA, "Rita", {
      newTeam: { name: "Quizzly Bears", colorKey: "circle" },
    }).state;
    const bearsId = at(state.teams, 0).teamId;
    state = joinTeamed(state, NUNO, "Nuno", { teamId: bearsId }).state;
    const ritaCreated = playerStep(
      state,
      RITA,
      "lobby:createTeam",
      { name: "Disco Inferno", colorKey: "star" },
      100,
    );
    expect(ritaCreated.state.teams.map((team) => team.name)).toEqual([
      "Quizzly Bears",
      "Disco Inferno",
    ]);
    const nunoCreated = playerStep(
      ritaCreated.state,
      NUNO,
      "lobby:createTeam",
      { name: "Spill the Tea", colorKey: "triangle" },
      200,
    );
    expect(nunoCreated.ack).toMatchObject({ ok: true });
    expect(nunoCreated.state.teams.map((team) => team.name)).toEqual([
      "Disco Inferno",
      "Spill the Tea",
    ]);
    const lobby = at(payloadsOf(screenFrames(nunoCreated), "lobby:update"), 0);
    expect(lobby.teams.map((team) => team.name)).toEqual([
      "Disco Inferno",
      "Spill the Tea",
    ]);
  });

  it("deletes a lobby team when the host removes its last player, and keeps every team once the game runs", () => {
    let state = engineWith({ playMode: "teams" });
    state = joinTeamed(state, RITA, "Rita", {
      newTeam: { name: "Quizzly Bears", colorKey: "circle" },
    }).state;
    const bearsId = at(state.teams, 0).teamId;
    state = joinTeamed(state, NUNO, "Nuno", {
      newTeam: { name: "Spill the Tea", colorKey: "triangle" },
    }).state;
    const teaId = at(state.teams, 1).teamId;
    state = joinTeamed(state, BEA, "Bea", { teamId: teaId }).state;
    state = joinTeamed(state, KIKO, "Kiko", {
      newTeam: { name: "Disco Inferno", colorKey: "star" },
    }).state;
    state = hostStep(
      state,
      "host:removePlayer",
      { playerId: playerIdFor(state, BEA) },
      100,
    ).state;
    expect(state.teams).toHaveLength(3);
    const removedInLobby = hostStep(
      state,
      "host:removePlayer",
      { playerId: playerIdFor(state, KIKO) },
      200,
    );
    expect(removedInLobby.ack).toEqual({ ok: true, isNoop: false });
    expect(removedInLobby.state.teams.map((team) => team.teamId)).toEqual([
      bearsId,
      teaId,
    ]);
    const lobby = at(
      payloadsOf(screenFrames(removedInLobby), "lobby:update"),
      0,
    );
    expect(lobby.teams.map((team) => team.teamId)).toEqual([bearsId, teaId]);
    state = hostStep(
      removedInLobby.state,
      "host:start",
      { phaseId: "0" },
      300,
    ).state;
    state = hostStep(
      state,
      "host:removePlayer",
      { playerId: playerIdFor(state, NUNO) },
      400,
    ).state;
    expect(state.cursor.status).toBe("running");
    expect(state.teams.map((team) => team.teamId)).toEqual([bearsId, teaId]);
  });
});

describe("demo engine new teams founded from a team the player leaves empty", () => {
  it("lets a team's only player start a new team in their own team's colour", () => {
    const joined = joinTeamed(engineWith({ playMode: "teams" }), RITA, "Rita", {
      newTeam: { name: "Quizzly Bears", colorKey: "circle" },
    });
    const created = playerStep(
      joined.state,
      RITA,
      "lobby:createTeam",
      { name: "Cubs", colorKey: "circle" },
      100,
    );
    const cubsId = at(created.state.teams, 0).teamId;
    expect(created.ack).toMatchObject({
      ok: true,
      teamId: cubsId,
      me: { teamId: cubsId },
    });
    expect(
      created.state.teams.map((team) => [team.name, team.colorKey]),
    ).toEqual([["Cubs", "circle"]]);
  });

  it("lets a team's only player start a new team when the session is at the team limit", () => {
    let state = engineWith({ playMode: "teams" });
    const teamColorKeys = QUIZSHOW_TEAM_COLOR_KEYS.slice(
      0,
      QUIZSHOW_LIMITS.teamsPerSessionMax,
    );
    // Screen names are unique in a session, so each founder has their own.
    teamColorKeys.forEach((colorKey, teamIndex) => {
      state = joinTeamed(
        state,
        `member-founder-${teamIndex}`,
        `Founder ${teamIndex}`,
        { newTeam: { name: `Team ${teamIndex}`, colorKey } },
      ).state;
    });
    expect(state.teams).toHaveLength(QUIZSHOW_LIMITS.teamsPerSessionMax);
    const firstColorKey = at(teamColorKeys, 0);
    const created = playerStep(
      state,
      "member-founder-0",
      "lobby:createTeam",
      { name: "Fresh Start", colorKey: firstColorKey },
      100,
    );
    expect(created.ack).toMatchObject({ ok: true });
    expect(created.state.teams).toHaveLength(
      QUIZSHOW_LIMITS.teamsPerSessionMax,
    );
    expect(created.state.teams.map((team) => team.name)).not.toContain(
      "Team 0",
    );
    expect(created.state.teams.map((team) => team.name)).toContain(
      "Fresh Start",
    );
  });

  it("keeps the checks on a team another player is still in", () => {
    let state = engineWith({ playMode: "teams" });
    state = joinTeamed(state, RITA, "Rita", {
      newTeam: { name: "Quizzly Bears", colorKey: "circle" },
    }).state;
    const bearsId = at(state.teams, 0).teamId;
    state = joinTeamed(state, NUNO, "Nuno", { teamId: bearsId }).state;
    const refused = playerStep(
      state,
      RITA,
      "lobby:createTeam",
      { name: "Cubs", colorKey: "circle" },
      100,
    );
    expect(refused.ack).toMatchObject({
      ok: false,
      code: "quizshow_team_color_taken",
    });
    expect(refused.frames).toEqual([]);
  });
});

describe("demo engine lobby rules and the screen", () => {
  it("plays a joker once per night at an allowed moment", () => {
    let state = joinedEngine();
    expect(
      playerStep(state, RITA, "joker:play", { roundIndex: 1 }, 0).ack,
    ).toMatchObject({
      ok: false,
      code: "quizshow_joker_not_allowed",
    });
    const played = playerStep(state, RITA, "joker:play", { roundIndex: 0 }, 0);
    expect(played.ack).toMatchObject({
      ok: true,
      me: { hasUsedJoker: true, jokerRoundIndex: 0 },
    });
    expect(payloadsOf(playerFrames(played, RITA), "me:update")).toHaveLength(1);
    state = played.state;
    expect(
      playerStep(state, RITA, "joker:play", { roundIndex: 1 }, 0).ack,
    ).toMatchObject({
      ok: false,
      code: "quizshow_joker_not_allowed",
    });
    state = toRead(state);
    expect(
      playerStep(state, NUNO, "joker:play", { roundIndex: 0 }, 100).ack,
    ).toMatchObject({
      ok: false,
      code: "quizshow_joker_not_allowed",
    });
    state = skipStep(skipStep(state, 200).state, 300).state;
    expect(state.cursor).toMatchObject({ phase: "leaderboard", roundIndex: 0 });
    expect(
      playerStep(state, NUNO, "joker:play", { roundIndex: 1 }, 400).ack,
    ).toMatchObject({
      ok: true,
      me: { hasUsedJoker: true, jokerRoundIndex: 1 },
    });
    expect(
      playerStep(state, RITA, "joker:play", { roundIndex: 1 }, 400).ack,
    ).toMatchObject({
      ok: false,
      code: "quizshow_joker_used",
    });
  });

  it("locks names and teams once the game starts", () => {
    let state = engineWith({ playMode: "teams" });
    state = joinTeamed(state, RITA, "Rita", {
      newTeam: { name: "Quizzly Bears", colorKey: "circle" },
    }).state;
    const bearsId = at(state.teams, 0).teamId;
    state = joinTeamed(state, NUNO, "Nuno", {
      newTeam: { name: "Spill the Tea", colorKey: "triangle" },
    }).state;
    const teaId = at(state.teams, 1).teamId;
    state = hostStep(state, "host:start", { phaseId: "0" }, 0).state;
    const closed = { ok: false, code: "quizshow_team_change_closed" };
    expect(
      playerStep(
        state,
        RITA,
        "lobby:setName",
        { screenName: "Rita Moment" },
        100,
      ).ack,
    ).toMatchObject(closed);
    expect(
      playerStep(state, RITA, "lobby:pickTeam", { teamId: teaId }, 100).ack,
    ).toMatchObject(closed);
    expect(
      playerStep(
        state,
        RITA,
        "lobby:createTeam",
        { name: "Disco Inferno", colorKey: "star" },
        100,
      ).ack,
    ).toMatchObject(closed);
    expect(
      joinTeamed(
        state,
        KIKO,
        "Kiko",
        { newTeam: { name: "Disco Inferno", colorKey: "star" } },
        100,
      ).ack,
    ).toMatchObject(closed);
    expect(
      joinTeamed(state, KIKO, "Kiko", { teamId: bearsId }, 100).ack,
    ).toMatchObject({
      ok: true,
      me: { teamId: bearsId },
    });
  });

  it("mutes the screen for every host and the screen, and acks a repeat as a noop", () => {
    const state = joinedEngine();
    const muted = hostStep(
      state,
      "host:setScreenMuted",
      { isMuted: true },
      100,
    );
    expect(muted.ack).toEqual({ ok: true, isNoop: false });
    expect(muted.frames).toEqual([
      {
        audience: "screen",
        frame: { event: "screen:muted", payload: { isMuted: true } },
      },
      {
        audience: "hosts",
        frame: { event: "screen:muted", payload: { isMuted: true } },
      },
    ]);
    expect(
      engineSessionStateFor(muted.state, { role: "screen" }).isScreenMuted,
    ).toBe(true);
    expect(
      engineSessionStateFor(muted.state, { role: "host" }).isScreenMuted,
    ).toBe(true);
    expect(
      engineSessionStateFor(muted.state, {
        role: "player",
        memberKey: RITA,
        suggestedScreenName: "Rita",
      }).isScreenMuted,
    ).toBe(true);
    const repeat = hostStep(
      muted.state,
      "host:setScreenMuted",
      { isMuted: true },
      200,
    );
    expect(repeat.ack).toEqual({ ok: true, isNoop: true });
    expect(repeat.frames).toEqual([]);
  });
});

describe("demo engine coordinator rulings on moves and points", () => {
  it("checks host:end like a moving command, so a stale or repeated End is a no-op", () => {
    let state = toOpen(joinedEngine());
    for (const memberKey of [RITA, NUNO, BEA]) {
      state = answerStep(
        state,
        memberKey,
        { type: "multiple_choice", optionIndex: 1 },
        5_000,
      ).state;
    }
    const revealPhaseId = state.cursor.phaseId;
    const ended = hostStep(
      state,
      "host:end",
      { phaseId: revealPhaseId },
      6_000,
    );
    expect(ended.state.cursor.phase).toBe("podium");
    const repeat = hostStep(
      ended.state,
      "host:end",
      { phaseId: revealPhaseId },
      6_100,
    );
    expect(repeat.ack).toEqual({ ok: true, isNoop: true });
    expect(repeat.state.cursor.phase).toBe("podium");
    expect(
      hostStep(ended.state, "host:end", { phaseId: "0" }, 6_200).ack,
    ).toMatchObject({
      ok: false,
      code: "quizshow_stale_phase",
      cursor: { phase: "podium" },
    });
    const finished = hostStep(
      ended.state,
      "host:end",
      { phaseId: ended.state.cursor.phaseId },
      6_300,
    );
    expect(finished.state.cursor).toMatchObject({
      phase: "ended",
      status: "finished",
    });
  });

  it("closes once everyone still allowed to submit has, so a standard player past the deadline holds nothing", () => {
    let state = toOpen(joinedEngine({}, BEA));
    state = answerStep(
      state,
      RITA,
      { type: "multiple_choice", optionIndex: 1 },
      5_000,
    ).state;
    state = tickStep(state, 24_500).state;
    expect(state.cursor.phase).toBe("open");
    // Nuno never answered and his deadline plus grace has passed, so Bea's answer closes the phase.
    const result = answerStep(
      state,
      BEA,
      { type: "multiple_choice", optionIndex: 1 },
      30_000,
    );
    expect(result.state.cursor.phase).toBe("reveal");
  });

  it("averages a team over the members present at the opening, a removed one counting 0", () => {
    let state = engineWith({ playMode: "teams" });
    state = joinTeamed(state, RITA, "Rita", {
      newTeam: { name: "Quizzly Bears", colorKey: "circle" },
    }).state;
    const bearsId = at(state.teams, 0).teamId;
    state = joinTeamed(state, NUNO, "Nuno", { teamId: bearsId }).state;
    state = joinTeamed(state, BEA, "Bea", {
      newTeam: { name: "Spill the Tea", colorKey: "triangle" },
    }).state;
    state = toOpen(state);
    state = answerStep(
      state,
      RITA,
      { type: "multiple_choice", optionIndex: 1 },
      4_000,
    ).state;
    state = answerStep(
      state,
      NUNO,
      { type: "multiple_choice", optionIndex: 1 },
      4_000,
    ).state;
    state = hostStep(
      state,
      "host:removePlayer",
      { playerId: playerIdFor(state, NUNO) },
      5_000,
    ).state;
    state = answerStep(
      state,
      BEA,
      { type: "multiple_choice", optionIndex: 0 },
      6_000,
    ).state;
    expect(state.cursor.phase).toBe("reveal");
    expect(scoreOf(state, RITA)).toBe(1_100);
    // (1100 + 0) / 2: Nuno was present at the opening and counts 0 once removed.
    expect(state.teams.find((team) => team.teamId === bearsId)?.score).toBe(
      550,
    );
  });

  it("counts no vote from a voter removed before the reveal", () => {
    let state = toLieVote(joinedEngine());
    state = voteStep(state, NUNO, optionIdOf(state, RITA), 5_000).state;
    state = voteStep(state, BEA, optionIdOf(state, RITA), 5_100).state;
    state = hostStep(
      state,
      "host:removePlayer",
      { playerId: playerIdFor(state, NUNO) },
      5_200,
    ).state;
    expect(state.cursor.phase).toBe("vote");
    state = voteStep(state, RITA, truthOptionId(state), 5_300).state;
    expect(state.cursor.phase).toBe("reveal");
    // The truth (1000) plus Bea fooled (500); Nuno's vote counts for nobody.
    expect(scoreOf(state, RITA)).toBe(1_500);
  });
});

describe("demo engine coordinator rulings on time and favourites", () => {
  it("keeps the signed remainder when a pause falls inside the grace", () => {
    const opened = toOpen(joinedEngine());
    const paused = hostStep(
      opened,
      "host:pause",
      { phaseId: opened.cursor.phaseId },
      24_300,
    ).state;
    expect(paused.cursor).toMatchObject({
      pausedRemainingMs: -300,
      pausedExtraTimeRemainingMs: 9_700,
    });
    const resumed = hostStep(
      paused,
      "host:resume",
      { phaseId: paused.cursor.phaseId },
      60_000,
    ).state;
    expect(resumed.cursor).toMatchObject({
      deadline: 59_700,
      extraTimeDeadline: 69_700,
    });
    const choice: QuizshowAnswerPayload = {
      type: "multiple_choice",
      optionIndex: 1,
    };
    expect(answerStep(resumed, RITA, choice, 60_200).ack).toMatchObject({
      ok: true,
      isDuplicate: false,
    });
    expect(answerStep(resumed, RITA, choice, 60_201).ack).toMatchObject({
      ok: false,
      code: "quizshow_phase_closed",
    });
    expect(tickStep(resumed, 60_199).state.cursor.phase).toBe("open");
    expect(tickStep(resumed, 60_200).state.cursor.phase).toBe("reveal");
  });

  it("resets the idle clock on every host command attempt, refused ones included", () => {
    const state = joinedEngine();
    const refused = hostStep(state, "host:start", { phaseId: "7" }, 7_000_000);
    expect(refused.ack).toMatchObject({
      ok: false,
      code: "quizshow_stale_phase",
    });
    expect(refused.frames).toEqual([]);
    expect(refused.state.lastHostCommandAt).toBe(7_000_000);
    expect(refused.state.cursor).toEqual(state.cursor);
  });

  it("clears the favourite when its answer is hidden", () => {
    let state = toCaptionWrite(
      joinedEngine({ quiz: CAPTION_QUIZ, isReviewOn: false }),
    );
    for (const memberKey of [RITA, NUNO, BEA]) {
      state = answerStep(
        state,
        memberKey,
        { type: "prompt", text: `caption by ${memberKey}` },
        1_000,
      ).state;
    }
    state = voteStep(state, RITA, optionIdOf(state, NUNO), 2_000).state;
    state = voteStep(state, NUNO, optionIdOf(state, RITA), 2_100).state;
    state = voteStep(state, BEA, optionIdOf(state, RITA), 2_200).state;
    const nunoOptionId = optionIdOf(state, NUNO);
    state = hostStep(
      state,
      "host:pickFavourite",
      {
        phaseId: state.cursor.phaseId,
        questionId: "question-caption",
        optionId: nunoOptionId,
      },
      3_000,
    ).state;
    expect(scoreOf(state, NUNO)).toBe(750);
    const hidden = hostStep(
      state,
      "host:hideAnswer",
      { answerId: answerIdOf(state, NUNO), isHidden: true },
      3_100,
    );
    expect(hidden.state.current?.favouriteOptionId).toBeNull();
    expect(scoreOf(hidden.state, NUNO)).toBe(0);
    const distribution = at(
      payloadsOf(screenFrames(hidden), "reveal"),
      0,
    ).distribution;
    expect(distribution).toMatchObject({
      kind: "votes",
      favouriteOptionId: null,
    });
  });

  it("stops taking fakes after three too-close tries and still lets the player vote", () => {
    let state = toLieWrite(joinedEngine());
    for (const attempt of [1_000, 1_100, 1_200]) {
      const result = answerStep(
        state,
        RITA,
        { type: "prompt", text: "a sauna" },
        attempt,
      );
      expect(result.ack).toMatchObject({
        ok: false,
        code: "quizshow_fake_too_close",
      });
      state = result.state;
    }
    expect(state.current?.tooCloseFakeCounts?.[playerIdFor(state, RITA)]).toBe(
      3,
    );
    expect(
      answerStep(state, RITA, { type: "prompt", text: "a basement" }, 1_300)
        .ack,
    ).toMatchObject({
      ok: false,
      code: "quizshow_fake_too_close",
    });
    state = answerStep(
      state,
      NUNO,
      { type: "prompt", text: "a rooftop" },
      2_000,
    ).state;
    state = answerStep(
      state,
      BEA,
      { type: "prompt", text: "a ferry" },
      3_000,
    ).state;
    expect(state.cursor.phase).toBe("write");
    state = nextStep(state, 4_000).state;
    state = hostStep(
      state,
      "host:showAnswers",
      { phaseId: state.cursor.phaseId },
      5_000,
    ).state;
    expect(state.cursor.phase).toBe("vote");
    expect(state.current?.voteOptions).toHaveLength(3);
    expect(
      voteStep(state, RITA, truthOptionId(state), 6_000).ack,
    ).toMatchObject({ ok: true, isDuplicate: false });
  });
});

/** Started, the first round's one question skipped: its leaderboard, with the next step named by `cursor.upNext`. */
function toFirstLeaderboard(quiz: QuizshowQuiz): QuizshowEngineState {
  const started = hostStep(
    joinedEngine({ quiz }),
    "host:start",
    { phaseId: "0" },
    0,
  ).state;
  return skipStep(nextStep(nextStep(started, 0).state, 0).state, 0).state;
}

/** The leaderboard of the first round played for real: opened, answered by nobody, closed, revealed and scored. */
function toScoredLeaderboard(quiz: QuizshowQuiz): QuizshowEngineState {
  const started = hostStep(
    joinedEngine({ quiz }),
    "host:start",
    { phaseId: "0" },
    0,
  ).state;
  let walked = nextStep(started, 0).state;
  walked = tickStep(walked, 4_000).state;
  walked = nextStep(walked, 4_100).state;
  walked = nextStep(walked, 4_200).state;
  return nextStep(walked, 4_300).state;
}

/** The next round of the running order played with one skip, back on a leaderboard. */
function playNextRoundSkipped(state: QuizshowEngineState): QuizshowEngineState {
  const intro = nextStep(state, 0).state;
  return skipStep(nextStep(intro, 0).state, 0).state;
}

const WHEEL_SPIN_START = 1_000;

/** The first leaderboard of a night whose next step is a wheel, then the wheel itself, not yet spun. */
function toWheelPhase(quiz: QuizshowQuiz): QuizshowEngineState {
  return nextStep(toFirstLeaderboard(quiz), 0).state;
}

function spinStep(state: QuizshowEngineState, now: number): QuizshowEngineStep {
  return hostStep(state, "host:spin", { phaseId: state.cursor.phaseId }, now);
}

function finishWheelStep(
  state: QuizshowEngineState,
  now: number,
): QuizshowEngineStep {
  return hostStep(
    state,
    "host:finishWheel",
    { phaseId: state.cursor.phaseId },
    now,
  );
}

function spinOf(state: QuizshowEngineState) {
  const spin = state.wheelProgress.wheel?.spin ?? null;
  if (spin === null) throw new Error("The wheel has not been spun.");
  return spin;
}

function spunWheel(quiz: QuizshowQuiz): QuizshowEngineState {
  return spinStep(toWheelPhase(quiz), WHEEL_SPIN_START).state;
}

/** The row of the slice the spin landed on. */
function landedRowOf(state: QuizshowEngineState): number {
  const wheel = state.wheelProgress.wheel;
  if (wheel === null) throw new Error("No wheel is open.");
  const landedRow = drawnWheelSliceRoundIndexes(
    state.quiz.rounds,
    wheel,
    state.wheelProgress,
  )[spinOf(state).landedSliceIndex];
  if (landedRow === undefined)
    throw new Error("The spin landed off the wheel.");
  return landedRow;
}

function hostWheelView(state: QuizshowEngineState) {
  return engineSessionStateFor(state, { role: "host" }).wheel;
}

describe("wheel host commands", () => {
  it("spins once on a double tap", () => {
    const leaderboard = toFirstLeaderboard(PICK_ROUND_NIGHT);
    const wheeling = nextStep(leaderboard, 0).state;
    const wheelPhaseId = wheeling.cursor.phaseId;
    const first = hostStep(
      wheeling,
      "host:spin",
      { phaseId: wheelPhaseId },
      WHEEL_SPIN_START,
    );
    expect(first.ack).toEqual({ ok: true, isNoop: false });
    expect(first.state.cursor.phase).toBe("wheel");
    expect(first.state.cursor.phaseId).not.toBe(wheelPhaseId);
    expect(spinOf(first.state).startedAt).toBe(WHEEL_SPIN_START);
    expect(hostWheelView(first.state)?.spinNumber).toBe(1);
    const second = hostStep(
      first.state,
      "host:spin",
      { phaseId: wheelPhaseId },
      WHEEL_SPIN_START + 10,
    );
    expect(second.ack).toEqual({ ok: true, isNoop: true });
    expect(second.state.cursor.phaseId).toBe(first.state.cursor.phaseId);
    expect(spinOf(second.state)).toEqual(spinOf(first.state));
    const third = hostStep(
      first.state,
      "host:spin",
      { phaseId: leaderboard.cursor.phaseId },
      WHEEL_SPIN_START + 20,
    );
    expect(third.ack).toMatchObject({
      ok: false,
      code: "quizshow_stale_phase",
      cursor: { phase: "wheel", phaseId: first.state.cursor.phaseId },
    });
  });

  it("refuses a spin and a next while the wheel turns", () => {
    const spun = spunWheel(PICK_ROUND_NIGHT);
    const landsAt = wheelSpinLandsAt(spinOf(spun));
    const stillTurning = landsAt - 251;
    const spinRefused = spinStep(spun, stillTurning);
    expect(spinRefused.ack).toEqual({
      ok: false,
      code: "quizshow_wheel_spinning",
      message: "quizshow_wheel_spinning",
    });
    expect(spinRefused.state.cursor.phaseId).toBe(spun.cursor.phaseId);
    const nextRefused = nextStep(spun, stillTurning);
    expect(nextRefused.ack).toEqual({
      ok: false,
      code: "quizshow_wheel_spinning",
      message: "quizshow_wheel_spinning",
    });
    const nextAccepted = nextStep(spun, landsAt - 250);
    expect(nextAccepted.ack).toEqual({ ok: true, isNoop: false });
    expect(nextAccepted.state.cursor.phase).toBe("round_intro");
    expect(nextAccepted.state.cursor.roundIndex).toBe(landedRowOf(spun));
  });

  it("refuses next before any spin", () => {
    const result = nextStep(toWheelPhase(PICK_ROUND_NIGHT), WHEEL_SPIN_START);
    expect(result.ack).toEqual({
      ok: false,
      code: "quizshow_wheel_not_spun",
      message: "quizshow_wheel_not_spun",
    });
    expect(result.state.cursor.phase).toBe("wheel");
  });

  it("spins again among the same slices and keeps the spin number", () => {
    const spun = spunWheel(PICK_ROUND_NIGHT);
    const restAngle = spun.wheelProgress.wheel?.restAngle;
    const landsAt = wheelSpinLandsAt(spinOf(spun));
    const again = spinStep(spun, landsAt);
    expect(again.ack).toEqual({ ok: true, isNoop: false });
    expect(again.state.cursor.phase).toBe("wheel");
    expect(again.state.cursor.phaseId).not.toBe(spun.cursor.phaseId);
    expect(spinOf(again.state).startedAt).toBe(landsAt);
    expect(spinOf(again.state).startAngle).toBe(restAngle);
    expect(hostWheelView(again.state)?.spinNumber).toBe(1);
    const drawnSlices =
      hostWheelView(again.state)?.slices.filter((slice) => !slice.isPlayed) ??
      [];
    expect(drawnSlices.map((slice) => slice.roundIndex)).toEqual([2, 3, 4]);
    expect(drawnSlices[spinOf(again.state).landedSliceIndex]).toBeDefined();
  });

  it("refuses wheel commands while paused", () => {
    const spun = spunWheel(PICK_ROUND_NIGHT);
    const paused = hostStep(
      spun,
      "host:pause",
      { phaseId: spun.cursor.phaseId },
      WHEEL_SPIN_START + 500,
    );
    expect(paused.ack).toEqual({ ok: true, isNoop: false });
    expect(paused.state.cursor.status).toBe("paused");
    const landsAt = wheelSpinLandsAt(spinOf(spun));
    for (const refused of [
      spinStep(paused.state, landsAt),
      nextStep(paused.state, landsAt),
      finishWheelStep(paused.state, landsAt),
    ]) {
      expect(refused.ack).toMatchObject({
        ok: false,
        code: "quizshow_session_paused",
        cursor: { phase: "wheel", status: "paused" },
      });
    }
    const resumeAt = landsAt + 4_000;
    const resumed = hostStep(
      paused.state,
      "host:resume",
      { phaseId: paused.state.cursor.phaseId },
      resumeAt,
    );
    expect(resumed.ack).toEqual({ ok: true, isNoop: false });
    expect(spinOf(resumed.state).startedAt).toBe(WHEEL_SPIN_START);
    expect(isWheelSpinLanded(spinOf(resumed.state), resumeAt)).toBe(true);
    expect(nextStep(resumed.state, resumeAt).ack).toEqual({
      ok: true,
      isNoop: false,
    });
  });

  it("refuses skip in the wheel", () => {
    const result = skipStep(toWheelPhase(PICK_ROUND_NIGHT), WHEEL_SPIN_START);
    expect(result.ack).toMatchObject({
      ok: false,
      code: "quizshow_nothing_to_skip",
      cursor: { phase: "wheel" },
    });
  });
});

describe("wheel host commands for the next round and for finishing", () => {
  it("spins for the next round from an eligible leaderboard", () => {
    const leaderboard = toFirstLeaderboard(UNPLANNED_NIGHT);
    expect(leaderboard.cursor).toMatchObject({
      phase: "leaderboard",
      canSpinForNextRound: true,
    });
    const spun = spinStep(leaderboard, WHEEL_SPIN_START);
    expect(spun.ack).toEqual({ ok: true, isNoop: false });
    expect(spun.state.cursor.phase).toBe("wheel");
    const wheelView = hostWheelView(spun.state);
    expect(wheelView?.wheelRoundIndex).toBeNull();
    expect(wheelView?.slices.map((slice) => slice.roundIndex)).toEqual([
      1, 2, 3,
    ]);
    expect(wheelView?.slices.every((slice) => slice.wheelBonus === 0)).toBe(
      true,
    );
    expect(spinOf(spun.state).startedAt).toBe(WHEEL_SPIN_START);
    const landedRow = landedRowOf(spun.state);
    const played = nextStep(spun.state, wheelSpinLandsAt(spinOf(spun.state)));
    expect(played.state.cursor).toMatchObject({
      phase: "round_intro",
      roundIndex: landedRow,
    });
    const afterRound = playNextRoundSkipped(played.state);
    expect(afterRound.cursor.phase).toBe("leaderboard");
    const expectedNextRow = [1, 2, 3].find((row) => row !== landedRow);
    expect(afterRound.cursor.upNext).toEqual({
      kind: "round",
      roundIndex: expectedNextRow,
    });
  });

  it("refuses the unplanned spin when a wheel comes next", () => {
    const result = spinStep(
      toFirstLeaderboard(PICK_ROUND_NIGHT),
      WHEEL_SPIN_START,
    );
    expect(result.ack).toEqual({
      ok: false,
      code: "quizshow_wheel_already_next",
      message: "quizshow_wheel_already_next",
    });
    expect(result.state.cursor.phase).toBe("leaderboard");
  });

  it("refuses the unplanned spin with one round left", () => {
    let leaderboard = toFirstLeaderboard(UNPLANNED_NIGHT);
    leaderboard = playNextRoundSkipped(leaderboard);
    leaderboard = playNextRoundSkipped(leaderboard);
    expect(leaderboard.cursor).toMatchObject({
      phase: "leaderboard",
      roundIndex: 2,
    });
    const result = spinStep(leaderboard, WHEEL_SPIN_START);
    expect(result.ack).toEqual({
      ok: false,
      code: "quizshow_wheel_spin_too_few_rounds",
      message: "quizshow_wheel_spin_too_few_rounds",
    });
    expect(result.state.cursor.phase).toBe("leaderboard");
  });

  it("finishes the wheel while it turns", () => {
    const spun = spunWheel(PICK_ROUND_NIGHT);
    const inTheAir = wheelSpinLandsAt(spinOf(spun)) - 1_000;
    const result = finishWheelStep(spun, inTheAir);
    expect(result.ack).toEqual({ ok: true, isNoop: false });
    expect(result.state.wheelProgress.closedWheelRoundIndexes).toEqual([1]);
    expect(result.state.wheelProgress.wheel).toBeNull();
    expect(result.state.cursor).toMatchObject({
      phase: "round_intro",
      roundIndex: 5,
    });
  });

  it("refuses finishing a wheel outside the wheel phase", () => {
    const result = finishWheelStep(
      toFirstLeaderboard(PICK_ROUND_NIGHT),
      WHEEL_SPIN_START,
    );
    expect(result.ack).toMatchObject({
      ok: false,
      code: "quizshow_no_wheel_open",
      cursor: { phase: "leaderboard" },
    });
  });

  it("ends the night from the wheel with the podium once a question scored", () => {
    const wheeling = nextStep(toScoredLeaderboard(PICK_ROUND_NIGHT), 4_400);
    expect(wheeling.state.cursor.phase).toBe("wheel");
    const ended = hostStep(
      wheeling.state,
      "host:end",
      { phaseId: wheeling.state.cursor.phaseId },
      4_500,
    );
    expect(ended.ack).toEqual({ ok: true, isNoop: false });
    expect(ended.state.cursor.phase).toBe("podium");
  });
});

describe("wheel joker rule", () => {
  function jokerAck(state: QuizshowEngineState, roundIndex: number) {
    return playerStep(state, RITA, "joker:play", { roundIndex }, 0).ack;
  }

  it("refuses a joker on a wheel row", () => {
    expect(jokerAck(joinedEngine({ quiz: PICK_ROUND_NIGHT }), 1)).toMatchObject(
      {
        ok: false,
        code: "quizshow_joker_not_allowed",
      },
    );
  });

  it("refuses a joker in the lobby before a wheel", () => {
    expect(
      jokerAck(joinedEngine({ quiz: WHEEL_FIRST_NIGHT }), 1),
    ).toMatchObject({ ok: false, code: "quizshow_joker_wheel_next" });
  });

  it("refuses a joker on a leaderboard before a wheel", () => {
    expect(jokerAck(toFirstLeaderboard(PICK_ROUND_NIGHT), 2)).toMatchObject({
      ok: false,
      code: "quizshow_joker_wheel_next",
    });
  });

  it("accepts a joker on the landed round's card", () => {
    const spun = spunWheel(PICK_ROUND_NIGHT);
    const landedRow = landedRowOf(spun);
    const card = nextStep(spun, wheelSpinLandsAt(spinOf(spun))).state;
    expect(card.cursor).toMatchObject({
      phase: "round_intro",
      roundIndex: landedRow,
    });
    expect(jokerAck(card, landedRow)).toMatchObject({ ok: true });
  });

  it("accepts a joker on the leaderboard for the round that comes next", () => {
    const leaderboard = toFirstLeaderboard(UNPLANNED_NIGHT);
    expect(leaderboard.cursor.upNext).toEqual({ kind: "round", roundIndex: 1 });
    expect(jokerAck(leaderboard, 1)).toMatchObject({ ok: true });
    expect(jokerAck(leaderboard, 2)).toMatchObject({
      ok: false,
      code: "quizshow_joker_not_allowed",
    });
  });

  it("refuses a joker in the wheel phase", () => {
    expect(jokerAck(toWheelPhase(PICK_ROUND_NIGHT), 2)).toMatchObject({
      ok: false,
      code: "quizshow_joker_not_allowed",
    });
    expect(jokerAck(spunWheel(PICK_ROUND_NIGHT), 3)).toMatchObject({
      ok: false,
      code: "quizshow_joker_not_allowed",
    });
  });
});

// ---------------------------------------------------------------------------
// Pulse Live v2: refusal causes, names, leave and rejoin, podium steps,
// warm-up and poll flow, pause shifts and auto-advance (contract 3.2, 6.3,
// 6.7, 6.13 to 6.16, 6.19, 6.20, 6.22)
// ---------------------------------------------------------------------------

function expectRefused(
  result: QuizshowEngineStep,
  code: string,
  phase: string,
): void {
  expect(result.ack).toMatchObject({ ok: false, code, cursor: { phase } });
}

/** The first question's `reveal` at 6500: Rita right at 5000, Nuno right at 6000, Bea wrong at 6500. */
function toRevealOfFirst(state: QuizshowEngineState): QuizshowEngineState {
  let walked = toOpen(state);
  walked = answerStep(
    walked,
    RITA,
    { type: "multiple_choice", optionIndex: 1 },
    5_000,
  ).state;
  walked = answerStep(
    walked,
    NUNO,
    { type: "multiple_choice", optionIndex: 1 },
    6_000,
  ).state;
  walked = answerStep(
    walked,
    BEA,
    { type: "multiple_choice", optionIndex: 0 },
    6_500,
  ).state;
  expect(walked.cursor.phase).toBe("reveal");
  return walked;
}

function endStep(state: QuizshowEngineState, now: number): QuizshowEngineStep {
  return hostStep(state, "host:end", { phaseId: state.cursor.phaseId }, now);
}

/** A night that scored a question, ended from the podium: status `finished`. */
function toFinished(): QuizshowEngineState {
  const podium = endStep(toRevealOfFirst(joinedEngine()), 7_000).state;
  const finished = endStep(podium, 7_100).state;
  expect(finished.cursor.status).toBe("finished");
  return finished;
}

function leaveStep(
  state: QuizshowEngineState,
  memberKey: string,
  now: number,
): QuizshowEngineStep {
  return playerStep(state, memberKey, "lobby:leave", {}, now);
}

function playerOf(state: QuizshowEngineState, memberKey: string) {
  const player = state.players.find(
    (candidate) => candidate.memberKey === memberKey,
  );
  if (player === undefined) throw new Error(`${memberKey} has no row.`);
  return player;
}

const FIRST_COLOR = at(QUIZSHOW_TEAM_COLOR_KEYS, 0);
const SECOND_COLOR = at(QUIZSHOW_TEAM_COLOR_KEYS, 1);

/** Teams play: Rita founds Glitter, Nuno joins it, Bea founds Sequins. */
function teamsLobby(
  overrides: Partial<QuizshowEngineOptions> = {},
): QuizshowEngineState {
  let state = engineWith({ playMode: "teams", ...overrides });
  state = joinTeamed(state, RITA, "Rita", {
    newTeam: { name: "Glitter", colorKey: FIRST_COLOR },
  }).state;
  const glitterId = at(state.teams, 0).teamId;
  state = joinTeamed(state, NUNO, "Nuno", { teamId: glitterId }).state;
  return joinTeamed(state, BEA, "Bea", {
    newTeam: { name: "Sequins", colorKey: SECOND_COLOR },
  }).state;
}

const POLL_QUESTION: QuizshowQuestion = {
  ...QUESTION_SHARED,
  id: "question-poll",
  type: "poll",
  prompt: bilingual("Which snack wins the night?"),
  options: [
    { id: "a", text: bilingual("Chips") },
    { id: "b", text: bilingual("Olives") },
    { id: "c", text: bilingual("Cake") },
  ],
  answer: null,
  acceptedAnswers: [],
};

describe("demo engine refusal causes (contract 3.2)", () => {
  it("names the status behind a refused host:start, host:next, host:pause and host:resume", () => {
    const lobby = joinedEngine();
    const read = toRead(lobby);
    expectRefused(
      hostStep(read, "host:start", { phaseId: read.cursor.phaseId }, 0),
      "quizshow_already_started",
      "read",
    );
    expectRefused(nextStep(lobby, 0), "quizshow_session_not_started", "lobby");
    expectRefused(
      hostStep(lobby, "host:pause", { phaseId: lobby.cursor.phaseId }, 0),
      "quizshow_session_not_started",
      "lobby",
    );
    expectRefused(
      hostStep(lobby, "host:resume", { phaseId: lobby.cursor.phaseId }, 0),
      "quizshow_session_not_started",
      "lobby",
    );
    const paused = hostStep(
      read,
      "host:pause",
      { phaseId: read.cursor.phaseId },
      1_000,
    ).state;
    expectRefused(nextStep(paused, 1_100), "quizshow_session_paused", "read");
    const pausedPhaseId = paused.cursor.phaseId;
    const pausedAttempts: Array<[QuizshowHostFrameName, unknown]> = [
      [
        "host:addTime",
        { phaseId: pausedPhaseId, seconds: 10, expectedDeadline: 0 },
      ],
      ["host:reveal", { phaseId: pausedPhaseId }],
      ["host:skip", { phaseId: pausedPhaseId }],
      ["host:showAnswers", { phaseId: pausedPhaseId }],
      ["host:spin", { phaseId: pausedPhaseId }],
      ["host:finishWheel", { phaseId: pausedPhaseId }],
      [
        "host:pickFavourite",
        {
          phaseId: pausedPhaseId,
          questionId: currentQuestionId(paused),
          optionId: "a",
        },
      ],
    ];
    for (const [name, attemptPayload] of pausedAttempts) {
      expectRefused(
        hostStep(paused, name, attemptPayload, 1_200),
        "quizshow_session_paused",
        "read",
      );
    }
    expect(
      hostStep(read, "host:resume", { phaseId: read.cursor.phaseId }, 1_000)
        .ack,
    ).toEqual({ ok: true, isNoop: true });
  });

  it("names the phase behind a refused host:addTime, host:reveal, host:skip, host:showAnswers and host:spin", () => {
    const read = toRead(joinedEngine());
    expectRefused(
      hostStep(read, "host:reveal", { phaseId: read.cursor.phaseId }, 1_000),
      "quizshow_nothing_to_reveal",
      "read",
    );
    expectRefused(
      hostStep(
        read,
        "host:showAnswers",
        { phaseId: read.cursor.phaseId },
        1_000,
      ),
      "quizshow_review_not_open",
      "read",
    );
    expectRefused(
      hostStep(read, "host:spin", { phaseId: read.cursor.phaseId }, 1_000),
      "quizshow_spin_not_available",
      "read",
    );
    const reveal = toRevealOfFirst(joinedEngine());
    expectRefused(
      hostStep(
        reveal,
        "host:reveal",
        { phaseId: reveal.cursor.phaseId },
        7_000,
      ),
      "quizshow_already_revealed",
      "reveal",
    );
    expectRefused(
      hostStep(
        reveal,
        "host:addTime",
        {
          phaseId: reveal.cursor.phaseId,
          seconds: 10,
          expectedDeadline: 0,
        },
        7_000,
      ),
      "quizshow_no_timer_running",
      "reveal",
    );
    expectRefused(
      hostStep(
        reveal,
        "host:pickFavourite",
        {
          phaseId: reveal.cursor.phaseId,
          questionId: currentQuestionId(reveal),
          optionId: "a",
        },
        7_000,
      ),
      "quizshow_favourite_not_available",
      "reveal",
    );
    const leaderboard = toFirstLeaderboard(PICK_ROUND_NIGHT);
    expectRefused(
      skipStep(leaderboard, WHEEL_SPIN_START),
      "quizshow_nothing_to_skip",
      "leaderboard",
    );
  });
});

describe("demo engine refusal causes after the end and in solo play (contract 3.2)", () => {
  it("refuses every host command after the end as quizshow_session_ended", () => {
    const finished = toFinished();
    const team = { teamId: "team-none", name: "Glitter" };
    const attempts: Array<[QuizshowHostFrameName, unknown]> = [
      ["host:next", { phaseId: finished.cursor.phaseId }],
      ["host:hideAnswer", { answerId: "answer-none", isHidden: true }],
      ["host:removePlayer", { playerId: playerIdFor(finished, RITA) }],
      ["host:end", { phaseId: finished.cursor.phaseId }],
      ["host:setScreenMuted", { isMuted: true }],
    ];
    for (const [name, payload] of attempts) {
      expectRefused(
        hostStep(finished, name, payload, 8_000),
        "quizshow_session_ended",
        "ended",
      );
    }
    // A missing team is named before the status, as on the server.
    expect(
      hostStep(finished, "host:renameTeam", team, 8_000).ack,
    ).toMatchObject({ ok: false, code: "quizshow_team_not_found" });
  });

  it("refuses team choices in solo play as quizshow_teams_off", () => {
    const lobby = joinedEngine();
    expectRefused(
      playerStep(
        lobby,
        KIKO,
        "lobby:join",
        joinPayload("Kiko", {
          team: { newTeam: { name: "Glitter", colorKey: FIRST_COLOR } },
        }),
        0,
      ),
      "quizshow_teams_off",
      "lobby",
    );
    expectRefused(
      playerStep(lobby, RITA, "lobby:pickTeam", { teamId: "team-none" }, 0),
      "quizshow_teams_off",
      "lobby",
    );
    expectRefused(
      playerStep(
        lobby,
        RITA,
        "lobby:createTeam",
        { name: "Glitter", colorKey: FIRST_COLOR },
        0,
      ),
      "quizshow_teams_off",
      "lobby",
    );
  });

  it("refuses un-hiding an answer whose author left as quizshow_author_removed", () => {
    let state = toLieWrite(joinedEngine());
    for (const { memberKey, text } of LIE_TEXTS) {
      state = answerStep(
        state,
        memberKey,
        { type: "prompt", text },
        1_000,
      ).state;
    }
    expect(state.cursor.phase).toBe("review");
    const ritaAnswerId = answerIdOf(state, RITA);
    state = hostStep(
      state,
      "host:hideAnswer",
      { answerId: ritaAnswerId, isHidden: true },
      2_000,
    ).state;
    state = hostStep(
      state,
      "host:removePlayer",
      { playerId: playerIdFor(state, RITA), canRejoin: true },
      2_100,
    ).state;
    expectRefused(
      hostStep(
        state,
        "host:hideAnswer",
        { answerId: ritaAnswerId, isHidden: false },
        2_200,
      ),
      "quizshow_author_removed",
      "review",
    );
  });
});

describe("demo engine screen names (contract 6.13)", () => {
  it("refuses a join under a name another player holds and suggests the first free one", () => {
    const lobby = joinedEngine();
    const taken = playerStep(
      lobby,
      KIKO,
      "lobby:join",
      joinPayload("  RÍTA "),
      0,
    );
    expect(taken.ack).toEqual({
      ok: false,
      code: "quizshow_screen_name_taken",
      message: "quizshow_screen_name_taken",
      suggestedScreenName: "RÍTA 2",
    });
    expect(taken.state.players).toHaveLength(3);
  });

  it("refuses lobby:setName to a taken name, and keeps a player's own name as a no-op", () => {
    const lobby = joinedEngine();
    expect(
      playerStep(lobby, NUNO, "lobby:setName", { screenName: "rita" }, 0).ack,
    ).toMatchObject({
      ok: false,
      code: "quizshow_screen_name_taken",
      suggestedScreenName: "rita 2",
    });
    expect(
      playerStep(lobby, NUNO, "lobby:setName", { screenName: "Nuno" }, 0).ack,
    ).toMatchObject({ ok: true });
  });
});

describe("demo engine leave, rejoin and the join lock (contract 6.14, 6.15)", () => {
  it("refuses a new row while joining is closed and lets a player who left come back", () => {
    let state = engineWith();
    for (const member of MEMBERS.slice(0, 2)) {
      state = playerStep(
        state,
        member.memberKey,
        "lobby:join",
        joinPayload(member.screenName),
        0,
      ).state;
    }
    state = hostStep(state, "host:setJoinLock", { isLocked: true }, 0).state;
    expect(
      playerStep(state, BEA, "lobby:join", joinPayload("Bea"), 100).ack,
    ).toMatchObject({ ok: false, code: "quizshow_joining_locked" });
    state = leaveStep(state, RITA, 200).state;
    expect(playerOf(state, RITA).leftAt).toBe(200);
    expect(
      playerStep(state, RITA, "lobby:setName", { screenName: "Rita" }, 250).ack,
    ).toMatchObject({ ok: false, code: "quizshow_not_joined" });
    const rejoined = playerStep(
      state,
      RITA,
      "lobby:join",
      joinPayload("Rita"),
      300,
    );
    expect(rejoined.ack).toMatchObject({ ok: true });
    expect(playerOf(rejoined.state, RITA).leftAt).toBeNull();
  });

  it("brings a player back with their score and their team", () => {
    let state = toRevealOfFirst(teamsLobby());
    const glitterId = playerOf(state, RITA).teamId;
    const scoreBefore = playerOf(state, RITA).score;
    expect(scoreBefore).toBeGreaterThan(0);
    state = leaveStep(state, RITA, 7_000).state;
    const rejoined = playerStep(
      state,
      RITA,
      "lobby:join",
      joinPayload("Rita"),
      7_500,
    );
    expect(rejoined.ack).toMatchObject({
      ok: true,
      me: { teamId: glitterId },
    });
    expect(playerOf(rejoined.state, RITA)).toMatchObject({
      leftAt: null,
      score: scoreBefore,
      teamId: glitterId,
    });
  });

  it("gives a player who left before the question a place in it when they come back during read", () => {
    let state = leaveStep(joinedEngine(), RITA, 0).state;
    state = toRead(state);
    const ritaId = playerIdFor(state, RITA);
    expect(state.current?.eligiblePlayerIds).not.toContain(ritaId);
    state = playerStep(
      state,
      RITA,
      "lobby:join",
      joinPayload("Rita"),
      1_000,
    ).state;
    expect(state.current?.eligiblePlayerIds).toContain(ritaId);
    state = tickStep(state, 4_000).state;
    expect(
      answerStep(
        state,
        RITA,
        { type: "multiple_choice", optionIndex: 1 },
        5_000,
      ).ack,
    ).toMatchObject({ ok: true, isDuplicate: false });
  });

  it("removes a player with rejoin: their answer stays and they may join again", () => {
    let state = toLieWrite(joinedEngine());
    state = answerStep(
      state,
      RITA,
      { type: "prompt", text: "a basement" },
      1_000,
    ).state;
    const removed = hostStep(
      state,
      "host:removePlayer",
      { playerId: playerIdFor(state, RITA), canRejoin: true },
      1_500,
    );
    expect(removed.ack).toEqual({ ok: true, isNoop: false });
    expect(playerOf(removed.state, RITA)).toMatchObject({
      isRemoved: false,
      leftAt: 1_500,
    });
    const ritaAnswer = (removed.state.current?.answers ?? []).find(
      (answer) => answer.playerId === playerIdFor(removed.state, RITA),
    );
    expect(ritaAnswer?.isHidden).toBe(false);
    expect(
      hostStep(
        removed.state,
        "host:removePlayer",
        { playerId: playerIdFor(removed.state, RITA), canRejoin: true },
        1_600,
      ).ack,
    ).toEqual({ ok: true, isNoop: true });
    expect(
      playerStep(removed.state, RITA, "lobby:join", joinPayload("Rita"), 2_000)
        .ack,
    ).toMatchObject({ ok: true });
  });
});

describe("demo engine removal after a leave and rejoin edges (contract 6.13, 6.14)", () => {
  it("removes a player who left for good when the host gives no rejoin, and treats a second removal with rejoin as a no-op", () => {
    const left = leaveStep(joinedEngine(), RITA, 100).state;
    const ritaId = playerIdFor(left, RITA);
    const sentOutAgain = hostStep(
      left,
      "host:removePlayer",
      { playerId: ritaId, canRejoin: true },
      200,
    );
    expect(sentOutAgain.ack).toEqual({ ok: true, isNoop: true });
    const removed = hostStep(
      left,
      "host:removePlayer",
      { playerId: ritaId },
      300,
    );
    expect(removed.ack).toEqual({ ok: true, isNoop: false });
    expect(playerOf(removed.state, RITA).isRemoved).toBe(true);
    expect(
      playerStep(removed.state, RITA, "lobby:join", joinPayload("Rita"), 400)
        .ack,
    ).toMatchObject({ ok: false, code: "quizshow_player_removed" });
  });

  it("asks a player whose old team is gone for a team when they come back", () => {
    let state = leaveStep(teamsLobby(), BEA, 100).state;
    expect(state.teams.map((team) => team.name)).toEqual(["Glitter"]);
    expect(
      playerStep(state, BEA, "lobby:join", joinPayload("Bea"), 200).ack,
    ).toMatchObject({ ok: false, code: "quizshow_team_required" });
    const glitterId = at(state.teams, 0).teamId;
    const rejoined = joinTeamed(state, BEA, "Bea", { teamId: glitterId }, 300);
    expect(rejoined.ack).toMatchObject({ ok: true, me: { teamId: glitterId } });
    state = rejoined.state;
    expect(playerOf(state, BEA).teamId).toBe(glitterId);
  });

  it("moves a player whose old team filled up while they were away into the team they ask for", () => {
    let state = teamsLobby({ maxTeamSize: 2 });
    const glitterId = playerOf(state, RITA).teamId;
    const sequinsId = playerOf(state, BEA).teamId;
    state = leaveStep(state, RITA, 100).state;
    state = joinTeamed(
      state,
      KIKO,
      "Kiko",
      { teamId: glitterId ?? "" },
      200,
    ).state;
    expect(
      playerStep(state, RITA, "lobby:join", joinPayload("Rita"), 300).ack,
    ).toMatchObject({ ok: false, code: "quizshow_team_required" });
    const rejoined = joinTeamed(
      state,
      RITA,
      "Rita",
      { teamId: sequinsId ?? "" },
      400,
    );
    expect(rejoined.ack).toMatchObject({ ok: true, me: { teamId: sequinsId } });
  });

  it("refuses a rejoin under a name another player holds, with a suggestion", () => {
    const left = leaveStep(joinedEngine(), RITA, 100).state;
    expect(
      playerStep(left, RITA, "lobby:join", joinPayload("nuno"), 200).ack,
    ).toMatchObject({
      ok: false,
      code: "quizshow_screen_name_taken",
      suggestedScreenName: "nuno 2",
    });
  });

  it("leaves the suggestion out when every name from 2 to 99 is taken", () => {
    let state = engineWith();
    const takenNames = [
      "Kiko",
      ...Array.from({ length: 98 }, (_unused, index) => `Kiko ${index + 2}`),
    ];
    for (const [nameIndex, screenName] of takenNames.entries()) {
      state = playerStep(
        state,
        `member-kiko-${nameIndex}`,
        "lobby:join",
        joinPayload(screenName),
        0,
      ).state;
    }
    expect(state.players).toHaveLength(99);
    expect(
      playerStep(state, RITA, "lobby:join", joinPayload("kiko"), 0).ack,
    ).toEqual({
      ok: false,
      code: "quizshow_screen_name_taken",
      message: "quizshow_screen_name_taken",
    });
  });
});

describe("demo engine host-paced podium (contract 6.7)", () => {
  it("shows the places one host:next at a time, each on a new phase id, then finishes", () => {
    let state = endStep(toRevealOfFirst(joinedEngine()), 7_000).state;
    expect(state.cursor).toMatchObject({
      phase: "podium",
      podiumRevealedCount: 0,
    });
    const phaseIds = new Set([state.cursor.phaseId]);
    for (const revealedCount of [1, 2, 3]) {
      const step = nextStep(state, 7_000 + revealedCount * 100);
      expect(step.ack).toEqual({ ok: true, isNoop: false });
      state = step.state;
      expect(state.cursor).toMatchObject({
        phase: "podium",
        status: "running",
        podiumRevealedCount: revealedCount,
      });
      phaseIds.add(state.cursor.phaseId);
    }
    expect(phaseIds.size).toBe(4);
    const finished = nextStep(state, 8_000).state;
    expect(finished.cursor).toMatchObject({
      phase: "ended",
      status: "finished",
    });
  });
});

describe("demo engine warm-up and poll flow (contract 6.19, 6.22)", () => {
  it("skips the scores after a warm-up question and the leaderboard after the warm-up round", () => {
    const warmUpRound: QuizshowRound = {
      ...roundOf("warm", "quiz", [CHOICE_QUESTION]),
      settings: {
        ...WHEEL_TEST_SETTINGS,
        isWarmUp: true,
        isJokerAllowed: false,
      },
    };
    const quiz = quizOf([
      warmUpRound,
      roundOf("main", "quiz", [{ ...CHOICE_QUESTION, id: "question-main" }]),
    ]);
    const reveal = toRevealOfFirst(joinedEngine({ quiz }));
    expect(scoreOf(reveal, RITA)).toBe(0);
    const next = nextStep(reveal, 7_000);
    expect(next.state.cursor).toMatchObject({
      phase: "round_intro",
      roundIndex: 1,
    });
  });

  it("takes a poll answer by shown index, skips the scores after its reveal and refuses an index outside the options", () => {
    const quiz = quizOf([
      roundOf("quiz", "quiz", [POLL_QUESTION, CHOICE_QUESTION]),
    ]);
    const opened = toOpen(joinedEngine({ quiz }));
    expect(
      answerStep(opened, RITA, { type: "poll", optionIndex: 3 }, 5_000).ack,
    ).toMatchObject({ ok: false, code: "quizshow_invalid_answer" });
    let state = answerStep(
      opened,
      RITA,
      { type: "poll", optionIndex: 2 },
      5_000,
    ).state;
    const ritaAnswer = at(state.current?.answers ?? [], 0);
    expect(ritaAnswer.payload).toEqual({ type: "poll", optionIndex: 2 });
    expect(ritaAnswer.elapsedMs).toBe(1_000);
    state = answerStep(
      state,
      NUNO,
      { type: "poll", optionIndex: 0 },
      5_100,
    ).state;
    state = answerStep(
      state,
      BEA,
      { type: "poll", optionIndex: 1 },
      5_200,
    ).state;
    expect(state.cursor.phase).toBe("reveal");
    const next = nextStep(state, 6_000);
    expect(next.state.cursor).toMatchObject({
      phase: "read",
      roundIndex: 0,
      questionIndex: 1,
    });
  });
});

describe("demo engine pause, talk beat and auto-advance (contract 6.16, 6.20)", () => {
  it("moves the talk beat with a pause in read", () => {
    const talkRound: QuizshowRound = {
      ...roundOf("talk", "quiz", [CHOICE_QUESTION]),
      settings: { ...WHEEL_TEST_SETTINGS, talkSeconds: 20 },
    };
    const lobby = teamsLobby({ quiz: quizOf([talkRound]) });
    const read = toRead(lobby);
    const talkStartsAt = read.cursor.talkStartsAt;
    if (talkStartsAt === null) throw new Error("No talk beat in read.");
    const paused = hostStep(
      read,
      "host:pause",
      { phaseId: read.cursor.phaseId },
      1_000,
    ).state;
    const resumed = hostStep(
      paused,
      "host:resume",
      { phaseId: paused.cursor.phaseId },
      4_000,
    ).state;
    expect(resumed.cursor.talkStartsAt).toBe(talkStartsAt + 3_000);
    expect(resumed.cursor.phaseStartedAt).toBe(3_000);
  });

  it("clears auto-advance on pause and re-arms the full wait from the resume", () => {
    const lobby = hostStep(
      joinedEngine(),
      "host:setAutoAdvance",
      { isOn: true },
      0,
    ).state;
    const intro = hostStep(lobby, "host:start", { phaseId: "0" }, 0).state;
    expect(intro.cursor).toMatchObject({
      phase: "round_intro",
      autoAdvanceAt: QUIZSHOW_LIMITS.autoAdvanceRoundIntroMs,
    });
    const paused = hostStep(
      intro,
      "host:pause",
      { phaseId: intro.cursor.phaseId },
      1_000,
    ).state;
    expect(paused.cursor.autoAdvanceAt).toBeNull();
    expect(tickStep(paused, 60_000).state.cursor.phase).toBe("round_intro");
    const resumed = hostStep(
      paused,
      "host:resume",
      { phaseId: paused.cursor.phaseId },
      2_000,
    ).state;
    const rearmedAt = 2_000 + QUIZSHOW_LIMITS.autoAdvanceRoundIntroMs;
    expect(resumed.cursor.autoAdvanceAt).toBe(rearmedAt);
    expect(tickStep(resumed, rearmedAt - 1).state.cursor.phase).toBe(
      "round_intro",
    );
    expect(tickStep(resumed, rearmedAt).state.cursor.phase).toBe("read");
  });

  it("moves on by itself from a quiz reveal and from the scores once their time passes", () => {
    const lobby = hostStep(
      joinedEngine(),
      "host:setAutoAdvance",
      { isOn: true },
      0,
    ).state;
    const reveal = toRevealOfFirst(lobby);
    const revealAdvanceAt = 6_500 + QUIZSHOW_LIMITS.autoAdvanceRevealMs;
    expect(reveal.cursor.autoAdvanceAt).toBe(revealAdvanceAt);
    expect(tickStep(reveal, revealAdvanceAt - 1).state.cursor.phase).toBe(
      "reveal",
    );
    const scores = tickStep(reveal, revealAdvanceAt);
    expect(scores.ack).toBeNull();
    expect(scores.state.cursor.phase).toBe("scores");
    const scoresAdvanceAt =
      revealAdvanceAt + QUIZSHOW_LIMITS.autoAdvanceScoresMs;
    expect(scores.state.cursor.autoAdvanceAt).toBe(scoresAdvanceAt);
    expect(tickStep(scores.state, scoresAdvanceAt).state.cursor).toMatchObject({
      phase: "read",
      questionIndex: 1,
    });
  });
});
