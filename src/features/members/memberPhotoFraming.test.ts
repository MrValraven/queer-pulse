import { describe, expect, it } from "vitest";
import {
  isSamePortraitFraming,
  portraitFramingForSave,
  portraitFramingStyle,
  resolvePortraitFraming,
} from "./memberPhotoFraming";

describe("memberPhotoFraming", () => {
  it("starts an unframed portrait where the card always placed it", () => {
    expect(resolvePortraitFraming(null)).toEqual({
      focusX: 0.5,
      focusY: 0.3,
      zoom: 1,
    });
    expect(resolvePortraitFraming(undefined)).toEqual({
      focusX: 0.5,
      focusY: 0.3,
      zoom: 1,
    });
  });

  it("clamps a stored framing into range", () => {
    expect(resolvePortraitFraming({ focusX: -1, focusY: 2, zoom: 9 })).toEqual({
      focusX: 0,
      focusY: 1,
      zoom: 3,
    });
  });

  it("leaves the CSS fallback in charge without framing", () => {
    expect(portraitFramingStyle(null)).toBeUndefined();
    expect(portraitFramingStyle(undefined)).toBeUndefined();
  });

  it("writes a framing as the three custom properties", () => {
    expect(
      portraitFramingStyle({ focusX: 0.25, focusY: 0.8, zoom: 1.5 }),
    ).toEqual({
      "--frame-x": "25%",
      "--frame-y": "80%",
      "--frame-zoom": "1.5",
    });
  });

  it("rounds and clamps for the save and keeps an explicit centre", () => {
    expect(
      portraitFramingForSave({ focusX: 0.123456, focusY: 2, zoom: 1.5 }),
    ).toEqual({ focusX: 0.1235, focusY: 1, zoom: 1.5 });
    expect(
      portraitFramingForSave({ focusX: 0.5, focusY: 0.5, zoom: 1 }),
    ).toEqual({ focusX: 0.5, focusY: 0.5, zoom: 1 });
  });

  it("compares two framings at the stored precision", () => {
    expect(
      isSamePortraitFraming(
        { focusX: 0.50001, focusY: 0.3, zoom: 1 },
        { focusX: 0.5, focusY: 0.3, zoom: 1 },
      ),
    ).toBe(true);
  });
});
