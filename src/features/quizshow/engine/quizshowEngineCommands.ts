/**
 * Pulse Live demo engine commands: every player frame (join, names, teams,
 * settings, the joker, answers and votes) and every host frame, with the
 * contract's refusals in the backend's order. Ports of the backend's
 * quizshow-engine-players.ts and the host commands of quizshow-engine-phases.ts.
 * The demo leaves out the blocked-term filter, rate limits and avatars. The
 * roster commands (leave, reactions, host roster tools) live in
 * quizshowEngineRoster.ts and the rescoring tools in
 * quizshowEngineHostTools.ts; both maps are spread into the handlers here.
 */
import {
  QUIZSHOW_LIMITS,
  type QuizshowAnswerPayload,
  type QuizshowErrorCode,
  type QuizshowMyAnswer,
  type QuizshowPhase,
  type QuizshowQuestion,
  type QuizshowRound,
  type QuizshowTeamColorKey,
} from "../../../shared/contracts/quizshow";
import { foldNameKey, suggestedScreenNameFor } from "../quizshowNormalise";
import type { QuizshowClientPayload } from "../realtime/quizshowFrames";
import { isWheelRoundKind, nextQuizshowStep } from "../quizshowWheel";
import { isTypedAnswerMatch } from "../../../shared/contracts/generated/quizshow/quizshow-answer-normaliser";
import {
  ackFailure,
  activePlayers,
  currentPlayContext,
  findPlayer,
  findTeam,
  isActivePlayer,
  isEligible,
  isOpenStatus,
  isTimedPhase,
  mintId,
  ownDeadline,
  roundAt,
  setSessionStatus,
  shownOptionsOf,
  statusRefusalCode,
  toMe,
  type QuizshowEngineContext,
} from "./quizshowEngineSetup";
import { QUIZSHOW_HOST_TOOL_HANDLERS } from "./quizshowEngineHostTools";
import {
  QUIZSHOW_ROSTER_HOST_HANDLERS,
  QUIZSHOW_ROSTER_PLAYER_HANDLERS,
} from "./quizshowEngineRoster";
import {
  answerById,
  answerOf,
  authorIdOf,
  awardFavourite,
  withdrawAnswerPoints,
} from "./quizshowEngineScoringStep";
import {
  QUIZSHOW_ENGINE_QUESTION_PHASES,
  abandonSession,
  armAutoAdvance,
  checkMovingCommand,
  closeIfEveryoneDone,
  closeTimedPhase,
  finishSession,
  isAutoAdvanceDue,
  isQuizRoundInPlay,
  openAnswers,
  openQuestion,
  refreshPodiumIfShown,
  refreshScoresIfShown,
  returnAwayPlayer,
  revealNextPodiumStep,
  showPodium,
  showScores,
  skipsScoresAfterReveal,
  startVote,
} from "./quizshowEngineTransitions";
import {
  afterQuestion,
  finishWheel,
  openStep,
  openUnplannedWheel,
  spinWheel,
  startWheelPick,
  wheelNextRefusal,
  wheelSpinRefusal,
} from "./quizshowEngineWheel";
import type {
  QuizshowCommandResult,
  QuizshowEngineAnswer,
  QuizshowEngineEffect,
  QuizshowEnginePlayer,
  QuizshowEngineQuestionPlay,
  QuizshowEngineState,
  QuizshowHostFrameName,
  QuizshowHostHandler,
  QuizshowPlayerFrameName,
  QuizshowPlayerHandler,
} from "./quizshowEngineTypes";

/** Contract 6.13 lives in the pure normaliser; re-exported so the backend twin's name and file stay findable. */
export { foldNameKey };

/** Too-close fakes a player may try per Lie Detector question; after these the question takes no more fakes from them. */
export const QUIZSHOW_TOO_CLOSE_FAKES_MAX = 3;

/** The browser has no round trip to measure, so speed points count from the phase start (contract 6.3). */
const QUIZSHOW_ENGINE_LATENCY_ALLOWANCE_MS = 0;

function succeed(
  success: object,
  effects: QuizshowEngineEffect[],
): QuizshowCommandResult {
  return { ack: { ok: true, ...success }, effects };
}

/**
 * A refusal; `isWithCursor` adds the current cursor, as every phase or status
 * refusal of contract 3.2 does (Setup's code list adds it for those anyway).
 */
function refuse(
  code: QuizshowErrorCode,
  state: QuizshowEngineState,
  isWithCursor = false,
): QuizshowCommandResult {
  return {
    ack: ackFailure(code, state, isWithCursor ? { withCursor: true } : {}),
    effects: [],
  };
}

/** The status refusal of a command that needs `required` (contract 3.1), with the cursor. */
function refuseForStatus(
  state: QuizshowEngineState,
  required: "lobby" | "running" | "open",
): QuizshowCommandResult {
  return refuse(statusRefusalCode(state.cursor.status, required), state, true);
}

function payloadAs<
  Name extends QuizshowPlayerFrameName | QuizshowHostFrameName,
>(payload: unknown): Partial<QuizshowClientPayload<Name>> {
  return typeof payload === "object" && payload !== null ? payload : {};
}

function textOf(value: unknown): string {
  return typeof value === "string" ? value : "";
}

/**
 * The backend's `textRefusal` twin: a blank text is refused. The demo leaves
 * out the blocked-term filter, so blank is the only refusal here.
 */
function textRefusal(trimmedText: string): QuizshowErrorCode | null {
  return trimmedText === "" ? "quizshow_text_blank" : null;
}

/**
 * `quizshow_screen_name_taken` when another player not removed by a host
 * (active or left, since they may come back) holds the name's key, with the
 * first free "<name> 2".."<name> 99" when one is free (contract 6.13); null
 * when the name is free.
 */
function screenNameTakenRefusal(
  state: QuizshowEngineState,
  screenName: string,
  exceptPlayerId: string | null,
): QuizshowCommandResult | null {
  const takenNames = state.players
    .filter((player) => !player.isRemoved && player.playerId !== exceptPlayerId)
    .map((player) => player.screenName);
  const nameKey = foldNameKey(screenName);
  const isTaken = takenNames.some(
    (takenName) => foldNameKey(takenName) === nameKey,
  );
  if (!isTaken) return null;
  return {
    ack: ackFailure("quizshow_screen_name_taken", state, {
      suggestedScreenName: suggestedScreenNameFor(screenName, takenNames),
    }),
    effects: [],
  };
}

function isTeamFull(state: QuizshowEngineState, teamId: string): boolean {
  return (
    state.maxTeamSize !== null &&
    activePlayers(state).filter((player) => player.teamId === teamId).length >=
      state.maxTeamSize
  );
}

/**
 * A team a player wants to found: a name, the session's team limit, a free
 * name and a free colour. `ignoredTeamId` is a team about to be deleted as its
 * founder leaves, so the checks skip it.
 */
function newTeamRefusal(
  state: QuizshowEngineState,
  trimmedName: string,
  colorKey: QuizshowTeamColorKey,
  ignoredTeamId: string | null = null,
): QuizshowErrorCode | null {
  if (trimmedName === "") return "quizshow_text_blank";
  const countedTeams = state.teams.filter(
    (team) => team.teamId !== ignoredTeamId,
  );
  if (countedTeams.length >= QUIZSHOW_LIMITS.teamsPerSessionMax) {
    return "quizshow_team_limit";
  }
  const nameKey = foldNameKey(trimmedName);
  if (countedTeams.some((team) => foldNameKey(team.name) === nameKey)) {
    return "quizshow_team_name_taken";
  }
  if (countedTeams.some((team) => team.colorKey === colorKey)) {
    return "quizshow_team_color_taken";
  }
  return null;
}

