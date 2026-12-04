import { describe, expect, it } from "vitest";
import {
  ADMIN_NAV_SECTIONS,
  visibleAdminNavSections,
} from "../shared/components/layout/adminNav.data";
import type { StaffRoleId } from "../features/admin/staffRoles.registry";
import { requiredRole } from "./authGate";
import { routes } from "./routeMap";

function navDestinations(options: {
  role: "member" | "moderator" | "admin";
  staffRoles: StaffRoleId[];
}): string[] {
  return visibleAdminNavSections(options).flatMap((section) =>
    section.items.map((item) => item.to),
  );
}

describe("Studio discovery console gate", () => {
  it("admits moderators at /admin/studio, as its controllers do", () => {
    expect(requiredRole(routes.adminStudio)).toBe("mod");
  });

  it("offers the nav item to staff and to the music manager grant", () => {
    const item = ADMIN_NAV_SECTIONS.flatMap((section) => section.items).find(
      (candidate) => candidate.to === routes.adminStudio,
    );
    expect(item?.labelKey).toBe("shared:adminNav.items.studio");
    expect(item?.capabilities).toEqual(["music_manager_producer"]);
    expect(item?.isAdminOnly).toBeUndefined();
  });

  it("keeps Studio discovery on a moderator's rail with no grant", () => {
    expect(navDestinations({ role: "moderator", staffRoles: [] })).toContain(
      routes.adminStudio,
    );
  });

  it("puts Studio discovery on a music manager's rail", () => {
    const destinations = navDestinations({
      role: "member",
      staffRoles: ["music_manager_producer"],
    });
    expect(destinations).toContain(routes.adminStudio);
    expect(destinations).toContain(routes.adminMusicEvents);
  });

  it("leaves Studio discovery off another grant holder's rail", () => {
    expect(
      navDestinations({
        role: "member",
        staffRoles: ["editorial"],
      }),
    ).not.toContain(routes.adminStudio);
  });
});
