import { act, renderHook } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import type { MemberRole } from "../../auth/api/auth.api";
import { useStaffCapabilities } from "./useStaffCapabilities";

interface RoleSourceMocks {
  isDemo: boolean;
  authRole: MemberRole | null;
}

const mocks: RoleSourceMocks = vi.hoisted(() => ({
  isDemo: false,
  authRole: null,
}));

vi.mock("../../../app/providers/DemoModeProvider", () => ({
  useDemoMode: () => ({ demoMode: mocks.isDemo }),
}));
vi.mock("../../../app/providers/authContext", () => ({
  useAuth: () => ({ role: mocks.authRole }),
}));

afterEach(() => {
  mocks.isDemo = false;
  mocks.authRole = null;
});

describe("useStaffCapabilities in live mode", () => {
  it("answers from the account's own role", () => {
    mocks.authRole = "moderator";
    const { result } = renderHook(() => useStaffCapabilities());
    expect(result.current.role).toBe("moderator");
    expect(result.current.canSwitch).toBe(false);
    expect(result.current.seesFullConsole).toBe(true);
    expect(result.current.canDeleteFilm).toBe(false);
    expect(result.current.seesMaintainerControls).toBe(false);
  });

  it("gives an admin every capability", () => {
    mocks.authRole = "admin";
    const { result } = renderHook(() => useStaffCapabilities());
    expect(result.current.canDeleteFilm).toBe(true);
    expect(result.current.canPublishGuide).toBe(true);
    expect(result.current.seesMaintainerControls).toBe(true);
  });

  it("opens nothing to a signed-out viewer", () => {
    const { result } = renderHook(() => useStaffCapabilities());
    expect(result.current.role).toBe("member");
    expect(result.current.seesFullConsole).toBe(false);
    expect(result.current.canOpenPlatformReportQueue).toBe(false);
  });
});

describe("useStaffCapabilities in the demo", () => {
  it("follows the switcher over the demo session's member role", () => {
    mocks.isDemo = true;
    mocks.authRole = "member";
    const { result } = renderHook(() => useStaffCapabilities());
    expect(result.current.canSwitch).toBe(true);

    act(() => result.current.setRole("admin"));
    expect(result.current.role).toBe("admin");
    expect(result.current.canPublishGuide).toBe(true);
    expect(result.current.canOpenPlatformReportQueue).toBe(true);

    act(() => result.current.setRole("moderator"));
    expect(result.current.canDeleteFilm).toBe(false);
    expect(result.current.seesFullConsole).toBe(true);

    act(() => result.current.setRole("member"));
    expect(result.current.seesFullConsole).toBe(false);
    // The way back out of the sandbox stays on whatever role is simulated.
    expect(result.current.seesMaintainerControls).toBe(true);

    act(() => result.current.setRole("admin"));
  });
});
