import { QueryClient } from "@tanstack/react-query";
import { renderHook } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import {
  STAFF_AVATAR_TONES,
  staffInitialsOf,
  staffToneOf,
} from "./staffAssignees";
import { putStaffRecordIfNotOlder } from "./staffCache";
import { lisbonStaffDay, shiftStaffDay, staffRowDay } from "./staffDays";
import { DEMO_STAFF_VIEWER_ID } from "./staffDemoViewer";
import { STAFF_LIVE_STALE_MS, staffReadStaleTimeMs } from "./staffReadPolicy";
import { sanitizeStaffText } from "./staffText";
import { useStaffViewerId } from "./useStaffViewerId";

const harness = vi.hoisted(() => {
  const state: { auth: { user: { id: string } | null } } = {
    auth: { user: { id: "staff-live-viewer" } },
  };
  return state;
});

vi.mock("../../../app/providers/authContext", () => ({
  useAuth: () => harness.auth,
}));

describe("staff days", () => {
  it("reads the Lisbon day across UTC midnight in summer and winter time", () => {
    expect(lisbonStaffDay(new Date("2026-03-29T23:30:00Z"))).toBe("2026-03-30");
    expect(lisbonStaffDay(new Date("2026-07-01T23:30:00Z"))).toBe("2026-07-02");
    expect(lisbonStaffDay(new Date("2026-01-01T23:30:00Z"))).toBe("2026-01-01");
    expect(lisbonStaffDay(new Date("2026-12-31T23:59:59Z"))).toBe("2026-12-31");
  });

  it("shifts a day across a month end and a year end", () => {
    expect(shiftStaffDay("2026-10-30", 3)).toBe("2026-11-02");
    expect(shiftStaffDay("2026-10-30", -31)).toBe("2026-09-29");
    expect(shiftStaffDay("2026-12-31", 1)).toBe("2027-01-01");
    expect(shiftStaffDay("2027-01-01", -1)).toBe("2026-12-31");
    expect(shiftStaffDay("2026-11-05", 0)).toBe("2026-11-05");
  });

  it("gives back text that is no YYYY-MM-DD day as it was", () => {
    expect(shiftStaffDay("2026-1-5", 3)).toBe("2026-1-5");
    expect(shiftStaffDay("", 1)).toBe("");
    expect(shiftStaffDay("tomorrow", 1)).toBe("tomorrow");
  });

  it("writes a row day with the year only when it falls in another year", () => {
    expect(staffRowDay("2026-11-08", "2026-12-03", "en")).toBe("Nov 8");
    expect(staffRowDay("2025-11-08", "2026-12-03", "en")).toBe("Nov 8, 2025");
  });
});

describe("staff assignees", () => {
  it("reads up to two capitals from the first and last word", () => {
    expect(staffInitialsOf("")).toBe("");
    expect(staffInitialsOf("  ")).toBe("");
    expect(staffInitialsOf("ana")).toBe("A");
    expect(staffInitialsOf("Ana Maria Silva")).toBe("AS");
    expect(staffInitialsOf("\u{1D4D0}na Lobo")).toBe("\u{1D4D0}L");
  });

  it("picks one steady tone per user id from the staff tones", () => {
    const userIds = ["demo-staff-marta", "42", "", "staff-\u{1D4D0}"];
    for (const userId of userIds) {
      const tone = staffToneOf(userId);
      expect(staffToneOf(userId)).toBe(tone);
      expect(STAFF_AVATAR_TONES).toContain(tone);
    }
    expect(staffToneOf("")).toBe("plum");
  });
});

describe("staff text", () => {
  it("drops NUL, marks lone surrogate halves and keeps a whole pair", () => {
    expect(sanitizeStaffText("a\u0000b")).toBe("ab");
    expect(sanitizeStaffText("a\uD800b")).toBe("a\uFFFDb");
    expect(sanitizeStaffText("a\uDC00b")).toBe("a\uFFFDb");
    expect(sanitizeStaffText("a\uD835\uDCD0b")).toBe("a\uD835\uDCD0b");
  });
});

describe("staff cache", () => {
  const queryKey = ["admin", "staff", "record", "record-1"] as const;
  const recordAt = (updatedAt: string, title: string) => ({
    id: "record-1",
    updatedAt,
    title,
  });

  it("writes an answer into an empty cache", () => {
    const queryClient = new QueryClient();
    const answer = recordAt("2026-12-03T10:00:00.000Z", "first");
    putStaffRecordIfNotOlder(queryClient, queryKey, answer);
    expect(queryClient.getQueryData(queryKey)).toEqual(answer);
  });

  it("leaves the cache alone for an older answer", () => {
    const queryClient = new QueryClient();
    const newer = recordAt("2026-12-03T10:00:00.000Z", "newer");
    queryClient.setQueryData(queryKey, newer);
    putStaffRecordIfNotOlder(
      queryClient,
      queryKey,
      recordAt("2026-12-03T09:59:59.000Z", "older"),
    );
    expect(queryClient.getQueryData(queryKey)).toEqual(newer);
  });

  it("writes an answer as new as the cached one, or newer", () => {
    const queryClient = new QueryClient();
    queryClient.setQueryData(
      queryKey,
      recordAt("2026-12-03T10:00:00.000Z", "cached"),
    );
    const sameTime = recordAt("2026-12-03T10:00:00.000Z", "same time");
    putStaffRecordIfNotOlder(queryClient, queryKey, sameTime);
    expect(queryClient.getQueryData(queryKey)).toEqual(sameTime);
    const later = recordAt("2026-12-03T10:00:01.000Z", "later");
    putStaffRecordIfNotOlder(queryClient, queryKey, later);
    expect(queryClient.getQueryData(queryKey)).toEqual(later);
  });
});

describe("staff read policy", () => {
  it("keeps a server-kept read fresh for 30 seconds and a browser one forever", () => {
    expect(STAFF_LIVE_STALE_MS).toBe(30_000);
    expect(staffReadStaleTimeMs(true)).toBe(30_000);
    expect(staffReadStaleTimeMs(false)).toBe(Number.POSITIVE_INFINITY);
  });
});

describe("useStaffViewerId", () => {
  it("answers the demo viewer's id in the demo scope", () => {
    harness.auth = { user: { id: "staff-live-viewer" } };
    const { result } = renderHook(() => useStaffViewerId("demo"));
    expect(result.current).toBe(DEMO_STAFF_VIEWER_ID);
  });

  it("answers the session user's id in the live scope", () => {
    harness.auth = { user: { id: "staff-live-viewer" } };
    const { result } = renderHook(() => useStaffViewerId("live"));
    expect(result.current).toBe("staff-live-viewer");
  });

  it("answers null in the live scope while signed out", () => {
    harness.auth = { user: null };
    const { result } = renderHook(() => useStaffViewerId("live"));
    expect(result.current).toBeNull();
  });
});
