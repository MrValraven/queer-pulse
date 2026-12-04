import { renderHook } from "@testing-library/react";
import type { ReactNode } from "react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { TestProviders } from "../../../test/TestProviders";
import type { CommunitySource } from "./communitySource";
import { EMPTY } from "./source/detail";
import {
  CommunitySourceProvider,
  useCommunitySource,
} from "./useCommunitySource";

/**
 * The communities seam at its interface: which adapter the demo flag picks,
 * the capabilities each adapter declares, the demo snapshot's stable
 * reference, and an injected adapter winning over both.
 */

const demoFlag = vi.hoisted(() => ({ isDemoMode: true }));

vi.mock("../../../app/providers/DemoModeProvider", async (importOriginal) => ({
  ...(await importOriginal<
    typeof import("../../../app/providers/DemoModeProvider")
  >()),
  useDemoMode: () => ({
    demoMode: demoFlag.isDemoMode,
    available: false,
    setDemoMode: vi.fn(),
    toggle: vi.fn(),
  }),
}));

/** A slug the demo registry knows (`homepage/data/communities.ts`). */
const KNOWN_DEMO_SLUG = "queer-social";

describe("useCommunitySource", () => {
  beforeEach(() => {
    demoFlag.isDemoMode = true;
  });

  it("picks the demo adapter and its capabilities in demo", () => {
    const { result } = renderHook(() => useCommunitySource(), {
      wrapper: TestProviders,
    });
    expect(result.current.scope).toBe("demo");
    expect(result.current.capabilities).toEqual({
      isServerKept: false,
      hasInvitations: false,
      canWithdrawJoinRequest: false,
      hasServerSearch: false,
      hasSkeletonBeat: true,
      hasServerEventLanes: false,
      hasResourceShelfEditor: false,
      isGateComputedInBrowser: true,
      hasRegistryPeople: true,
      hasServerContentPermissions: false,
      isDiscussionBoardServerKept: false,
      hasFoundingInviteStep: true,
      isFoundingWizardForMockMember: true,
      hasHandleTakenProbe: false,
      isOwnerEditorOpenToModerators: true,
      hasDirectoryTierAndCount: true,
    });
  });

  it("picks the live adapter and its capabilities in live", () => {
    demoFlag.isDemoMode = false;
    const { result } = renderHook(() => useCommunitySource(), {
      wrapper: TestProviders,
    });
    expect(result.current.scope).toBe("live");
    expect(result.current.capabilities).toEqual({
      isServerKept: true,
      hasInvitations: true,
      canWithdrawJoinRequest: true,
      hasServerSearch: true,
      hasSkeletonBeat: false,
      hasServerEventLanes: true,
      hasResourceShelfEditor: true,
      isGateComputedInBrowser: false,
      hasRegistryPeople: false,
      hasServerContentPermissions: true,
      isDiscussionBoardServerKept: true,
      hasFoundingInviteStep: false,
      isFoundingWizardForMockMember: false,
      hasHandleTakenProbe: true,
      isOwnerEditorOpenToModerators: false,
      hasDirectoryTierAndCount: false,
    });
  });

  it("answers the same demo snapshot object on two calls", () => {
    const { result } = renderHook(() => useCommunitySource(), {
      wrapper: TestProviders,
    });
    const firstSnapshot = result.current.communitySnapshot(KNOWN_DEMO_SLUG);
    const secondSnapshot = result.current.communitySnapshot(KNOWN_DEMO_SLUG);
    expect(firstSnapshot).toBeDefined();
    expect(firstSnapshot?.notFound).toBe(false);
    expect(secondSnapshot).toBe(firstSnapshot);
  });

  it("answers an unknown slug in demo as not found", () => {
    const { result } = renderHook(() => useCommunitySource(), {
      wrapper: TestProviders,
    });
    const snapshot = result.current.communitySnapshot("nobody-founded-this");
    expect(snapshot?.notFound).toBe(true);
  });

  it("has no snapshot in live, so the read fetches", () => {
    demoFlag.isDemoMode = false;
    const { result } = renderHook(() => useCommunitySource(), {
      wrapper: TestProviders,
    });
    expect(result.current.communitySnapshot(KNOWN_DEMO_SLUG)).toBeUndefined();
  });

  it("lets an injected adapter win over the demo flag", () => {
    // The stub is the real live adapter with a few members swapped, so it
    // carries every port member and needs no cast.
    demoFlag.isDemoMode = false;
    const { result: liveResult } = renderHook(() => useCommunitySource(), {
      wrapper: TestProviders,
    });
    demoFlag.isDemoMode = true;
    const stubSource: CommunitySource = {
      ...liveResult.current,
      scope: "live",
      capabilities: {
        isServerKept: true,
        hasInvitations: false,
        canWithdrawJoinRequest: false,
        hasServerSearch: false,
        hasSkeletonBeat: false,
        hasServerEventLanes: false,
        hasResourceShelfEditor: false,
        isGateComputedInBrowser: false,
        hasRegistryPeople: false,
        hasServerContentPermissions: true,
        isDiscussionBoardServerKept: true,
        hasFoundingInviteStep: false,
        isFoundingWizardForMockMember: false,
        hasHandleTakenProbe: true,
        isOwnerEditorOpenToModerators: false,
        hasDirectoryTierAndCount: false,
      },
      readCommunity: () => Promise.resolve({ ...EMPTY, notFound: true }),
      communitySnapshot: () => undefined,
      joinCommunity: () => Promise.resolve(null),
    };
    const wrapper = ({ children }: { children: ReactNode }) => (
      <TestProviders>
        <CommunitySourceProvider source={stubSource}>
          {children}
        </CommunitySourceProvider>
      </TestProviders>
    );
    const { result } = renderHook(() => useCommunitySource(), { wrapper });
    expect(result.current).toBe(stubSource);
  });
});
