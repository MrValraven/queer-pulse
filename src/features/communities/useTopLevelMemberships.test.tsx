import { renderHook } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import type { Membership } from "./membership.types";
import { useTopLevelMemberships } from "./useTopLevelMemberships";

const mockMemberships = vi.hoisted(
  (): { current: Record<string, Membership> } => ({ current: {} }),
);

vi.mock("../../app/providers/DemoModeProvider", async (importOriginal) => ({
  ...(await importOriginal<
    typeof import("../../app/providers/DemoModeProvider")
  >()),
  useDemoMode: () => ({ demoMode: false }),
}));
vi.mock("./api/useMyCommunities", () => ({
  useMyCommunities: () => mockMemberships.current,
  useMyCommunitiesResolving: () => false,
}));

describe("useTopLevelMemberships", () => {
  beforeEach(() => {
    mockMemberships.current = {
      "night-owls": { role: "member", joinedAt: "", kind: "community" },
      "night-owls-chat": {
        role: "member",
        joinedAt: "",
        kind: "community",
        parentSlug: "night-owls",
      },
      "sapphic-readers": { role: "owner", joinedAt: "", kind: "book_club" },
      "old-backend-row": { role: "member", joinedAt: "" },
    };
  });

  it("splits book club memberships out", () => {
    const { result } = renderHook(() => useTopLevelMemberships());
    expect(Object.keys(result.current.bookClubMemberships)).toEqual([
      "sapphic-readers",
    ]);
    expect(Object.keys(result.current.memberships)).toEqual([
      "night-owls",
      "old-backend-row",
    ]);
  });

  it("keeps every roster in allMemberships", () => {
    const { result } = renderHook(() => useTopLevelMemberships());
    expect(Object.keys(result.current.allMemberships)).toEqual([
      "night-owls",
      "night-owls-chat",
      "sapphic-readers",
      "old-backend-row",
    ]);
  });
});
