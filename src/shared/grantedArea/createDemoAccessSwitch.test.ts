import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { createDemoAccessSwitch } from "./createDemoAccessSwitch";

const STORAGE_KEY = "qp.demoFakeAccess.test";
const accessSwitch = createDemoAccessSwitch("fakeAccess", STORAGE_KEY);

beforeEach(() => {
  window.localStorage.removeItem(STORAGE_KEY);
});

afterEach(() => {
  window.history.replaceState(null, "", "/");
});

describe("createDemoAccessSwitch", () => {
  it("is on by default", () => {
    expect(accessSwitch.isAccessOff("")).toBe(false);
  });

  it("switches off with ?<param>=off and remembers it", () => {
    expect(accessSwitch.isAccessOff("?fakeAccess=off")).toBe(true);
    expect(window.localStorage.getItem(STORAGE_KEY)).toBe("off");
    expect(accessSwitch.isAccessOff("")).toBe(true);
  });

  it("switches back on with ?<param>=on and forgets it", () => {
    accessSwitch.isAccessOff("?fakeAccess=off");
    expect(accessSwitch.isAccessOff("?fakeAccess=on")).toBe(false);
    expect(window.localStorage.getItem(STORAGE_KEY)).toBeNull();
    expect(accessSwitch.isAccessOff("")).toBe(false);
  });

  it("ignores any other value and any other param", () => {
    expect(accessSwitch.isAccessOff("?fakeAccess=maybe")).toBe(false);
    expect(accessSwitch.isAccessOff("?otherAccess=off")).toBe(false);
  });

  it("reads the current URL when no search is given", () => {
    window.history.replaceState(null, "", "/somewhere?fakeAccess=off");
    expect(accessSwitch.isAccessOff()).toBe(true);
  });
});
