import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import {
  CINEMA_CAPTION_PREFERENCE_KEY,
  readCinemaCaptionPreference,
  writeCinemaCaptionPreference,
} from "./cinemaCaptionPreference";

describe("cinemaCaptionPreference", () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  afterEach(() => {
    vi.restoreAllMocks();
    window.localStorage.clear();
  });

  it("reads back the language it wrote", () => {
    writeCinemaCaptionPreference("pt");
    expect(window.localStorage.getItem(CINEMA_CAPTION_PREFERENCE_KEY)).toBe(
      "pt",
    );
    expect(readCinemaCaptionPreference()).toBe("pt");
  });

  it("reads back off", () => {
    writeCinemaCaptionPreference("off");
    expect(readCinemaCaptionPreference()).toBe("off");
  });

  it("reads null when storage is empty", () => {
    expect(readCinemaCaptionPreference()).toBeNull();
  });

  it("reads null when the stored value is not a language", () => {
    window.localStorage.setItem(CINEMA_CAPTION_PREFERENCE_KEY, "{broken");
    expect(readCinemaCaptionPreference()).toBeNull();
  });

  it("reads null when storage throws on get", () => {
    vi.spyOn(Storage.prototype, "getItem").mockImplementation(() => {
      throw new Error("Storage is blocked");
    });
    expect(readCinemaCaptionPreference()).toBeNull();
  });
});
