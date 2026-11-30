import { describe, expect, it } from "vitest";
import { placeStudioMenu, placeStudioSubmenu } from "./studioMenuPlacement";

const NO_INSETS = { top: 0, right: 0, bottom: 0, left: 0 };
/** 812 tall, less the 8px gap kept from each edge. */
const PHONE = { viewportWidth: 375, viewportHeight: 812, insets: NO_INSETS };
const TOP_LIMIT = 8;
const BOTTOM_LIMIT = 804;
/** A trigger in the middle of the screen, about y 420. */
const TRIGGER = { top: 400, bottom: 440, left: 300, right: 340 };

function placeTriggerMenu(
  menuHeight: number,
  lockedIsFlippedUp: boolean | null,
) {
  return placeStudioMenu({
    anchor: TRIGGER,
    menuWidth: 250,
    menuHeight,
    placement: "bottom-end",
    pointSource: null,
    isRtl: false,
    lockedIsFlippedUp,
    ...PHONE,
  });
}

describe("placeStudioMenu side lock", () => {
  it("opens below a mid-screen trigger and flips a taller list above when unlocked", () => {
    expect(placeTriggerMenu(203, null).isFlippedUp).toBe(false);
    expect(placeTriggerMenu(500, null).isFlippedUp).toBe(true);
  });

  it("keeps a swapped list below and slides it up only as far as it needs", () => {
    const placed = placeTriggerMenu(500, false);
    expect(placed.isFlippedUp).toBe(false);
    expect(placed.top).toBe(BOTTOM_LIMIT - 500);
    expect(placed.maxHeight).toBe(BOTTOM_LIMIT - TOP_LIMIT);
  });

  it("keeps a list that fits below at the trigger", () => {
    const placed = placeTriggerMenu(300, false);
    expect(placed.isFlippedUp).toBe(false);
    expect(placed.top).toBe(TRIGGER.bottom + 6);
  });

  it("keeps a swapped list above, sliding down past the trigger only as needed", () => {
    const placed = placeTriggerMenu(600, true);
    expect(placed.isFlippedUp).toBe(true);
    expect(placed.top).toBe(TOP_LIMIT);
  });

  it("flips a locked side once it has less than three rows of room", () => {
    const placed = placeStudioMenu({
      anchor: { top: 720, bottom: 760, left: 300, right: 340 },
      menuWidth: 250,
      menuHeight: 300,
      placement: "bottom-end",
      pointSource: null,
      isRtl: false,
      lockedIsFlippedUp: false,
      ...PHONE,
    });
    expect(placed.isFlippedUp).toBe(true);
  });
});

describe("placeStudioSubmenu", () => {
  const desktop = {
    viewportWidth: 1280,
    viewportHeight: 720,
    insets: NO_INSETS,
  };

  it("shifts up near the bottom edge with no flip", () => {
    const row = { top: 600, bottom: 644 };
    const placed = placeStudioSubmenu({
      row,
      parent: { left: 900, right: 1140 },
      menuWidth: 240,
      menuHeight: 330,
      rowInset: 7,
      isRtl: false,
      ...desktop,
    });
    expect(placed.isFlippedUp).toBe(false);
    // Shifted just enough to fit: its bottom sits on the bottom limit.
    expect(placed.top).toBe(712 - 330);
    expect(placed.transformOrigin).toBe("right top");
  });

  it("lines its first row up with the opener when there is room", () => {
    const placed = placeStudioSubmenu({
      row: { top: 200, bottom: 244 },
      parent: { left: 300, right: 540 },
      menuWidth: 240,
      menuHeight: 330,
      rowInset: 7,
      isRtl: false,
      ...desktop,
    });
    expect(placed.top).toBe(193);
    expect(placed.left).toBe(536);
  });
});