/**
 * The player's team when they are its only active player in the lobby, so
 * leaving it deletes it; otherwise null. A host-made team stays when empty
 * (contract 6.11), so it never counts as free.
 */
function teamLeftEmptyBy(
  state: QuizshowEngineState,
  player: QuizshowEnginePlayer,
): string | null {
  if (player.teamId === null || state.cursor.status !== "lobby") return null;
  if (findTeam(state, player.teamId)?.isHostMade === true) return null;
  const hasOtherActiveMember = activePlayers(state).some(
    (otherPlayer) =>
      otherPlayer.playerId !== player.playerId &&
      otherPlayer.teamId === player.teamId,
  );
  return hasOtherActiveMember ? null : player.teamId;
}

function addTeam(
  state: QuizshowEngineState,
  trimmedName: string,
  colorKey: QuizshowTeamColorKey,
): string {
  const teamId = mintId(state, "team");
  state.teams.push({
    teamId,
    name: trimmedName,
    colorKey,
    score: 0,
    hasUsedJoker: false,
    jokerRoundIndex: null,
    isHostMade: false,
  });
  return teamId;
}

/**
 * In the lobby, deletes a team a player just left once it has no active
 * player, so its name and colour are free again and it stops counting toward
 * the team limit. A host-made team waits empty for its table, so it stays.
 * Once the game runs, teams stay. The caller's result already carries
 * `lobby_changed`.
 */
function deleteTeamIfEmptyInLobby(
  state: QuizshowEngineState,
  leftTeamId: string | null,
): void {
  if (leftTeamId === null || state.cursor.status !== "lobby") return;
  if (findTeam(state, leftTeamId)?.isHostMade === true) return;
  const hasActiveMember = activePlayers(state).some(
    (player) => player.teamId === leftTeamId,
  );
  if (hasActiveMember) return;
  state.teams = state.teams.filter((team) => team.teamId !== leftTeamId);
}

type JoinTeamChoice = QuizshowClientPayload<"lobby:join">["team"] | undefined;

/** A team choice in solo play (contract 3.2). */
function isTeamChoiceInSolo(
  state: QuizshowEngineState,
  team: JoinTeamChoice,
): boolean {
  return state.playMode === "solo" && team !== null && team !== undefined;
}

/**
 * The team a joiner lands in, or the refusal; teams play only (solo joins
 * have no team). Runs after every other join check, as founding a team
 * changes the state.
 */
function joinTeamOf(
  state: QuizshowEngineState,
  team: JoinTeamChoice,
): { teamId: string | null; refusal: QuizshowErrorCode | null } {
  if (state.playMode === "solo") return { teamId: null, refusal: null };
  if (team === null || team === undefined) {
    return { teamId: null, refusal: "quizshow_team_required" };
  }
  if ("teamId" in team) {
    const pickedTeam = findTeam(state, team.teamId);
    if (pickedTeam === undefined) {
      return { teamId: null, refusal: "quizshow_team_not_found" };
    }
    if (isTeamFull(state, pickedTeam.teamId)) {
      return { teamId: null, refusal: "quizshow_team_full" };
    }
    return { teamId: pickedTeam.teamId, refusal: null };
  }
  if (state.cursor.status !== "lobby") {
    return { teamId: null, refusal: "quizshow_team_change_closed" };
  }
  const teamName = textOf(team.newTeam.name).trim();
  const refusal = newTeamRefusal(state, teamName, team.newTeam.colorKey);
  if (refusal !== null) return { teamId: null, refusal };
  return {
    teamId: addTeam(state, teamName, team.newTeam.colorKey),
    refusal: null,
  };
}

/**
 * `lobby:join` from a member whose row says they left (contract 6.14): the
 * row comes back with its score, streak and joker. The join lock lets them
 * in; the seat count and the name checks still apply. In teams play they keep
 * their old team while it exists and has room, else the payload's choice
 * applies. Their own room then gets a fresh `session:state`.
 */
function rejoinLobby(
  { state }: QuizshowEngineContext,
  player: QuizshowEnginePlayer,
  input: Partial<QuizshowClientPayload<"lobby:join">>,
  now: number,
): QuizshowCommandResult {
  if (!isOpenStatus(state.cursor.status)) {
    return refuse("quizshow_session_finished", state);
  }
  if (activePlayers(state).length >= QUIZSHOW_LIMITS.playersPerSessionMax) {
    return refuse("quizshow_session_full", state);
  }
  if (isTeamChoiceInSolo(state, input.team)) {
    return refuse("quizshow_teams_off", state, true);
  }
  const screenName = textOf(input.screenName).trim();
  if (screenName === "") return refuse("quizshow_text_blank", state);
  const nameTaken = screenNameTakenRefusal(state, screenName, player.playerId);
  if (nameTaken !== null) return nameTaken;
  let teamId = player.teamId;
  if (state.playMode === "teams") {
    const heldTeam = teamId === null ? undefined : findTeam(state, teamId);
    if (heldTeam === undefined || isTeamFull(state, heldTeam.teamId)) {
      const teamChoice = joinTeamOf(state, input.team);
      if (teamChoice.refusal !== null) {
        return refuse(teamChoice.refusal, state);
      }
      teamId = teamChoice.teamId;
    }
  }
  player.leftAt = null;
  player.screenName = screenName;
  player.teamId = teamId;
  return succeed({ me: toMe(state, player.playerId) }, [
    { kind: "lobby_changed" },
    { kind: "session_state", playerId: player.playerId },
    // During `read`, `open` or `write` they join the question in play (contract 6.14); else the next one.
    ...returnAwayPlayer(state, player.playerId, now, true),
  ]);
}

/**
 * `lobby:join`. A member who already has an active row gets its `me` back
 * unchanged and a member who left joins again; a late joiner enters with
 * `joinedAt = now` and plays from the next question. A first join to an 18+
 * session needs `hasAcceptedAdultContent: true`; a rejoin skips that check,
 * as on the server. The player's own room then gets a fresh `session:state`.
 */
