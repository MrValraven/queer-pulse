import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { awaitCatalog } from "../../../test/awaitCatalog";
import { TestProviders } from "../../../test/TestProviders";
import type {
  QuizshowGameSummary,
  QuizshowLiveSessionRef,
} from "../../../shared/contracts/quizshow";
import { QuizshowGameRow } from "./QuizshowGameRow";

function gameWith(
  liveSession: Partial<QuizshowLiveSessionRef> | null,
): QuizshowGameSummary {
  return {
    id: "game-1",
    title: "Friday flat quiz",
    roundCount: 3,
    questionCount: 12,
    isAdultsOnly: false,
    hasResults: false,
    updatedAt: "2026-11-20T10:00:00.000Z",
    liveSession:
      liveSession === null
        ? null
        : {
            sessionId: "session-1",
            joinCode: "QG4MW8",
            status: "lobby",
            playMode: "solo",
            playerCount: 0,
            startedAt: "2026-11-20T10:00:00.000Z",
            isPractice: false,
            isBehindQuiz: false,
            ...liveSession,
          },
  };
}

/** Renders the row, then waits for the quizshow copy: the provider loads it on mount. */
async function renderRow(game: QuizshowGameSummary) {
  render(
    <TestProviders initialEntries={["/play/games"]}>
      <QuizshowGameRow game={game} />
    </TestProviders>,
  );
  await awaitCatalog("quizshow");
  return screen.getByRole("link", { name: /Friday flat quiz/ });
}

describe("QuizshowGameRow", () => {
  it("tags a practice lobby with Practice beside its code", async () => {
    const card = await renderRow(gameWith({ isPractice: true }));
    expect(within(card).getByText("Lobby open, code QG4MW8")).toBeTruthy();
    expect(within(card).getByText("Practice")).toBeTruthy();
  });

  it("shows no Practice tag for a real lobby or without a live game", async () => {
    const realCard = await renderRow(gameWith({ isPractice: false }));
    expect(within(realCard).queryByText("Practice")).toBeNull();
  });

  it("shows no Practice tag when nothing is live", async () => {
    const idleCard = await renderRow(gameWith(null));
    expect(within(idleCard).queryByText("Practice")).toBeNull();
  });
});
