import { describe, expect, it } from "vitest";
import { elevatingCapabilities, isGatedPath, requiredRole } from "./authGate";
import { routes } from "./routeMap";

describe("Cinema auth gate", () => {
  it("keeps the teaser public", () => {
    expect(isGatedPath("/cinema")).toBe(false);
  });

  it("gates every other Cinema page", () => {
    for (const path of [
      "/cinema/browse",
      "/cinema/films/salt-water",
      "/cinema/films/salt-water/watch",
      "/cinema/credits",
      "/cinema/submit/mine",
    ]) {
      expect(isGatedPath(path)).toBe(true);
    }
  });

  it("lets the editorial grant open the console", () => {
    expect(elevatingCapabilities(routes.adminCinema)).toEqual(["editorial"]);
    expect(elevatingCapabilities("/admin/cinema/films/abc")).toEqual([
      "editorial",
    ]);
  });

  it("admits moderators to the console", () => {
    expect(requiredRole(routes.adminCinema)).toBe("mod");
    expect(requiredRole("/admin/cinema/films/abc")).toBe("mod");
  });
});