function joinLobby(
  context: QuizshowEngineContext,
  memberKey: string,
  payload: unknown,
  now: number,
): QuizshowCommandResult {
  const { state } = context;
  const input = payloadAs<"lobby:join">(payload);
  const existingPlayer = state.players.find(
    (player) => player.memberKey === memberKey,
  );
  if (existingPlayer !== undefined) {
    if (existingPlayer.isRemoved)
      return refuse("quizshow_player_removed", state);
    if (existingPlayer.leftAt !== null) {
      return rejoinLobby(context, existingPlayer, input, now);
    }
    return succeed({ me: toMe(state, existingPlayer.playerId) }, [
      { kind: "session_state", playerId: existingPlayer.playerId },
    ]);
  }
  if (state.isAdultsOnly && input.hasAcceptedAdultContent !== true) {
    return refuse("quizshow_adult_consent_required", state);
  }
  if (!isOpenStatus(state.cursor.status)) {
    return refuse("quizshow_session_finished", state);
  }
  if (activePlayers(state).length >= QUIZSHOW_LIMITS.playersPerSessionMax) {
    return refuse("quizshow_session_full", state);
  }
  if (state.isJoinLocked) return refuse("quizshow_joining_locked", state);
  if (isTeamChoiceInSolo(state, input.team)) {
    return refuse("quizshow_teams_off", state, true);
  }
  const screenName = textOf(input.screenName).trim();
  if (screenName === "") return refuse("quizshow_text_blank", state);
  const nameTaken = screenNameTakenRefusal(state, screenName, null);
  if (nameTaken !== null) return nameTaken;
  const teamChoice = joinTeamOf(state, input.team);
  if (teamChoice.refusal !== null) return refuse(teamChoice.refusal, state);
  const player: QuizshowEnginePlayer = {
    playerId: mintId(state, "player"),
    memberKey,
    screenName,
    teamId: teamChoice.teamId,
    isAvatarShown: input.isAvatarShown === true,
    hasExtraTime: input.hasExtraTime === true,
    isCohostPlayer: false,
    score: 0,
    streak: 0,
    hasUsedJoker: false,
    jokerRoundIndex: null,
    joinedAt: now,
    isRemoved: false,
    leftAt: null,
    disconnectedAt: null,
  };
  state.players.push(player);
  return succeed({ me: toMe(state, player.playerId) }, [
    { kind: "lobby_changed" },
    { kind: "session_state", playerId: player.playerId },
  ]);
}

/** The effects of a change to one player's own row. */
function playerChanged(
  state: QuizshowEngineState,
  playerId: string,
): QuizshowCommandResult {
  return succeed({ me: toMe(state, playerId) }, [
    { kind: "lobby_changed" },
    { kind: "me_changed", playerIds: [playerId] },
  ]);
}

function unchanged(
  state: QuizshowEngineState,
  playerId: string,
): QuizshowCommandResult {
  return succeed({ me: toMe(state, playerId) }, []);
}

function setScreenName(
  { state }: QuizshowEngineContext,
  player: QuizshowEnginePlayer,
  payload: unknown,
): QuizshowCommandResult {
  if (state.cursor.status !== "lobby") {
    return refuse("quizshow_team_change_closed", state);
  }
  const screenName = textOf(
    payloadAs<"lobby:setName">(payload).screenName,
  ).trim();
  if (screenName === "") return refuse("quizshow_text_blank", state);
  const nameTaken = screenNameTakenRefusal(state, screenName, player.playerId);
  if (nameTaken !== null) return nameTaken;
  if (screenName === player.screenName)
    return unchanged(state, player.playerId);
  player.screenName = screenName;
  return playerChanged(state, player.playerId);
}

function pickTeam(
  { state }: QuizshowEngineContext,
  player: QuizshowEnginePlayer,
  payload: unknown,
): QuizshowCommandResult {
  if (state.playMode === "solo") {
    return refuse("quizshow_teams_off", state, true);
  }
  if (state.cursor.status !== "lobby") {
    return refuse("quizshow_team_change_closed", state);
  }
  const team = findTeam(
    state,
    textOf(payloadAs<"lobby:pickTeam">(payload).teamId),
  );
  if (team === undefined) return refuse("quizshow_team_not_found", state);
  if (player.teamId === team.teamId) return unchanged(state, player.playerId);
  if (isTeamFull(state, team.teamId))
    return refuse("quizshow_team_full", state);
  const leftTeamId = player.teamId;
  player.teamId = team.teamId;
  deleteTeamIfEmptyInLobby(state, leftTeamId);
  return playerChanged(state, player.playerId);
}

function createTeam(
  { state }: QuizshowEngineContext,
  player: QuizshowEnginePlayer,
  payload: unknown,
): QuizshowCommandResult {
  if (state.playMode === "solo") {
    return refuse("quizshow_teams_off", state, true);
  }
  if (state.cursor.status !== "lobby") {
    return refuse("quizshow_team_change_closed", state);
  }
  const input = payloadAs<"lobby:createTeam">(payload);
  const teamName = textOf(input.name).trim();
  const colorKey = input.colorKey ?? "circle";
  // A double tap finds the player already in the team they asked for: ack it with their current me.
  const heldTeam =
    player.teamId === null ? undefined : findTeam(state, player.teamId);
  if (
    heldTeam !== undefined &&
    heldTeam.colorKey === colorKey &&
    foldNameKey(heldTeam.name) === foldNameKey(teamName)
  ) {
    return succeed(
      { me: toMe(state, player.playerId), teamId: heldTeam.teamId },
      [],
    );
  }
  const refusal = newTeamRefusal(
    state,
    teamName,
    colorKey,
    teamLeftEmptyBy(state, player),
  );
  if (refusal !== null) return refuse(refusal, state);
  const teamId = addTeam(state, teamName, colorKey);
  const leftTeamId = player.teamId;
  player.teamId = teamId;
  deleteTeamIfEmptyInLobby(state, leftTeamId);
  return succeed({ me: toMe(state, player.playerId), teamId }, [
    { kind: "lobby_changed" },
    { kind: "me_changed", playerIds: [player.playerId] },
  ]);
}

function setExtraTime(
  { state }: QuizshowEngineContext,
  player: QuizshowEnginePlayer,
  payload: unknown,
): QuizshowCommandResult {
  const hasExtraTime =
    payloadAs<"settings:extraTime">(payload).hasExtraTime === true;
  if (player.hasExtraTime === hasExtraTime) {
    return unchanged(state, player.playerId);
  }
  player.hasExtraTime = hasExtraTime;
  return playerChanged(state, player.playerId);
}

function setAvatarShown(
  { state }: QuizshowEngineContext,
  player: QuizshowEnginePlayer,
  payload: unknown,
): QuizshowCommandResult {
  const isAvatarShown =
    payloadAs<"settings:avatar">(payload).isAvatarShown === true;
  if (player.isAvatarShown === isAvatarShown) {
    return unchanged(state, player.playerId);
  }
  player.isAvatarShown = isAvatarShown;
  return playerChanged(state, player.playerId);
}

/** The lobby or a leaderboard for the round that comes next, or the intro of the round; a wheel is no moment. */
function isJokerMoment(
  state: QuizshowEngineState,
  roundIndex: number,
): boolean {
  const { phase, roundIndex: cursorRoundIndex, upNext } = state.cursor;
  if (phase === "lobby" || phase === "leaderboard") {
    return (
      upNext !== null &&
      upNext.kind === "round" &&
      upNext.roundIndex === roundIndex
    );
  }
  if (phase === "round_intro") return cursorRoundIndex === roundIndex;
  return false;
}

/** A double tap: the joker of the player (solo) or their team (teams) is already on this round, even when the moment has passed since. */
function isJokerAlreadyOnRound(
  state: QuizshowEngineState,
  player: QuizshowEnginePlayer,
  roundIndex: number,
): boolean {
  if (state.playMode === "solo") {
    return player.hasUsedJoker && player.jokerRoundIndex === roundIndex;
  }
  const team =
    player.teamId === null ? undefined : findTeam(state, player.teamId);
  return (
    team !== undefined &&
    team.hasUsedJoker &&
    team.jokerRoundIndex === roundIndex
  );
}

