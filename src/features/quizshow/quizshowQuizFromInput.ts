import type {
  QuizshowLanguageMode,
  QuizshowQuestion,
  QuizshowQuestionInput,
  QuizshowQuiz,
  QuizshowRound,
  QuizshowScreenLanguage,
} from "../../shared/contracts/quizshow";
import {
  normaliseStoredQuizShape,
  type QuizshowStoredQuizShape,
} from "./quizshowNormalise";
import {
  normaliseWheelRounds,
  withWheelSettingsDefaults,
} from "./quizshowWheel";

/**
 * Builds a stored quiz from an input body. The demo stores and the dry run
 * both use it, so it lives outside the demo folder and the live chunk never
 * pulls the demo seeds in through the dry run.
 */

/** C6.26: 'both' needs both languages; any other pair falls back to the quiz's languages. */
export function normalisedScreenLanguage(
  languages: QuizshowLanguageMode,
  screenLanguage: QuizshowScreenLanguage,
): QuizshowScreenLanguage {
  return screenLanguage === "both" && languages !== "both"
    ? languages
    : screenLanguage;
}

/** Item 57: a save stores the correct options ascending, as the backend does. */
function withSortedCorrectIndexes(
  question: QuizshowQuestionInput,
): QuizshowQuestionInput {
  if (question.type !== "multiple_choice" || question.answer === null) {
    return question;
  }
  return {
    ...question,
    answer: {
      ...question.answer,
      correctIndexes: [...question.answer.correctIndexes].sort(
        (first, second) => first - second,
      ),
    },
  };
}

/** Builds a stored quiz; the body passes the C2.4 read normaliser first, so legacy data reads as v2. */
export function quizFromInput(
  input: QuizshowStoredQuizShape,
  options: {
    idPrefix: string;
    updatedAt: string;
    sourceTemplateId: string | null;
  },
): QuizshowQuiz {
  const shape = normaliseStoredQuizShape(input);
  const rounds: QuizshowRound[] = normaliseWheelRounds(shape.rounds).map(
    (round, roundIndex) => {
      const roundId = `${options.idPrefix}-r${roundIndex}`;
      const questions: QuizshowQuestion[] = round.questions.map(
        (question, questionIndex) => ({
          ...withSortedCorrectIndexes(question),
          id: `${roundId}-q${questionIndex}`,
          mediaUrl: question.mediaRef,
        }),
      );
      return {
        ...round,
        settings: withWheelSettingsDefaults(round.settings),
        id: roundId,
        questions,
      };
    },
  );
  return {
    title: shape.title,
    languages: shape.languages,
    screenLanguage: normalisedScreenLanguage(
      shape.languages,
      shape.screenLanguage,
    ),
    sourceTemplateId: options.sourceTemplateId,
    // The stores resolve the template line when they answer (C6.25).
    sourceTemplate: null,
    updatedAt: options.updatedAt,
    rounds,
  };
}
