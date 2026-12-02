import { renderHook } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { useIsNamedNetworkReadable } from "./useIsNamedNetworkReadable";

interface MemberProfileMockState {
  data: { member: null; limited: boolean } | undefined;
  requestedSlugs: (string | undefined)[];
}

const mockState = vi.hoisted((): MemberProfileMockState => ({
  data: undefined,
  requestedSlugs: [],
}));

vi.mock("./api/useMemberProfile", () => ({
  useMemberProfile: (slug: string | undefined) => {
    mockState.requestedSlugs.push(slug);
    return { data: mockState.data };
  },
}));

beforeEach(() => {
  mockState.data = undefined;
  mockState.requestedSlugs = [];
});

// SEC-138: the named voucher roster and the named mutuals follow the
// limited-card rule, so the hooks that request them ask this first.
describe("useIsNamedNetworkReadable", () => {
  it("lets the owner read their own network without a profile read", () => {
    const { result } = renderHook(() => useIsNamedNetworkReadable("sam", true));

    expect(result.current).toBe(true);
    expect(mockState.requestedSlugs).toEqual([undefined]);
  });

  it("holds a visitor back while the profile tier is still unknown", () => {
    const { result } = renderHook(() =>
      useIsNamedNetworkReadable("sam", false),
    );

    expect(result.current).toBe(false);
    expect(mockState.requestedSlugs).toEqual(["sam"]);
  });

  it("holds a visitor on the limited card back", () => {
    mockState.data = { member: null, limited: true };

    const { result } = renderHook(() =>
      useIsNamedNetworkReadable("sam", false),
    );

    expect(result.current).toBe(false);
  });

  it("lets a visitor who sees the full profile read the network", () => {
    mockState.data = { member: null, limited: false };

    const { result } = renderHook(() =>
      useIsNamedNetworkReadable("sam", false),
    );

    expect(result.current).toBe(true);
  });
});