/** `joker:play`: once per player in solo play, once per team in teams play. */
function playJoker(
  { state }: QuizshowEngineContext,
  player: QuizshowEnginePlayer,
  payload: unknown,
): QuizshowCommandResult {
  const roundIndex = payloadAs<"joker:play">(payload).roundIndex ?? -1;
  if (isJokerAlreadyOnRound(state, player, roundIndex)) {
    return unchanged(state, player.playerId);
  }
  const round = roundAt(state, roundIndex);
  if (round === null || isWheelRoundKind(round.kind)) {
    return refuse("quizshow_joker_not_allowed", state);
  }
  // A wheel picks the next round, so the joker waits for that round's card.
  const { phase, upNext } = state.cursor;
  if (
    (phase === "lobby" || phase === "leaderboard") &&
    upNext !== null &&
    upNext.kind === "wheel"
  ) {
    return refuse("quizshow_joker_wheel_next", state);
  }
  if (!round.settings.isJokerAllowed || !isJokerMoment(state, roundIndex)) {
    return refuse("quizshow_joker_not_allowed", state);
  }
  if (state.playMode === "solo") {
    if (player.hasUsedJoker) return refuse("quizshow_joker_used", state);
    player.hasUsedJoker = true;
    player.jokerRoundIndex = roundIndex;
    return playerChanged(state, player.playerId);
  }
  const team =
    player.teamId === null ? undefined : findTeam(state, player.teamId);
  if (team === undefined) return refuse("quizshow_joker_not_allowed", state);
  if (team.hasUsedJoker) return refuse("quizshow_joker_used", state);
  team.hasUsedJoker = true;
  team.jokerRoundIndex = roundIndex;
  const memberIds = activePlayers(state)
    .filter((member) => member.teamId === team.teamId)
    .map((member) => member.playerId);
  return succeed({ me: toMe(state, player.playerId) }, [
    { kind: "lobby_changed" },
    { kind: "me_changed", playerIds: memberIds },
  ]);
}

function toMyAnswer(answer: QuizshowEngineAnswer): QuizshowMyAnswer {
  return {
    questionId: answer.questionId,
    phaseId: answer.phaseId,
    payload: answer.payload,
    receivedAt: answer.receivedAt,
  };
}

/**
 * The checks answers and votes share once the duplicate check passed: the
 * phase id, a running session in the accepting phase, the question in play,
 * eligibility and the player's own deadline plus grace.
 */
function submissionRefusal(
  state: QuizshowEngineState,
  playerId: string,
  input: { phaseId?: unknown; questionId?: unknown },
  acceptingPhases: readonly QuizshowPhase[],
  now: number,
): QuizshowErrorCode | null {
  if (input.phaseId !== state.cursor.phaseId) return "quizshow_stale_phase";
  if (
    state.cursor.status !== "running" ||
    !acceptingPhases.includes(state.cursor.phase)
  ) {
    return "quizshow_phase_closed";
  }
  if (state.current === null || state.current.questionId !== input.questionId) {
    return "quizshow_wrong_question";
  }
  if (!isEligible(state, playerId)) return "quizshow_not_eligible";
  const deadline = ownDeadline(state, playerId);
  if (deadline !== null && now > deadline + QUIZSHOW_LIMITS.answerGraceMs) {
    return "quizshow_phase_closed";
  }
  return null;
}

function isPermutationOf(
  orderedIds: readonly unknown[],
  shownIds: readonly string[],
): boolean {
  if (orderedIds.length !== shownIds.length) return false;
  const remaining = new Set(shownIds);
  for (const optionId of orderedIds) {
    if (typeof optionId !== "string" || !remaining.delete(optionId))
      return false;
  }
  return remaining.size === 0;
}

type PayloadCheck =
  | { payload: QuizshowAnswerPayload; refusal: null }
  | { payload: null; refusal: QuizshowErrorCode };

const INVALID_ANSWER: PayloadCheck = {
  payload: null,
  refusal: "quizshow_invalid_answer",
};

/** Typed and party text: trimmed and refused when blank, and on Lie Detector refused when too close to the truth. */
function checkTextPayload(
  round: QuizshowRound,
  question: QuizshowQuestion,
  type: "type_answer" | "prompt",
  rawText: unknown,
): PayloadCheck {
  if (typeof rawText !== "string") return INVALID_ANSWER;
  const text = rawText.trim();
  if (text === "") return { payload: null, refusal: "quizshow_text_blank" };
  if (
    type === "prompt" &&
    round.kind === "lie_detector" &&
    question.type === "prompt" &&
    question.answer !== null &&
    isTypedAnswerMatch(text, [
      question.answer.truth.en,
      question.answer.truth.pt,
    ])
  ) {
    return { payload: null, refusal: "quizshow_fake_too_close" };
  }
  return { payload: { type, text }, refusal: null };
}

/** Checks a payload against the question in play and returns it as stored. */
function checkAnswerPayload(
  state: QuizshowEngineState,
  round: QuizshowRound,
  question: QuizshowQuestion,
  payload: unknown,
): PayloadCheck {
  if (typeof payload !== "object" || payload === null) return INVALID_ANSWER;
  const candidate = payload as Partial<Record<string, unknown>>;
  if (candidate.type !== question.type) return INVALID_ANSWER;
  const shownOptions = shownOptionsOf(state, question) ?? [];
  switch (question.type) {
    case "multiple_choice":
    case "poll": {
      // A poll index points into the shown options, which keep the authored order (contract 6.22).
      const optionIndex = candidate.optionIndex;
      return typeof optionIndex === "number" &&
        Number.isInteger(optionIndex) &&
        optionIndex >= 0 &&
        optionIndex < shownOptions.length
        ? { payload: { type: question.type, optionIndex }, refusal: null }
        : INVALID_ANSWER;
    }
    case "true_false":
      return typeof candidate.isTrue === "boolean"
        ? {
            payload: { type: "true_false", isTrue: candidate.isTrue },
            refusal: null,
          }
        : INVALID_ANSWER;
    case "order": {
      const orderedIds = candidate.orderedIds;
      return Array.isArray(orderedIds) &&
        isPermutationOf(
          orderedIds,
          shownOptions.map((option) => option.id),
        )
        ? {
            payload: { type: "order", orderedIds: orderedIds.map(String) },
            refusal: null,
          }
        : INVALID_ANSWER;
    }
    case "closest_number": {
      const value = candidate.value;
      return typeof value === "number" &&
        Number.isFinite(value) &&
        Math.abs(value) <= QUIZSHOW_LIMITS.numberAbsMax
        ? { payload: { type: "closest_number", value }, refusal: null }
        : INVALID_ANSWER;
    }
    case "type_answer":
    case "prompt":
      return checkTextPayload(round, question, question.type, candidate.text);
  }
}

