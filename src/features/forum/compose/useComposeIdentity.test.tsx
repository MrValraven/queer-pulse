import { act, renderHook } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import type { MemberRole } from "../../auth/api/auth.api";
import { useTeamRole } from "../../admin/adminRole";
import { useComposeIdentity } from "./useComposeIdentity";

interface IdentitySourceMocks {
  isDemo: boolean;
  authRole: MemberRole | null;
}

const mocks: IdentitySourceMocks = vi.hoisted(() => ({
  isDemo: false,
  authRole: null,
}));

vi.mock("../../../app/providers/DemoModeProvider", () => ({
  useDemoMode: () => ({ demoMode: mocks.isDemo }),
}));
vi.mock("../../../app/providers/authContext", () => ({
  useAuth: () => ({ user: null, role: mocks.authRole }),
}));

afterEach(() => {
  mocks.isDemo = false;
  mocks.authRole = null;
});

describe("useComposeIdentity official byline", () => {
  it("offers the official switch to a live admin only", () => {
    mocks.authRole = "moderator";
    const { result, rerender } = renderHook(() => useComposeIdentity());
    expect(result.current.canPostAsOfficial).toBe(false);

    mocks.authRole = "admin";
    rerender();
    expect(result.current.canPostAsOfficial).toBe(true);
  });

  it("follows the demo role switcher", () => {
    mocks.isDemo = true;
    mocks.authRole = "member";
    const { result } = renderHook(() => ({
      identity: useComposeIdentity(),
      teamRole: useTeamRole(),
    }));

    act(() => result.current.teamRole.setRole("admin"));
    expect(result.current.identity.canPostAsOfficial).toBe(true);

    act(() => result.current.teamRole.setRole("moderator"));
    expect(result.current.identity.canPostAsOfficial).toBe(false);

    act(() => result.current.teamRole.setRole("member"));
    expect(result.current.identity.canPostAsOfficial).toBe(false);

    // Leave the module-level switcher on its demo default for later files.
    act(() => result.current.teamRole.setRole("admin"));
  });
});
