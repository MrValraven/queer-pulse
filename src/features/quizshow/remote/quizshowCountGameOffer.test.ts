import { describe, expect, it } from "vitest";
import type {
  QuizshowCursor,
  QuizshowHostPlayer,
  QuizshowHostState,
} from "../../../shared/contracts/quizshow";
import {
  countedPlayerCountOf,
  isCountGameOffered,
} from "./quizshowCountGameOffer";

type OfferState = Pick<
  QuizshowHostState,
  "kind" | "isPractice" | "cursor" | "lobby"
>;

function hostPlayer(
  playerId: string,
  isCohostPlayer = false,
): QuizshowHostPlayer {
  return {
    playerId,
    screenName: playerId,
    teamId: null,
    avatarUrl: null,
    isCohostPlayer,
    hasExtraTime: false,
    hasUsedJoker: false,
    score: 0,
    streak: 0,
    isConnected: true,
    disconnectedAt: null,
    joinedAt: 1,
  };
}

function offerState(
  players: QuizshowHostPlayer[],
  overrides: Partial<OfferState> = {},
): OfferState {
  return {
    kind: "event",
    isPractice: false,
    cursor: { phase: "podium" } as QuizshowCursor,
    lobby: { players, teams: [], playerCount: players.length },
    ...overrides,
  };
}

describe("countedPlayerCountOf", () => {
  it("leaves co-host players out", () => {
    expect(
      countedPlayerCountOf({
        players: [hostPlayer("player-1"), hostPlayer("player-2", true)],
      }),
    ).toBe(1);
  });
});

describe("isCountGameOffered", () => {
  it("offers the choice on the podium of an event game one player took part in", () => {
    expect(isCountGameOffered(offerState([hostPlayer("player-1")]))).toBe(true);
  });

  it("counts a co-host player out of the two", () => {
    expect(
      isCountGameOffered(
        offerState([hostPlayer("player-1"), hostPlayer("player-2", true)]),
      ),
    ).toBe(true);
  });

  it("stays hidden once two players took part", () => {
    expect(
      isCountGameOffered(
        offerState([hostPlayer("player-1"), hostPlayer("player-2")]),
      ),
    ).toBe(false);
  });

  it("stays hidden for practice, a members game and phases before the podium", () => {
    const players = [hostPlayer("player-1")];
    expect(isCountGameOffered(offerState(players, { isPractice: true }))).toBe(
      false,
    );
    expect(isCountGameOffered(offerState(players, { kind: "game" }))).toBe(
      false,
    );
    expect(
      isCountGameOffered(
        offerState(players, {
          cursor: { phase: "scores" } as QuizshowCursor,
        }),
      ),
    ).toBe(false);
  });
});
