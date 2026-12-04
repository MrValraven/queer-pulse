import { beforeEach, describe, expect, it } from "vitest";
import {
  DEMO_CINEMA_ACCESS_STORAGE_KEY,
  isDemoCinemaAccessOff,
} from "./cinemaDemoAccessSwitch";

beforeEach(() => {
  window.localStorage.removeItem(DEMO_CINEMA_ACCESS_STORAGE_KEY);
});

describe("isDemoCinemaAccessOff", () => {
  it("remembers off and forgets it on on", () => {
    expect(isDemoCinemaAccessOff("?cinemaAccess=off")).toBe(true);
    expect(isDemoCinemaAccessOff("")).toBe(true);
    expect(isDemoCinemaAccessOff("?cinemaAccess=on")).toBe(false);
    expect(isDemoCinemaAccessOff("")).toBe(false);
  });
});