/** `answer:submit`: the first answer per player per question wins and is never stored when refused. */
function submitAnswer(
  context: QuizshowEngineContext,
  player: QuizshowEnginePlayer,
  payload: unknown,
  now: number,
): QuizshowCommandResult {
  const { state } = context;
  const input = payloadAs<"answer:submit">(payload);
  const current = state.current;
  const storedAnswer =
    current !== null && current.questionId === input.questionId
      ? answerOf(current, player.playerId)
      : undefined;
  if (storedAnswer !== undefined) {
    return succeed({ answer: toMyAnswer(storedAnswer), isDuplicate: true }, []);
  }
  const refusal = submissionRefusal(
    state,
    player.playerId,
    input,
    ["open", "write"],
    now,
  );
  if (refusal !== null) return refuse(refusal, state);
  const { play, round, question } = currentPlayContext(state);
  const payloadCheck = checkAnswerPayload(
    state,
    round,
    question,
    input.payload,
  );
  if (payloadCheck.refusal === "quizshow_fake_too_close") {
    // The refusal is kept (the reducer returns this state), so probing stops after the third hit.
    const fakeCounts = play.tooCloseFakeCounts ?? {};
    play.tooCloseFakeCounts = {
      ...fakeCounts,
      [player.playerId]: (fakeCounts[player.playerId] ?? 0) + 1,
    };
    return refuse("quizshow_fake_too_close", state);
  }
  if (payloadCheck.payload === null) return refuse(payloadCheck.refusal, state);
  const isFakeLockedOut =
    round.kind === "lie_detector" &&
    (play.tooCloseFakeCounts?.[player.playerId] ?? 0) >=
      QUIZSHOW_TOO_CLOSE_FAKES_MAX;
  if (isFakeLockedOut) return refuse("quizshow_fake_too_close", state);
  const answer: QuizshowEngineAnswer = {
    answerId: mintId(state, "answer"),
    playerId: player.playerId,
    questionId: play.questionId,
    phaseId: state.cursor.phaseId,
    payload: payloadCheck.payload,
    receivedAt: now,
    elapsedMs:
      question.type === "prompt"
        ? null
        : Math.max(
            0,
            now -
              (state.cursor.phaseStartedAt ?? now) -
              QUIZSHOW_ENGINE_LATENCY_ALLOWANCE_MS,
          ),
    isHidden: false,
    pointsAwarded: 0,
  };
  play.answers.push(answer);
  const myAnswer = toMyAnswer(answer);
  return succeed({ answer: myAnswer, isDuplicate: false }, [
    { kind: "answer_accepted", playerId: player.playerId, answer: myAnswer },
    { kind: "answer_count_changed" },
    ...closeIfEveryoneDone(context, now),
  ]);
}

/** `vote:submit`: one vote per player per question, for a visible option the voter did not write. */
function submitVote(
  context: QuizshowEngineContext,
  player: QuizshowEnginePlayer,
  payload: unknown,
  now: number,
): QuizshowCommandResult {
  const { state } = context;
  const input = payloadAs<"vote:submit">(payload);
  const current = state.current;
  if (current !== null && current.questionId === input.questionId) {
    const storedVote = current.votes.find(
      (vote) => vote.voterPlayerId === player.playerId,
    );
    if (storedVote !== undefined) {
      return succeed(
        {
          vote: {
            questionId: current.questionId,
            optionId: storedVote.optionId,
          },
          isDuplicate: true,
        },
        [],
      );
    }
  }
  const refusal = submissionRefusal(
    state,
    player.playerId,
    input,
    ["vote"],
    now,
  );
  if (refusal !== null || current === null) {
    return refuse(refusal ?? "quizshow_wrong_question", state);
  }
  const option = (current.voteOptions ?? []).find(
    (voteOption) => voteOption.optionId === input.optionId,
  );
  const isHiddenOption =
    option?.answerId !== null &&
    option?.answerId !== undefined &&
    answerById(current, option.answerId)?.isHidden === true;
  if (option === undefined || isHiddenOption) {
    return refuse("quizshow_vote_option_not_found", state);
  }
  if (authorIdOf(current, option) === player.playerId) {
    return refuse("quizshow_own_answer_vote", state);
  }
  current.votes.push({
    voterPlayerId: player.playerId,
    optionId: option.optionId,
  });
  return succeed(
    {
      vote: { questionId: current.questionId, optionId: option.optionId },
      isDuplicate: false,
    },
    [{ kind: "answer_count_changed" }, ...closeIfEveryoneDone(context, now)],
  );
}

const PLAYER_HANDLERS: Record<
  Exclude<QuizshowPlayerFrameName, "lobby:join">,
  QuizshowPlayerHandler
> = {
  "lobby:setName": setScreenName,
  "lobby:pickTeam": pickTeam,
  "lobby:createTeam": createTeam,
  "settings:extraTime": setExtraTime,
  "settings:avatar": setAvatarShown,
  "answer:submit": submitAnswer,
  "vote:submit": submitVote,
  "joker:play": playJoker,
  ...QUIZSHOW_ROSTER_PLAYER_HANDLERS,
};

/**
 * A player frame from the member behind `memberKey`: unknown members have not
 * joined, removed ones stay out, and one who left answers as not joined until
 * they join again (contract 6.14).
 */
export function runPlayerCommand(
  context: QuizshowEngineContext,
  memberKey: string,
  name: QuizshowPlayerFrameName,
  payload: unknown,
  now: number,
): QuizshowCommandResult {
  if (name === "lobby:join") return joinLobby(context, memberKey, payload, now);
  const { state } = context;
  const player = state.players.find(
    (candidate) => candidate.memberKey === memberKey,
  );
  if (player === undefined) return refuse("quizshow_not_joined", state);
  if (player.isRemoved) return refuse("quizshow_player_removed", state);
  if (!isActivePlayer(player)) return refuse("quizshow_not_joined", state);
  return PLAYER_HANDLERS[name](context, player, payload, now);
}

/** A host command that acted or was a no-op; `lastHostCommandAt` is kept for parity only, the demo has no idle clock. */
function hostActed(
  state: QuizshowEngineState,
  now: number,
  effects: QuizshowEngineEffect[],
  isNoop: boolean,
): QuizshowCommandResult {
  state.lastHostCommandAt = now;
  return succeed({ isNoop }, effects);
}

/** The stale and no-op answer of a moving command, or null when it acts. */
function movingRefusal(
  state: QuizshowEngineState,
  payload: unknown,
  now: number,
): QuizshowCommandResult | null {
  const movingCheck = checkMovingCommand(
    state,
    textOf(payloadAs<"host:next">(payload).phaseId),
  );
  if (movingCheck === "stale") {
    return refuse("quizshow_stale_phase", state, true);
  }
  if (movingCheck === "noop") return hostActed(state, now, [], true);
  return null;
}

function hostStart(
  context: QuizshowEngineContext,
  payload: unknown,
  now: number,
): QuizshowCommandResult {
  const { state } = context;
  const earlyAnswer = movingRefusal(state, payload, now);
  if (earlyAnswer !== null) return earlyAnswer;
  if (state.cursor.status !== "lobby") return refuseForStatus(state, "lobby");
  const players = activePlayers(state);
  if (players.length === 0) return refuse("quizshow_no_players", state);
  const effects: QuizshowEngineEffect[] = [];
  // Host-made teams wait empty in the lobby, but the game starts with only the teams someone plays in (contract 6.11).
  const keptTeams = state.teams.filter((team) =>
    players.some((player) => player.teamId === team.teamId),
  );
  if (keptTeams.length !== state.teams.length) {
    state.teams = keptTeams;
    effects.push({ kind: "lobby_changed" });
  }
  setSessionStatus(state, "running");
  effects.push(
    ...openStep(
      state,
      nextQuizshowStep(state.quiz.rounds, state.wheelProgress),
      now,
    ),
  );
  return hostActed(state, now, effects, false);
}

/**
 * What `host:next` does in the current phase; null where it is not allowed.
 * A warm-up question or a poll scores nobody, so its reveal moves on with no
 * scores frame (contract 6.19, 6.22).
 */
