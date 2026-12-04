import { act, renderHook } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import type { MemberRole } from "./auth.api";
import { STAFF_ROLE_IDS } from "../../admin/staffRoles.registry";
import { useTeamRole } from "../../admin/adminRole";
import { logError } from "../../../shared/observability/logger";
import {
  splitStaffRoleGrants,
  staffRolesHeld,
  useMyStaffRoles,
} from "./useMyStaffRoles";

interface StaffRoleSourceMocks {
  isDemo: boolean;
  authRole: MemberRole | null;
  grantedStaffRoles: string[];
}

const mocks: StaffRoleSourceMocks = vi.hoisted(() => ({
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

vi.mock("../../../shared/observability/logger", () => ({
  logError: vi.fn(),
  logWarn: vi.fn(),
  logInfo: vi.fn(),
}));

afterEach(() => {
  vi.mocked(logError).mockClear();
  mocks.isDemo = false;
  mocks.authRole = null;
  mocks.grantedStaffRoles = [];
});

describe("staffRolesHeld", () => {
  it("gives an admin every staff role", () => {
    expect(staffRolesHeld({ role: "admin", grantedStaffRoles: [] })).toEqual([
      ...STAFF_ROLE_IDS,
    ]);
  });

  it("keeps only known grants for everyone else", () => {
    expect(
      staffRolesHeld({
        role: "moderator",
        grantedStaffRoles: ["vj_operator", "not_a_role"],
      }),
    ).toEqual(["vj_operator"]);
    expect(staffRolesHeld({ role: "member", grantedStaffRoles: null })).toEqual(
      [],
    );
  });
});

describe("splitStaffRoleGrants", () => {
  it("separates known grants from unknown ones", () => {
    expect(splitStaffRoleGrants(["vj_operator", "not_a_role"])).toEqual({
      knownStaffRoleIds: ["vj_operator"],
      unknownStaffRoleIds: ["not_a_role"],
    });
    expect(splitStaffRoleGrants(null)).toEqual({
      knownStaffRoleIds: [],
      unknownStaffRoleIds: [],
    });
  });
});

describe("useMyStaffRoles in live mode", () => {
  it("reports an unknown grant, naming the id and the cause", () => {
    mocks.authRole = "member";
    mocks.grantedStaffRoles = ["vj_operator", "role_from_a_newer_backend"];
    renderHook(() => useMyStaffRoles());
    expect(logError).toHaveBeenCalledTimes(1);
    const [firstCall] = vi.mocked(logError).mock.calls;
    const reportedError = firstCall?.[0];
    expect(reportedError).toBeInstanceOf(Error);
    const reportedMessage =
      reportedError instanceof Error ? reportedError.message : "";
    expect(reportedMessage).toContain("role_from_a_newer_backend");
    expect(reportedMessage).toContain("predates the backend");
  });

  it("reports the same unknown grant once across two mounts", () => {
    mocks.authRole = "member";
    mocks.grantedStaffRoles = ["role_seen_by_two_mounts"];
    renderHook(() => useMyStaffRoles());
    renderHook(() => useMyStaffRoles());
    expect(logError).toHaveBeenCalledTimes(1);
  });

  it("answers the account's own grants", () => {
    mocks.authRole = "member";
    mocks.grantedStaffRoles = ["magazine_writer"];
    const { result } = renderHook(() => useMyStaffRoles());
    expect(result.current).toEqual(["magazine_writer"]);
  });

  it("gives a live admin every staff role", () => {
    mocks.authRole = "admin";
    const { result } = renderHook(() => useMyStaffRoles());
    expect(result.current).toEqual([...STAFF_ROLE_IDS]);
  });
});

describe("useMyStaffRoles in the demo", () => {
  it("does not report unknown grants", () => {
    mocks.isDemo = true;
    mocks.authRole = "member";
    mocks.grantedStaffRoles = ["demo_fixture_unknown_role"];
    renderHook(() => useMyStaffRoles());
    expect(logError).not.toHaveBeenCalled();
  });

  it("follows the role switcher's simulated role", () => {
    mocks.isDemo = true;
    mocks.authRole = "member";
    const { result } = renderHook(() => ({
      staffRoles: useMyStaffRoles(),
      teamRole: useTeamRole(),
    }));

    act(() => result.current.teamRole.setRole("admin"));
    expect(result.current.staffRoles).toEqual([...STAFF_ROLE_IDS]);

    act(() => result.current.teamRole.setRole("moderator"));
    expect(result.current.staffRoles).toEqual([]);

    act(() => result.current.teamRole.setRole("member"));
    expect(result.current.staffRoles).toEqual([]);

    // Leave the module-level switcher on its demo default for later files.
    act(() => result.current.teamRole.setRole("admin"));
  });
});
