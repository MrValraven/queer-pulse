import { render, renderHook, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { STAFF_ROLE_IDS } from "../../../features/admin/staffRoles.registry";
import { RoleLinks } from "./accountMenuShared";
import { useHasRoleLinks } from "./useHasRoleLinks";

interface RoleLinksTestMocks {
  staffRoles: string[];
}

const mocks: RoleLinksTestMocks = vi.hoisted(() => ({ staffRoles: [] }));

vi.mock("../../../features/auth/api/useMyStaffRoles", () => ({
  useMyStaffRoles: () => mocks.staffRoles,
  useHasStaffRole: (staffRole: string) => mocks.staffRoles.includes(staffRole),
}));
vi.mock("../../../app/providers/DemoModeProvider", () => ({
  useDemoMode: () => ({ demoMode: false }),
}));
vi.mock("../../../features/communities/api/useMyCommunities", () => ({
  useMyCommunities: () => ({}),
}));
vi.mock("../../i18n/useTranslation", () => ({
  useTranslation: () => ({ t: (key: string) => key, language: "en" }),
}));

function readHasRoleLinks(role: "admin" | "moderator" | "member"): boolean {
  return renderHook(() => useHasRoleLinks(role)).result.current;
}

function renderMemberRoleLinks() {
  const memberRole = "member" as const;
  return render(
    <MemoryRouter>
      <RoleLinks role={memberRole} onNavigate={() => undefined} />
    </MemoryRouter>,
  );
}

describe("useHasRoleLinks", () => {
  beforeEach(() => {
    mocks.staffRoles = [];
  });

  it("opens the staff block for a member holding only magazine_editor", () => {
    mocks.staffRoles = ["magazine_editor"];
    expect(readHasRoleLinks("member")).toBe(true);
  });

  it("opens the staff block for a member holding only magazine_writer", () => {
    mocks.staffRoles = ["magazine_writer"];
    expect(readHasRoleLinks("member")).toBe(true);
  });

  it("keeps the staff block closed for a member with no grants", () => {
    expect(readHasRoleLinks("member")).toBe(false);
  });

  it("opens the staff block for a moderator and an admin", () => {
    expect(readHasRoleLinks("moderator")).toBe(true);
    expect(readHasRoleLinks("admin")).toBe(true);
  });

  describe("agrees with the links RoleLinks renders for a member", () => {
    it.each(STAFF_ROLE_IDS)(
      "holding only the %s grant",
      (staffRoleId: string) => {
        mocks.staffRoles = [staffRoleId];
        const isBlockOpen = readHasRoleLinks("member");
        renderMemberRoleLinks();
        const hasRenderedLink = screen.queryAllByRole("link").length > 0;
        expect(isBlockOpen).toBe(hasRenderedLink);
      },
    );
  });
});