function nextEffects(
  context: QuizshowEngineContext,
  now: number,
): QuizshowEngineEffect[] | null {
  const { state } = context;
  const { phase, roundIndex } = state.cursor;
  switch (phase) {
    case "round_intro":
      return roundIndex === null
        ? null
        : openQuestion(state, roundIndex, 0, now);
    case "read":
      return openAnswers(state, now);
    case "open":
    case "write":
    case "vote":
      return closeTimedPhase(context, now, false);
    case "review":
      return startVote(context, now);
    case "reveal":
      return isQuizRoundInPlay(state) && !skipsScoresAfterReveal(state)
        ? showScores(state, "scores", "question", now)
        : afterQuestion(state, now);
    case "scores":
      return afterQuestion(state, now);
    case "leaderboard":
      return openStep(
        state,
        nextQuizshowStep(state.quiz.rounds, state.wheelProgress),
        now,
      );
    case "wheel":
      return startWheelPick(state, now);
    case "podium":
      // The next place while one is still hidden (contract 6.7), then the end of the night.
      return revealNextPodiumStep(state, now) ?? finishSession(state, now);
    default:
      return null;
  }
}

function hostNext(
  context: QuizshowEngineContext,
  payload: unknown,
  now: number,
): QuizshowCommandResult {
  const { state } = context;
  const earlyAnswer = movingRefusal(state, payload, now);
  if (earlyAnswer !== null) return earlyAnswer;
  if (state.cursor.status !== "running") {
    return refuseForStatus(state, "running");
  }
  if (state.cursor.phase === "wheel") {
    const wheelRefusal = wheelNextRefusal(state, now);
    if (wheelRefusal !== null) return refuse(wheelRefusal, state);
  }
  const effects = nextEffects(context, now);
  if (effects === null) {
    const code =
      state.cursor.phase === "lobby"
        ? "quizshow_session_not_started"
        : "quizshow_session_ended";
    return refuse(code, state, true);
  }
  return hostActed(state, now, effects, false);
}

/**
 * The timer side of auto-advance (contract 6.16): once `autoAdvanceAt` has
 * passed in a phase that moves on by itself, the same path as `host:next`
 * runs. The engine's tick calls it after the phase clock.
 */
export function autoAdvance(
  context: QuizshowEngineContext,
  now: number,
): QuizshowEngineEffect[] {
  if (!isAutoAdvanceDue(context.state, now)) return [];
  return nextEffects(context, now) ?? [];
}

/** `host:spin`: spins the open wheel, spins again after a landing, or opens and spins an unplanned wheel from an eligible leaderboard. */
function hostSpin(
  context: QuizshowEngineContext,
  payload: unknown,
  now: number,
): QuizshowCommandResult {
  const { state } = context;
  const earlyAnswer = movingRefusal(state, payload, now);
  if (earlyAnswer !== null) return earlyAnswer;
  if (state.cursor.status !== "running") {
    return refuseForStatus(state, "running");
  }
  const spinRefusal = wheelSpinRefusal(state, now);
  if (spinRefusal !== null) {
    return refuse(
      spinRefusal,
      state,
      spinRefusal === "quizshow_spin_not_available",
    );
  }
  const effects =
    state.cursor.phase === "wheel"
      ? spinWheel(context, now)
      : openUnplannedWheel(context, now);
  return hostActed(state, now, effects, false);
}

/** `host:finishWheel`: ends the open wheel early, even while a spin is in the air. */
function hostFinishWheel(
  { state }: QuizshowEngineContext,
  payload: unknown,
  now: number,
): QuizshowCommandResult {
  const earlyAnswer = movingRefusal(state, payload, now);
  if (earlyAnswer !== null) return earlyAnswer;
  if (state.cursor.status !== "running") {
    return refuseForStatus(state, "running");
  }
  if (state.cursor.phase !== "wheel") {
    return refuse("quizshow_no_wheel_open", state, true);
  }
  return hostActed(state, now, finishWheel(state, now), false);
}

/** Freezes the phase clock; auto-advance stops with it (contract 6.16). */
function hostPause(
  { state }: QuizshowEngineContext,
  payload: unknown,
  now: number,
): QuizshowCommandResult {
  const { cursor } = state;
  if (payloadAs<"host:pause">(payload).phaseId !== cursor.phaseId) {
    return refuse("quizshow_stale_phase", state, true);
  }
  if (cursor.status === "paused") return hostActed(state, now, [], true);
  if (
    cursor.status !== "running" ||
    cursor.phase === "lobby" ||
    cursor.phase === "ended"
  ) {
    return refuseForStatus(state, "running");
  }
  state.pausedAt = now;
  if (isTimedPhase(cursor.phase) && cursor.deadline !== null) {
    // Signed: a pause past the deadline keeps the overrun, so no fresh grace after resume.
    cursor.pausedRemainingMs = cursor.deadline - now;
    cursor.pausedExtraTimeRemainingMs =
      cursor.extraTimeDeadline === null ? null : cursor.extraTimeDeadline - now;
    cursor.deadline = null;
    cursor.extraTimeDeadline = null;
  }
  cursor.autoAdvanceAt = null;
  setSessionStatus(state, "paused");
  return hostActed(state, now, [{ kind: "phase_changed" }], false);
}

/**
 * Restores the frozen time; `phaseStartedAt` and the talk beat move forward by
 * the paused span so speed points count unpaused time (contract 6.20), and
 * auto-advance re-arms with its full duration from now (contract 6.16).
 */
function hostResume(
  { state }: QuizshowEngineContext,
  payload: unknown,
  now: number,
): QuizshowCommandResult {
  const { cursor } = state;
  if (payloadAs<"host:resume">(payload).phaseId !== cursor.phaseId) {
    return refuse("quizshow_stale_phase", state, true);
  }
  if (cursor.status === "running") return hostActed(state, now, [], true);
  if (cursor.status !== "paused") return refuseForStatus(state, "running");
  const pausedForMs = now - (state.pausedAt ?? now);
  if (cursor.phaseStartedAt !== null) cursor.phaseStartedAt += pausedForMs;
  if (cursor.talkStartsAt !== null) cursor.talkStartsAt += pausedForMs;
  if (cursor.pausedRemainingMs !== null) {
    cursor.deadline = now + cursor.pausedRemainingMs;
    cursor.extraTimeDeadline =
      cursor.pausedExtraTimeRemainingMs === null
        ? null
        : now + cursor.pausedExtraTimeRemainingMs;
  }
  cursor.pausedRemainingMs = null;
  cursor.pausedExtraTimeRemainingMs = null;
  cursor.isRestartRecovery = false;
  state.pausedAt = null;
  setSessionStatus(state, "running");
  armAutoAdvance(state, now);
  return hostActed(state, now, [{ kind: "phase_changed" }], false);
}

function isAddedSecondsAllowed(seconds: unknown): seconds is number {
  return (
    typeof seconds === "number" &&
    Number.isInteger(seconds) &&
    seconds >= QUIZSHOW_LIMITS.addTimeSecondsMin &&
    seconds <= QUIZSHOW_LIMITS.addTimeSecondsMax
  );
}

/**
 * Adds time once: only a command naming the current deadline acts, so a
 * double tap or a second remote is a no-op. Seconds outside 5 to 60 never
 * reach the server's engine (its payload check drops the frame), so here
 * they change nothing either.
 */
