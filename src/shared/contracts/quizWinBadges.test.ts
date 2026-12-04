import { describe, expect, it } from "vitest";
import {
  QUIZ_BADGE_CATEGORY,
  QUIZ_BADGE_DESCRIPTION_MAX_LENGTH,
  QUIZ_BADGE_KEY_PREFIX,
  QUIZ_BADGE_NAME_MAX_LENGTH,
  QUIZ_BADGE_RARITIES,
  QUIZ_BADGE_TINTS,
  QUIZ_BADGE_WINS_PER_BADGE_MAX,
  QUIZ_BADGES_PER_GAME_MAX,
  QUIZ_EVENT_GAME_SLOTS_MAX,
  QUIZ_EVENT_SEARCH_MAX_LENGTH,
  QUIZ_REVOKE_REASON_MAX_LENGTH,
  isQuizBadgeKey,
  quizBadgeKeyOf,
  quizWinBadgeChipOf,
} from "./quizWinBadges";
import type { QuizBadgeRarity, QuizBadgeTint } from "./quizWinBadges";
import * as generatedQuizWinBadges from "./generated/quiz-win-badges/quiz-win-badges.contract";

describe("quiz win badges contract", () => {
  it("pins the contract limits", () => {
    expect(QUIZ_BADGE_NAME_MAX_LENGTH).toBe(40);
    expect(QUIZ_BADGE_DESCRIPTION_MAX_LENGTH).toBe(140);
    expect(QUIZ_EVENT_GAME_SLOTS_MAX).toBe(5);
    expect(QUIZ_BADGES_PER_GAME_MAX).toBe(3);
    expect(QUIZ_REVOKE_REASON_MAX_LENGTH).toBe(300);
    expect(QUIZ_EVENT_SEARCH_MAX_LENGTH).toBe(100);
    expect(QUIZ_BADGE_WINS_PER_BADGE_MAX).toBe(100);
    expect(QUIZ_BADGE_KEY_PREFIX).toBe("quiz:");
    expect(QUIZ_BADGE_CATEGORY).toBe("Quiz nights");
  });

  it("knows a quiz badge key by its prefix", () => {
    expect(isQuizBadgeKey("quiz:3f1c")).toBe(true);
    expect(isQuizBadgeKey("regular")).toBe(false);
    expect(isQuizBadgeKey("Quiz:x")).toBe(false);
  });

  it("holds the three platform tints and rarities in order", () => {
    expect([...QUIZ_BADGE_TINTS]).toEqual(["jade", "accent", "plum"]);
    expect([...QUIZ_BADGE_RARITIES]).toEqual(["common", "rare", "legendary"]);
  });

  it("re-exports the generated backend values and functions as they are", () => {
    expect(QUIZ_BADGE_TINTS).toBe(generatedQuizWinBadges.QUIZ_BADGE_TINTS);
    expect(QUIZ_BADGE_RARITIES).toBe(
      generatedQuizWinBadges.QUIZ_BADGE_RARITIES,
    );
    expect(isQuizBadgeKey).toBe(generatedQuizWinBadges.isQuizBadgeKey);
    expect(quizBadgeKeyOf).toBe(generatedQuizWinBadges.quizBadgeKeyOf);
    expect(quizWinBadgeChipOf).toBe(generatedQuizWinBadges.quizWinBadgeChipOf);
  });

  it("builds a badge key and a chip with the backend rules", () => {
    expect(quizBadgeKeyOf("3f1c")).toBe("quiz:3f1c");
    expect(
      quizWinBadgeChipOf({
        id: "3f1c",
        badgeKey: "quiz:3f1c",
        nameEn: "Quiz champion",
        namePt: null,
        iconKey: "trophy",
        tint: "plum",
        rarity: "rare",
        archivedAt: null,
      }),
    ).toEqual({
      definitionId: "3f1c",
      badgeKey: "quiz:3f1c",
      name: { en: "Quiz champion", pt: null },
      iconKey: "trophy",
      tint: "plum",
      rarity: "rare",
      isArchived: false,
    });
  });

  it("derives the tint and rarity types from the emitted lists", () => {
    const tint: QuizBadgeTint = QUIZ_BADGE_TINTS[2];
    const rarity: QuizBadgeRarity = QUIZ_BADGE_RARITIES[1];
    expect([tint, rarity]).toEqual(["plum", "rare"]);
  });
});
