import { act, renderHook } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { routes } from "../../../app/routeMap";
import type { MemberRole } from "../../auth/api/auth.api";
import { useTeamRole } from "../adminRole";
import { STAFF_ROLE_IDS } from "../staffRoles.registry";
import { canViewerOpenRoute } from "./platformLogViewer";
import { usePlatformLogLinkAccess } from "./usePlatformLogLinkAccess";

interface LinkAccessMocks {
  isDemo: boolean;
  authRole: MemberRole | null;
  grantedStaffRoles: string[];
}

const mocks: LinkAccessMocks = vi.hoisted(() => ({
  isDemo: false,
  authRole: null,
  grantedStaffRoles: [],
}));

vi.mock("../../../app/providers/DemoModeProvider", () => ({
  useDemoMode: () => ({ demoMode: mocks.isDemo }),
}));
vi.mock("../../../app/providers/authContext", () => ({
  useAuth: () => ({
    role: mocks.authRole,
    staffRoles: mocks.grantedStaffRoles,
  }),
}));

afterEach(() => {
  mocks.isDemo = false;
  mocks.authRole = null;
  mocks.grantedStaffRoles = [];
});

describe("usePlatformLogLinkAccess", () => {
  it("answers a live moderator's own grants", () => {
    mocks.authRole = "moderator";
    mocks.grantedStaffRoles = ["directory_moderator"];
    const { result } = renderHook(() => usePlatformLogLinkAccess());
    expect(result.current).toEqual({
      role: "moderator",
      staffRoles: ["directory_moderator"],
    });
  });

  it("follows the demo role switcher the way the rail does", () => {
    mocks.isDemo = true;
    mocks.authRole = "member";
    const { result } = renderHook(() => ({
      access: usePlatformLogLinkAccess(),
      teamRole: useTeamRole(),
    }));

    act(() => result.current.teamRole.setRole("admin"));
    expect(result.current.access).toEqual({
      role: "admin",
      staffRoles: [...STAFF_ROLE_IDS],
    });

    act(() => result.current.teamRole.setRole("moderator"));
    expect(result.current.access).toEqual({
      role: "moderator",
      staffRoles: [],
    });
    // A moderator-tier screen the rail lists keeps its link.
    expect(
      canViewerOpenRoute(routes.adminVerifications, {
        ...result.current.access,
        memberId: null,
      }),
    ).toBe(true);

    // Leave the module-level switcher on its demo default for later files.
    act(() => result.current.teamRole.setRole("admin"));
  });
});