function hostAddTime(
  { state }: QuizshowEngineContext,
  payload: unknown,
  now: number,
): QuizshowCommandResult {
  const { cursor } = state;
  const input = payloadAs<"host:addTime">(payload);
  if (input.phaseId !== cursor.phaseId) {
    return refuse("quizshow_stale_phase", state, true);
  }
  if (cursor.status !== "running") return refuseForStatus(state, "running");
  if (!isTimedPhase(cursor.phase)) {
    return refuse("quizshow_no_timer_running", state, true);
  }
  const { seconds } = input;
  if (
    !isAddedSecondsAllowed(seconds) ||
    cursor.deadline === null ||
    input.expectedDeadline !== cursor.deadline
  ) {
    return hostActed(state, now, [], true);
  }
  const addedMs = seconds * 1000;
  cursor.deadline += addedMs;
  if (cursor.extraTimeDeadline !== null) cursor.extraTimeDeadline += addedMs;
  return hostActed(state, now, [{ kind: "phase_changed" }], false);
}

function hostReveal(
  context: QuizshowEngineContext,
  payload: unknown,
  now: number,
): QuizshowCommandResult {
  const { state } = context;
  const earlyAnswer = movingRefusal(state, payload, now);
  if (earlyAnswer !== null) return earlyAnswer;
  if (state.cursor.status !== "running") {
    return refuseForStatus(state, "running");
  }
  const { phase } = state.cursor;
  if (phase === "reveal" || phase === "scores") {
    return refuse("quizshow_already_revealed", state, true);
  }
  if (phase !== "open" && phase !== "vote") {
    return refuse("quizshow_nothing_to_reveal", state, true);
  }
  return hostActed(state, now, closeTimedPhase(context, now, false), false);
}

/** A question phase moves on with no score and no streak change; a quiz reveal skips its scores. */
function hostSkip(
  context: QuizshowEngineContext,
  payload: unknown,
  now: number,
): QuizshowCommandResult {
  const { state } = context;
  const earlyAnswer = movingRefusal(state, payload, now);
  if (earlyAnswer !== null) return earlyAnswer;
  if (state.cursor.status !== "running") {
    return refuseForStatus(state, "running");
  }
  const { phase } = state.cursor;
  const play = state.current;
  if (QUIZSHOW_ENGINE_QUESTION_PHASES.includes(phase) && play !== null) {
    play.wasSkipped = true;
    return hostActed(state, now, afterQuestion(state, now), false);
  }
  if (phase === "reveal" && isQuizRoundInPlay(state)) {
    return hostActed(state, now, afterQuestion(state, now), false);
  }
  return refuse("quizshow_nothing_to_skip", state, true);
}

function hostShowAnswers(
  context: QuizshowEngineContext,
  payload: unknown,
  now: number,
): QuizshowCommandResult {
  const { state } = context;
  const earlyAnswer = movingRefusal(state, payload, now);
  if (earlyAnswer !== null) return earlyAnswer;
  if (state.cursor.status !== "running") {
    return refuseForStatus(state, "running");
  }
  if (state.cursor.phase !== "review") {
    return refuse("quizshow_review_not_open", state, true);
  }
  return hostActed(state, now, startVote(context, now), false);
}

function isPromptQuestionInPlay(
  state: QuizshowEngineState,
  play: QuizshowEngineQuestionPlay,
): boolean {
  const round = roundAt(state, play.roundIndex);
  const question = round?.questions[play.questionIndex];
  return question !== undefined && question.type === "prompt";
}

/**
 * Hides one answer of the question in play: in `review` the hosts' list
 * changes; from `vote` on every audience drops the option, and once scored
 * its author loses what it earned.
 */
function hideAnswerInPlay(
  state: QuizshowEngineState,
  play: QuizshowEngineQuestionPlay,
  answer: QuizshowEngineAnswer,
): QuizshowEngineEffect[] {
  answer.isHidden = true;
  const hidden = {
    questionId: play.questionId,
    answerId: answer.answerId,
    optionId: null,
  };
  if (state.cursor.phase === "review") {
    return [
      { kind: "review_list_changed" },
      { kind: "answer_hidden", hidden, isForEveryAudience: false },
    ];
  }
  if (play.voteOptions === null) return [];
  const option = play.voteOptions.find(
    (voteOption) => voteOption.answerId === answer.answerId,
  );
  if (option !== undefined && play.favouriteOptionId === option.optionId) {
    play.favouriteOptionId = null;
  }
  const effects: QuizshowEngineEffect[] = [
    {
      kind: "answer_hidden",
      hidden: { ...hidden, optionId: option?.optionId ?? null },
      isForEveryAudience: true,
    },
  ];
  if (!play.isScored) return effects;
  withdrawAnswerPoints(state, play, answer);
  // The favourite path with no author: the backend re-sends only `reveal` after a hide, so no `reveal:mine` goes out.
  effects.push({ kind: "reveal_updated", playerIds: [], scope: "favourite" });
  effects.push(...refreshScoresIfShown(state));
  return effects;
}

function hostHideAnswer(
  { state }: QuizshowEngineContext,
  payload: unknown,
  now: number,
): QuizshowCommandResult {
  if (!isOpenStatus(state.cursor.status)) {
    return refuse("quizshow_session_ended", state, true);
  }
  const input = payloadAs<"host:hideAnswer">(payload);
  const play = state.current;
  const answer =
    play === null ? undefined : answerById(play, textOf(input.answerId));
  if (
    play === null ||
    answer === undefined ||
    !isPromptQuestionInPlay(state, play)
  ) {
    return refuse("quizshow_answer_not_found", state);
  }
  const isHidden = input.isHidden === true;
  if (!isHidden && state.cursor.phase !== "review") {
    return refuse("quizshow_unhide_review_only", state, true);
  }
  const author = findPlayer(state, answer.playerId);
  // A removed or departed author's answers stay hidden: un-hiding would bring back a voice that left.
  if (!isHidden && author !== undefined && !isActivePlayer(author)) {
    return refuse("quizshow_author_removed", state, true);
  }
  if (answer.isHidden === isHidden) return hostActed(state, now, [], true);
  if (!isHidden) {
    answer.isHidden = false;
    return hostActed(state, now, [{ kind: "review_list_changed" }], false);
  }
  return hostActed(
    state,
    now,
    [...hideAnswerInPlay(state, play, answer), ...refreshPodiumIfShown(state)],
    false,
  );
}

/** Party `reveal` of Caption This or Drag Name: the first pick wins and pays its author. */
function hostPickFavourite(
  { state }: QuizshowEngineContext,
  payload: unknown,
  now: number,
): QuizshowCommandResult {
  const input = payloadAs<"host:pickFavourite">(payload);
  if (input.phaseId !== state.cursor.phaseId) {
    return refuse("quizshow_stale_phase", state, true);
  }
  if (state.cursor.status !== "running") {
    return refuseForStatus(state, "running");
  }
  const play = state.current;
  const round = play === null ? null : roundAt(state, play.roundIndex);
  if (
    state.cursor.phase !== "reveal" ||
    play === null ||
    round === null ||
    (round.kind !== "caption_this" && round.kind !== "drag_name")
  ) {
    return refuse("quizshow_favourite_not_available", state, true);
  }
  if (input.questionId !== play.questionId) {
    return refuse("quizshow_wrong_question", state);
  }
  if (play.favouriteOptionId !== null) return hostActed(state, now, [], true);
  const option = play.voteOptions?.find(
    (voteOption) => voteOption.optionId === input.optionId,
  );
  const answer =
    option === undefined || option.answerId === null
      ? undefined
      : answerById(play, option.answerId);
  if (
    option === undefined ||
    option.isTruth ||
    answer === undefined ||
    answer.isHidden
  ) {
    return refuse("quizshow_vote_option_not_found", state);
  }
  play.favouriteOptionId = option.optionId;
  awardFavourite(state, play, answer);
  return hostActed(
    state,
    now,
    [
      {
        kind: "reveal_updated",
        playerIds: [answer.playerId],
        scope: "favourite",
      },
    ],
    false,
  );
}

