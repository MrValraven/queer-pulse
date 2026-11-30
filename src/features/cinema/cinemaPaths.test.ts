import { describe, expect, it } from "vitest";
import {
  adminCinemaFilmPath,
  adminCinemaPath,
  cinemaCollectionPath,
  cinemaCuratorPath,
  cinemaFilmPath,
  cinemaFilmWatchPath,
  cinemaFilmmakerPath,
  cinemaSubmitPath,
  isCinemaAdminTab,
  isCinemaGrantFreePath,
} from "./cinemaPaths";

describe("cinemaPaths", () => {
  it("encodes the film slug", () => {
    expect(cinemaFilmPath("a b")).toBe("/cinema/films/a%20b");
    expect(cinemaFilmWatchPath("salt-water")).toBe(
      "/cinema/films/salt-water/watch",
    );
  });
  it("builds collection, filmmaker and curator paths", () => {
    expect(cinemaCollectionPath("late shows")).toBe(
      "/cinema/collections/late%20shows",
    );
    expect(cinemaFilmmakerPath("ana")).toBe("/cinema/filmmakers/ana");
    expect(cinemaCuratorPath("rui")).toBe("/cinema/curators/rui");
  });
  it("preselects an open call on the submit path", () => {
    expect(cinemaSubmitPath("queer-docs-2027")).toBe(
      "/cinema/submit?call=queer-docs-2027",
    );
    expect(cinemaSubmitPath(null)).toBe("/cinema/submit");
  });
  it("leaves the default Films tab off the console path", () => {
    expect(adminCinemaPath("films")).toBe("/admin/cinema");
    expect(adminCinemaPath()).toBe("/admin/cinema");
    expect(adminCinemaPath("open-calls")).toBe("/admin/cinema?tab=open-calls");
  });
  it("builds the film editor path", () => {
    expect(adminCinemaFilmPath("abc-1")).toBe("/admin/cinema/films/abc-1");
  });
  it("treats only My credits as grant free", () => {
    expect(isCinemaGrantFreePath("/cinema/credits")).toBe(true);
    expect(isCinemaGrantFreePath("/cinema/credits/")).toBe(true);
    expect(isCinemaGrantFreePath("/cinema/submit/mine")).toBe(false);
  });
  it("recognises console tabs", () => {
    expect(isCinemaAdminTab("waiting")).toBe(true);
    expect(isCinemaAdminTab("ledger")).toBe(false);
    expect(isCinemaAdminTab(null)).toBe(false);
  });
});
