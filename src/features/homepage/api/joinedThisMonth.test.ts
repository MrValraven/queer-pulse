import { describe, expect, it } from "vitest";
import {
  JOINED_THIS_MONTH_MIN,
  shouldShowJoinedCount,
} from "./joinedThisMonth";

describe("shouldShowJoinedCount", () => {
  it("returns false for null", () => {
    expect(shouldShowJoinedCount(null)).toBe(false);
  });

  it("returns false for 9, one below the minimum", () => {
    expect(shouldShowJoinedCount(JOINED_THIS_MONTH_MIN - 1)).toBe(false);
    expect(shouldShowJoinedCount(9)).toBe(false);
  });

  it("returns true for 10, the minimum", () => {
    expect(JOINED_THIS_MONTH_MIN).toBe(10);
    expect(shouldShowJoinedCount(10)).toBe(true);
  });

  it("returns true for a count above the minimum", () => {
    expect(shouldShowJoinedCount(23)).toBe(true);
  });

  it("returns false for NaN", () => {
    expect(shouldShowJoinedCount(Number.NaN)).toBe(false);
  });

  it("returns false for a fraction and for Infinity", () => {
    expect(shouldShowJoinedCount(10.5)).toBe(false);
    expect(shouldShowJoinedCount(Number.POSITIVE_INFINITY)).toBe(false);
  });
});