/**
 * `host:removePlayer` with `canRejoin: true` (contract 6.14): a leave done by
 * the host. The player's answers stay visible and they may join again. The
 * caller has already answered a player who left as a no-op.
 */
function sendPlayerOut(
  context: QuizshowEngineContext,
  player: QuizshowEnginePlayer,
  now: number,
): QuizshowCommandResult {
  const { state } = context;
  player.leftAt = now;
  deleteTeamIfEmptyInLobby(state, player.teamId);
  return hostActed(
    state,
    now,
    [
      { kind: "lobby_changed" },
      { kind: "player_removed", playerId: player.playerId, canRejoin: true },
      ...refreshPodiumIfShown(state),
      ...closeIfEveryoneDone(context, now),
    ],
    false,
  );
}

/**
 * Removes a player for the rest of the session, hides their party answer in
 * play and closes the phase when they were the last to submit. With
 * `canRejoin: true` the player goes out the way a leave does instead.
 */
function hostRemovePlayer(
  context: QuizshowEngineContext,
  payload: unknown,
  now: number,
): QuizshowCommandResult {
  const { state } = context;
  const input = payloadAs<"host:removePlayer">(payload);
  const playerId = textOf(input.playerId);
  const player = findPlayer(state, playerId);
  if (player === undefined) return refuse("quizshow_player_not_found", state);
  if (!isOpenStatus(state.cursor.status)) {
    return refuse("quizshow_session_ended", state, true);
  }
  // Already removed, or already out with rejoin asked again: nothing more to do. A left row without rejoin is removed for good.
  const isCanRejoin = input.canRejoin === true;
  if (player.isRemoved || (isCanRejoin && player.leftAt !== null)) {
    return hostActed(state, now, [], true);
  }
  if (isCanRejoin) return sendPlayerOut(context, player, now);
  player.isRemoved = true;
  deleteTeamIfEmptyInLobby(state, player.teamId);
  const effects: QuizshowEngineEffect[] = [];
  const play = state.current;
  const answer = play === null ? undefined : answerOf(play, playerId);
  if (
    play !== null &&
    answer !== undefined &&
    !answer.isHidden &&
    isPromptQuestionInPlay(state, play)
  ) {
    effects.push(...hideAnswerInPlay(state, play, answer));
  }
  effects.push(
    { kind: "player_removed", playerId, canRejoin: false },
    { kind: "lobby_changed" },
    ...refreshPodiumIfShown(state),
    ...closeIfEveryoneDone(context, now),
  );
  return hostActed(state, now, effects, false);
}

function hostRenameTeam(
  { state }: QuizshowEngineContext,
  payload: unknown,
  now: number,
): QuizshowCommandResult {
  const input = payloadAs<"host:renameTeam">(payload);
  const team = findTeam(state, textOf(input.teamId));
  if (team === undefined) return refuse("quizshow_team_not_found", state);
  if (!isOpenStatus(state.cursor.status)) {
    return refuse("quizshow_session_ended", state, true);
  }
  const name = textOf(input.name).trim();
  const nameRefusal = textRefusal(name);
  if (nameRefusal !== null) return refuse(nameRefusal, state);
  // Team names clash by the same fold as host:createTeams (contract 6.13): accents, case and repeated spaces.
  const nameKey = foldNameKey(name);
  const isNameTaken = state.teams.some(
    (otherTeam) =>
      otherTeam.teamId !== team.teamId &&
      foldNameKey(otherTeam.name) === nameKey,
  );
  if (isNameTaken) return refuse("quizshow_team_name_taken", state);
  if (name === team.name) return hostActed(state, now, [], true);
  team.name = name;
  const memberIds = activePlayers(state)
    .filter((player) => player.teamId === team.teamId)
    .map((player) => player.playerId);
  return hostActed(
    state,
    now,
    [{ kind: "lobby_changed" }, { kind: "me_changed", playerIds: memberIds }],
    false,
  );
}

/** From the podium the night finishes; with no scored question it is abandoned; otherwise it jumps to the podium's first step. */
function hostEnd(
  { state }: QuizshowEngineContext,
  payload: unknown,
  now: number,
): QuizshowCommandResult {
  const earlyAnswer = movingRefusal(state, payload, now);
  if (earlyAnswer !== null) return earlyAnswer;
  if (!isOpenStatus(state.cursor.status)) {
    return refuse("quizshow_session_ended", state, true);
  }
  if (state.cursor.phase === "podium") {
    return hostActed(state, now, finishSession(state, now), false);
  }
  if (state.cursor.status === "lobby" || !state.hasScoredQuestion) {
    return hostActed(state, now, abandonSession(state, now), false);
  }
  return hostActed(state, now, showPodium(state, now), false);
}

/** Coordinator 2026-10-19: any open status; an unchanged value is a no-op; a change reaches the screen and the hosts. */
function hostSetScreenMuted(
  { state }: QuizshowEngineContext,
  payload: unknown,
  now: number,
): QuizshowCommandResult {
  if (!isOpenStatus(state.cursor.status)) {
    return refuse("quizshow_session_ended", state, true);
  }
  const isMuted = payloadAs<"host:setScreenMuted">(payload).isMuted === true;
  if (state.isScreenMuted === isMuted) return hostActed(state, now, [], true);
  state.isScreenMuted = isMuted;
  return hostActed(state, now, [{ kind: "screen_muted" }], false);
}

const HOST_HANDLERS: Record<QuizshowHostFrameName, QuizshowHostHandler> = {
  "host:start": hostStart,
  "host:next": hostNext,
  "host:spin": hostSpin,
  "host:finishWheel": hostFinishWheel,
  "host:pause": hostPause,
  "host:resume": hostResume,
  "host:addTime": hostAddTime,
  "host:reveal": hostReveal,
  "host:skip": hostSkip,
  "host:showAnswers": hostShowAnswers,
  "host:hideAnswer": hostHideAnswer,
  "host:pickFavourite": hostPickFavourite,
  "host:removePlayer": hostRemovePlayer,
  "host:renameTeam": hostRenameTeam,
  "host:end": hostEnd,
  "host:setScreenMuted": hostSetScreenMuted,
  ...QUIZSHOW_ROSTER_HOST_HANDLERS,
  ...QUIZSHOW_HOST_TOOL_HANDLERS,
};

export function runHostCommand(
  context: QuizshowEngineContext,
  name: QuizshowHostFrameName,
  payload: unknown,
  now: number,
): QuizshowCommandResult {
  // Every attempt, refused or not, moves `lastHostCommandAt`: kept for parity only; the demo has no idle clock.
  context.state.lastHostCommandAt = now;
  return HOST_HANDLERS[name](context, payload, now);
}
