import type { ReactNode } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { renderHook, waitFor } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import type { SourceScope } from "../../../shared/api/sourceScope";
import type { QuizshowTemplateCard } from "../../../shared/contracts/quizshow";
import { eventScope, gameScope, templateScope } from "../quizshowScope";
import { quizshowKeys, quizshowKeysFor } from "./quizshowKeys";
import type { QuizshowSource } from "./quizshowSource";
import { createDemoQuizshowSource } from "./quizshowSource.demo";
import { createHttpQuizshowSource } from "./quizshowSource.http";
import { useQuizshowTemplateCards } from "./useQuizshowTemplates";
import { QuizshowSourceProvider } from "./useQuizshowSource";

const SCOPES: readonly SourceScope[] = ["demo", "live"];
const EVENT_SLUG = "pulse-live-night";
const GAME_ID = "game-philippine-quiz";
const TEMPLATE_ID = "template-movie-night";

describe("quizshowKeysFor", () => {
  it.each(SCOPES)("builds the %s keys byte for byte", (sourceScope) => {
    const isDemoMode = sourceScope === "demo";
    const keys = quizshowKeysFor(sourceScope);
    expect(keys.root).toEqual(quizshowKeys.root);
    expect(keys.quiz(EVENT_SLUG)).toEqual(
      quizshowKeys.quiz(EVENT_SLUG, isDemoMode),
    );
    expect(keys.importSources(EVENT_SLUG)).toEqual(
      quizshowKeys.importSources(EVENT_SLUG, isDemoMode),
    );
    expect(keys.templateCards()).toEqual(
      quizshowKeys.templateCards(isDemoMode),
    );
    expect(keys.templateRows()).toEqual(quizshowKeys.templateRows(isDemoMode));
    expect(keys.template(TEMPLATE_ID)).toEqual(
      quizshowKeys.template(TEMPLATE_ID, isDemoMode),
    );
    expect(keys.templatePreview(TEMPLATE_ID)).toEqual(
      quizshowKeys.templatePreview(TEMPLATE_ID, isDemoMode),
    );
    expect(keys.joinPreview("ABC234")).toEqual(
      quizshowKeys.joinPreview("ABC234", isDemoMode),
    );
    expect(keys.results(EVENT_SLUG)).toEqual(
      quizshowKeys.results(EVENT_SLUG, isDemoMode),
    );
    expect(keys.winBadgesPreview(EVENT_SLUG)).toEqual(
      quizshowKeys.winBadgesPreview(EVENT_SLUG, isDemoMode),
    );
    expect(keys.games()).toEqual(quizshowKeys.games(isDemoMode));
    expect(keys.game(GAME_ID)).toEqual(quizshowKeys.game(GAME_ID, isDemoMode));
    expect(keys.gameImportSources(GAME_ID)).toEqual(
      quizshowKeys.gameImportSources(GAME_ID, isDemoMode),
    );
    expect(keys.gameResults(GAME_ID)).toEqual(
      quizshowKeys.gameResults(GAME_ID, isDemoMode),
    );
  });

  it.each(SCOPES)(
    "builds the %s scoped keys for events, games and templates",
    (sourceScope) => {
      const isDemoMode = sourceScope === "demo";
      const keys = quizshowKeysFor(sourceScope);
      for (const quizScope of [
        eventScope(EVENT_SLUG),
        gameScope(GAME_ID),
        templateScope(TEMPLATE_ID),
      ]) {
        expect(keys.quizFor(quizScope)).toEqual(
          quizshowKeys.quizFor(quizScope, isDemoMode),
        );
      }
      for (const sessionScope of [eventScope(EVENT_SLUG), gameScope(GAME_ID)]) {
        expect(keys.importSourcesFor(sessionScope)).toEqual(
          quizshowKeys.importSourcesFor(sessionScope, isDemoMode),
        );
        expect(keys.resultsFor(sessionScope)).toEqual(
          quizshowKeys.resultsFor(sessionScope, isDemoMode),
        );
      }
    },
  );
});

describe("Pulse Live adapters", () => {
  it("the live adapter keeps quizzes on the server, gates hosting and pairs devices", () => {
    const source = createHttpQuizshowSource();
    expect(source.scope).toBe("live");
    expect(source.capabilities).toEqual({
      isServerKept: true,
      hasOrganizerGate: true,
      hasDevicePairing: true,
    });
  });

  it("the demo adapter keeps quizzes in the browser and lets every visitor host", () => {
    const source = createDemoQuizshowSource();
    expect(source.scope).toBe("demo");
    expect(source.capabilities).toEqual({
      isServerKept: false,
      hasOrganizerGate: false,
      hasDevicePairing: false,
    });
  });
});

describe("useQuizshowTemplateCards through an injected source", () => {
  const card = {
    id: TEMPLATE_ID,
  } as unknown as QuizshowTemplateCard;

  it.each(SCOPES)(
    "reads the %s stub's cards under its scope's key",
    async (sourceScope) => {
      const answer = { items: [card] };
      const readTemplateCards = vi.fn<QuizshowSource["readTemplateCards"]>(() =>
        Promise.resolve(answer),
      );
      const source = {
        ...createHttpQuizshowSource(),
        scope: sourceScope,
        readTemplateCards,
      } satisfies QuizshowSource;
      const queryClient = new QueryClient({
        defaultOptions: { queries: { retry: false } },
      });
      // No DemoModeProvider: the injected source alone answers.
      const wrapper = ({ children }: { children: ReactNode }) => (
        <QueryClientProvider client={queryClient}>
          <QuizshowSourceProvider source={source}>
            {children}
          </QuizshowSourceProvider>
        </QueryClientProvider>
      );
      const { result } = renderHook(
        () => useQuizshowTemplateCards({ isEnabled: true }),
        { wrapper },
      );
      await waitFor(() => expect(result.current.isSuccess).toBe(true));
      expect(result.current.data).toEqual(answer);
      expect(readTemplateCards).toHaveBeenCalledTimes(1);
      expect(
        queryClient.getQueryData(
          quizshowKeys.templateCards(sourceScope === "demo"),
        ),
      ).toEqual(answer);
    },
  );
});
