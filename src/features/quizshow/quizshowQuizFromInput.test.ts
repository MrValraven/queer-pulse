import { describe, expect, it } from "vitest";
import type { QuizshowQuestionInput } from "../../shared/contracts/quizshow";
import {
  blankDraft,
  draftToInput,
  newQuestion,
  newRound,
} from "./builder/quizshowDraft";
import {
  normalisedScreenLanguage,
  quizFromInput,
} from "./quizshowQuizFromInput";

const UPDATED_AT = "2026-12-04T10:00:00.000Z";

type MultipleChoiceInput = Extract<
  QuizshowQuestionInput,
  { type: "multiple_choice" }
>;

function quizBodyWithCorrectIndexes(correctIndexes: number[]) {
  const round = newRound("quiz");
  const question: MultipleChoiceInput = {
    ...newQuestion("multiple_choice", "quiz"),
    options: [
      { id: "a", text: { en: "One", pt: "Um" } },
      { id: "b", text: { en: "Two", pt: "Dois" } },
      { id: "c", text: { en: "Three", pt: "Tres" } },
    ],
    answer: { correctIndexes },
  };
  return draftToInput(
    {
      ...blankDraft("en"),
      title: "Tuesday trivia",
      rounds: [
        {
          ...round,
          questions: [{ draftKey: "question-0", question, mediaUrl: null }],
        },
      ],
    },
    null,
  );
}

describe("quizFromInput outside the demo store", () => {
  it("builds ids from the prefix and stores the correct options ascending", () => {
    const quiz = quizFromInput(quizBodyWithCorrectIndexes([2, 0]), {
      idPrefix: "dry-run",
      updatedAt: UPDATED_AT,
      sourceTemplateId: null,
    });

    const firstQuestion = quiz.rounds[0]?.questions[0];
    expect(quiz.rounds[0]?.id).toBe("dry-run-r0");
    expect(firstQuestion?.id).toBe("dry-run-r0-q0");
    expect(
      firstQuestion?.type === "multiple_choice"
        ? firstQuestion.answer?.correctIndexes
        : null,
    ).toEqual([0, 2]);
    expect(quiz.updatedAt).toBe(UPDATED_AT);
  });

  it("falls back to the quiz language when the screen asks for both on a single-language quiz", () => {
    expect(normalisedScreenLanguage("en", "both")).toBe("en");
    expect(normalisedScreenLanguage("both", "both")).toBe("both");
    expect(normalisedScreenLanguage("pt", "en")).toBe("en");
  });
});
