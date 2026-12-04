import { describe, expect, it } from "vitest";
import {
  createVjStageState,
  VJ_LIMITS,
  type VjStageState,
} from "../../../shared/contracts/vj";
import { isVjStageStateV2 } from "./vjScreenRecordGuards";

const STAGE_EPOCH = "aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa";

function stateWithOverlayText(text: string): VjStageState {
  const state = createVjStageState(STAGE_EPOCH, 0);
  return { ...state, overlay: { ...state.overlay, text } };
}

describe("isVjStageStateV2 overlay text limit", () => {
  it("accepts a fresh stage state", () => {
    expect(isVjStageStateV2(createVjStageState(STAGE_EPOCH, 0))).toBe(true);
  });

  it("accepts overlay text at the limit", () => {
    const text = "a".repeat(VJ_LIMITS.overlayTextMax);
    expect(isVjStageStateV2(stateWithOverlayText(text))).toBe(true);
  });

  it("refuses overlay text one over the limit", () => {
    const text = "a".repeat(VJ_LIMITS.overlayTextMax + 1);
    expect(isVjStageStateV2(stateWithOverlayText(text))).toBe(false);
  });

  it("refuses overlay text with a control character, as the restore reader does", () => {
    expect(isVjStageStateV2(stateWithOverlayText("Hello\u0007"))).toBe(false);
    expect(isVjStageStateV2(stateWithOverlayText("Hello\u0000"))).toBe(false);
    expect(isVjStageStateV2(stateWithOverlayText("Hello"))).toBe(true);
  });

  it("counts code points and ignores surrounding whitespace, as the restore reader does", () => {
    // U+10400 is two UTF-16 units but one code point.
    const pairsAtLimit = "\u{10400}".repeat(VJ_LIMITS.overlayTextMax);
    expect(isVjStageStateV2(stateWithOverlayText(pairsAtLimit))).toBe(true);
    expect(isVjStageStateV2(stateWithOverlayText(`  ${pairsAtLimit}  `))).toBe(
      true,
    );
    expect(isVjStageStateV2(stateWithOverlayText(`${pairsAtLimit}x`))).toBe(
      false,
    );
  });
});
