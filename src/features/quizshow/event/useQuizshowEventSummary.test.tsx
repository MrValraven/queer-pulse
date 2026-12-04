import { renderHook } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import type { GatheringDetail } from "../../gatherings/data";
import { useQuizshowEventSummary } from "./useQuizshowEventSummary";

const mocks = vi.hoisted(() => ({
  isDemo: false,
  subscribe: vi.fn((_listener: () => void) => () => undefined),
}));

vi.mock("../quizshowLaunch", () => ({
  useIsQuizshowVisible: () => true,
}));
vi.mock("../../../app/providers/DemoModeProvider", async (importOriginal) => ({
  ...(await importOriginal<
    typeof import("../../../app/providers/DemoModeProvider")
  >()),
  useDemoMode: () => ({ demoMode: mocks.isDemo }),
}));
vi.mock("../winBadges/quizWinBadgesDemoStore", async (importOriginal) => ({
  ...(await importOriginal<
    typeof import("../winBadges/quizWinBadgesDemoStore")
  >()),
  subscribeQuizWinBadgesDemo: mocks.subscribe,
}));

const gathering = { slug: "unlisted-event", quizshow: null } as GatheringDetail;

describe("useQuizshowEventSummary store subscription", () => {
  beforeEach(() => {
    mocks.subscribe.mockClear();
  });

  it("never subscribes to the demo badge store in live mode", () => {
    mocks.isDemo = false;
    const { result } = renderHook(() => useQuizshowEventSummary(gathering));

    expect(result.current).toBeNull();
    expect(mocks.subscribe).not.toHaveBeenCalled();
  });

  it("subscribes to the demo badge store in demo mode", () => {
    mocks.isDemo = true;
    renderHook(() => useQuizshowEventSummary(gathering));

    expect(mocks.subscribe).toHaveBeenCalled();
  });
});
