import { describe, expect, it } from "vitest";
import {
  createVjStageState,
  type VjTempo,
  vjBeatPositionAt,
  writeVjBeatPositionAt,
} from "./vj";

/** 120 BPM gives a 500 ms beat and a 2000 ms bar. */
function tempoAt(overrides: Partial<VjTempo> = {}): VjTempo {
  return {
    ...createVjStageState("epoch-1", 10_000).tempo,
    bpm: 120,
    ...overrides,
  };
}

// writeVjBeatPositionAt is a frontend frame loop helper in vj.client.ts, so
// its case stays here; every other tempo helper lives in the backend contract
// and is tested in queerpulse-backend/src/vj/vj.contract.spec.ts.
describe("vj tempo helpers", () => {
  it("writeVjBeatPositionAt fills the object it is given with vjBeatPositionAt's answer", () => {
    const out = { beatIndex: 9, barIndex: 9, beatInBar: 9, phase: 9 };
    for (const serverTime of [10_000 + 5 * 500 + 250, 10_000, 10_000 - 2750]) {
      const answer = writeVjBeatPositionAt(out, tempoAt(), serverTime);
      expect(answer).toBe(out);
      expect(out).toEqual(vjBeatPositionAt(tempoAt(), serverTime));
    }
  });
});
