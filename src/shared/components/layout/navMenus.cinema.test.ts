import { describe, expect, it } from "vitest";
import { routes } from "../../../app/routeMap";
import { NAV_MENUS, filterMenus, isBeingBuiltLink } from "./navMenus";

describe("Cinema in the nav", () => {
  it("marks Cinema as being built for a live member without a grant", () => {
    expect(isBeingBuiltLink("/cinema/browse", false, false, false)).toBe(true);
  });

  it("drops the marker for a member with a Cinema grant", () => {
    expect(isBeingBuiltLink("/cinema", false, false, true)).toBe(false);
    expect(isBeingBuiltLink("/studio", false, false, true)).toBe(true);
  });

  it("never marks anything in demo", () => {
    expect(isBeingBuiltLink("/cinema", true)).toBe(false);
  });

  it("keeps Cinema featured in the menus for a granted member", () => {
    const menus = filterMenus(NAV_MENUS, () => true, false, false, true);
    const cinemaLink = menus
      .flatMap((menu) => menu.columns.flatMap((column) => column.links))
      .find((link) => link.href === routes.cinema);
    expect(cinemaLink?.isBeingBuilt).toBeUndefined();
  });
});
