// Pins what the demo stage answers today for the two rule families that will
// move to generated copies of the backend files: quantize (where a change
// lands in time and what it stamps) and restore (what a screen's saved state
// seeds). Everything goes through the stage's public interface,
// createVjDemoStage and reduceVjDemoStage, so the pins hold whichever module
// computes the answer.

import { describe, expect, it } from "vitest";
import {
  VJ_CONTRACT_VERSION,
  VJ_LIMITS,
  canonicalVjStageState,
  createVjSetlistPlayback,
  type VjSetlistRead,
  type VjSetlistReadPosition,
  type VjStageFrame,
} from "../../../shared/contracts/vj";
import type { VjDemoLibraryLookup } from "./vjDemoCommandKit";
import type { VjDemoSetlistLoopingWrite } from "./vjDemoSceneCommands";
import {
  createVjDemoStage,
  reduceVjDemoStage,
  type VjDemoStage,
  type VjDemoStageEvent,
  type VjDemoStageResult,
} from "./vjDemoStage";

const STAGE_EPOCH = "33333333-3333-4333-8333-333333333333";
const OLD_STAGE_EPOCH = "99999999-9999-4999-8999-999999999999";
const CLIENT_ID = "11111111-1111-4111-8111-111111111111";
const SCREEN_ID = "22222222-2222-4222-8222-22222222222a";
const PACK_ID = "44444444-4444-4444-8444-444444444444";
const EVENT_ID = "55555555-5555-4555-8555-555555555555";
const CLIP_GRID = "00000000-0000-4000-8000-0000000000c1";
const CLIP_HAZE = "00000000-0000-4000-8000-0000000000c2";
const MIX_CLIP_ID = "00000000-0000-4000-8000-0000000000c3";
const EXCLUDED_CLIP_ID = "66666666-6666-4666-8666-666666666666";
const OUTSIDE_CLIP_ID = "88888888-8888-4888-8888-888888888888";
const SETLIST_ID = "77777777-7777-4777-8777-777777777777";
const ITEM_IDS = [
  "c0000000-0000-4000-8000-0000000000a1",
  "c0000000-0000-4000-8000-0000000000a2",
  "c0000000-0000-4000-8000-0000000000a3",
  "c0000000-0000-4000-8000-0000000000a4",
];
const ITEM_CLIP_IDS = [CLIP_GRID, CLIP_HAZE, CLIP_GRID, CLIP_HAZE];
const STEP_MS = 8_000;
const RESTORE_NOW = 1_800_000_000_000;
const HOUR_MS = 3_600_000;

/** A Loop write that always lands. */
const NO_LOOPING_WRITE: VjDemoSetlistLoopingWrite = () => null;

/** What the pin library knows; anything left out is not found. */
interface PinLibraryParts {
  packs?: ReadonlyMap<string, { eventId: string | null }>;
  clipIds?: readonly string[];
  packClipIds?: readonly string[];
  isSetlistKnown?: boolean;
  isSetlistLooping?: boolean;
}

/** SETLIST_ID read as the demo store answers it, every step a clip step. */
function readPinSetlist(
  parts: PinLibraryParts,
  setlistId: string,
  position: VjSetlistReadPosition,
): VjSetlistRead | null {
  if (setlistId !== SETLIST_ID || parts.isSetlistKnown !== true) return null;
  const stepIndex =
    position.kind === "index" && position.index < ITEM_IDS.length
      ? position.index
      : null;
  const itemId = stepIndex === null ? undefined : ITEM_IDS[stepIndex];
  const clipId = stepIndex === null ? undefined : ITEM_CLIP_IDS[stepIndex];
  const duration = { kind: "seconds", value: STEP_MS / 1000 } as const;
  return {
    setlistId,
    isLooping: parts.isSetlistLooping ?? false,
    stepDuration: duration,
    itemIds: ITEM_IDS,
    step:
      itemId === undefined || clipId === undefined || stepIndex === null
        ? null
        : { kind: "clip", itemId, index: stepIndex, clipId, duration },
  };
}

function pinLibrary(parts: PinLibraryParts = {}): VjDemoLibraryLookup {
  const packs = parts.packs ?? new Map<string, { eventId: string | null }>();
  const clipIds = new Set(parts.clipIds ?? []);
  const packClipIds = new Set(parts.packClipIds ?? []);
  return {
    hasPack: (packId) => packs.has(packId),
    hasClip: (clipId) => clipIds.has(clipId),
    isClipInPack: (packId, clipId) =>
      packs.has(packId) && packClipIds.has(clipId),
    readPackForStage: (packId) => packs.get(packId) ?? null,
    existingClipIds: (wantedIds) =>
      new Set(wantedIds.filter((clipId) => clipIds.has(clipId))),
    clipIdsInPack: (packId, wantedIds) =>
      packs.has(packId)
        ? new Set(wantedIds.filter((clipId) => packClipIds.has(clipId)))
        : new Set<string>(),
    readPackClipForAdvance: () => null,
    readSceneLook: () => null,
    readSetlist: (setlistId, position) =>
      readPinSetlist(parts, setlistId, position),
    readSetlistFollow: (setlistId) => {
      const read = readPinSetlist(parts, setlistId, { kind: "count" });
      return read === null
        ? null
        : { itemIds: read.itemIds, isLooping: read.isLooping };
    },
  };
}

/** Every clip the quantize pins name, plus the playing set list. */
const QUANTIZE_LIBRARY = pinLibrary({
  clipIds: [CLIP_GRID, CLIP_HAZE],
  isSetlistKnown: true,
});

/** A library where every id fullRestore names is found. */
const ALL_FOUND_LIBRARY = pinLibrary({
  packs: new Map([[PACK_ID, { eventId: EVENT_ID }]]),
  clipIds: [CLIP_GRID, MIX_CLIP_ID],
  packClipIds: [EXCLUDED_CLIP_ID],
  isSetlistKnown: true,
  isSetlistLooping: true,
});

function runEvent(
  stage: VjDemoStage,
  event: VjDemoStageEvent,
  now: number,
  library: VjDemoLibraryLookup = QUANTIZE_LIBRARY,
): VjDemoStageResult {
  return reduceVjDemoStage(stage, event, {
    now,
    library,
    writeSetlistLooping: NO_LOOPING_WRITE,
  });
}

function attachRemote(
  stage: VjDemoStage,
  tabId: string,
  now: number,
): VjDemoStageResult {
  return runEvent(
    stage,
    {
      kind: "attach",
      tabId,
      payload: { role: "remote", contractVersion: VJ_CONTRACT_VERSION },
    },
    now,
  );
}

let commandSequence = 0;

/** A stamped command from the remote tab, each with the next sequence. */
function sendCommand(
  stage: VjDemoStage,
  name: string,
  payload: Record<string, unknown>,
  now: number,
): VjDemoStageResult {
  commandSequence += 1;
  return runEvent(
    stage,
    {
      kind: "frame",
      tabId: "remote-tab",
      name,
      payload: { ...payload, clientId: CLIENT_ID, commandSequence },
    },
    now,
  );
}

function stageFrameOf(result: VjDemoStageResult): VjStageFrame | null {
  const frame = result.outgoing.find(
    (outgoing) => outgoing.name === "stage:state",
  );
  return (frame?.payload ?? null) as VjStageFrame | null;
}

/** A fresh stage made at 0 with the remote attached at 1 000. */
function remoteStage(): VjDemoStage {
  return attachRemote(createVjDemoStage(STAGE_EPOCH, 0), "remote-tab", 1_000)
    .stage;
}

/** The remote stage on a 120 bpm grid from 0 (a beat is 500 ms). */
function beatGridStage(): VjDemoStage {
  return sendCommand(
    remoteStage(),
    "stage:setTempo",
    { bpm: 120, downbeatAt: 0, quantize: "beat" },
    1_000,
  ).stage;
}

describe("demo rulebook pin: applyAt and pendingApplyAt", () => {
  it("quantize off lands a source change at once and stamps liveSince now", () => {
    const result = sendCommand(
      remoteStage(),
      "stage:goClip",
      { clipId: CLIP_GRID },
      1_000,
    );
    expect(result.ack).toEqual({
      ok: true,
      serverNow: 1_000,
      revision: 1,
      isNoop: false,
      applyAt: null,
    });
    expect(result.stage.pendingApplyAt).toBeNull();
    expect(result.stage.state.liveSince).toBe(1_000);
    expect(stageFrameOf(result)).toMatchObject({
      cause: "command",
      sourceClientId: CLIENT_ID,
      applyAt: null,
    });
  });

  it("quantize beat lands a source change on the first beat at least 150 ms ahead", () => {
    const tempoStage = beatGridStage();
    expect(tempoStage.state.tempo).toEqual({
      bpm: 120,
      downbeatAt: 0,
      quantize: "beat",
      source: "manual",
    });
    expect(tempoStage.pendingApplyAt).toBeNull();
    const result = sendCommand(
      tempoStage,
      "stage:goClip",
      { clipId: CLIP_GRID },
      1_000,
    );
    // 1 000 plus the 150 ms lead is 1 150; the next 500 ms beat is 1 500.
    expect(result.ack).toMatchObject({ revision: 2, applyAt: 1_500 });
    expect(result.stage.pendingApplyAt).toBe(1_500);
    expect(result.stage.state.liveSince).toBe(1_500);
    expect(result.stage.state.updatedAt).toBe(1_000);
    expect(stageFrameOf(result)).toMatchObject({ applyAt: 1_500 });
  });

  it("an unquantized change waits for the pending applyAt and stamps the strobe start there", () => {
    const pending = sendCommand(
      beatGridStage(),
      "stage:goClip",
      { clipId: CLIP_GRID },
      1_000,
    ).stage;
    const strobe = sendCommand(
      pending,
      "stage:setStrobe",
      { isStrobing: true },
      1_100,
    );
    expect(strobe.ack).toMatchObject({ revision: 3, applyAt: 1_500 });
    expect(strobe.stage.pendingApplyAt).toBe(1_500);
    expect(strobe.stage.state.effects.strobeStartedAt).toBe(1_500);
    expect(strobe.stage.state.liveSince).toBe(1_500);
  });

  it("a noop answers applyAt null and keeps the pending applyAt", () => {
    const pending = sendCommand(
      beatGridStage(),
      "stage:goClip",
      { clipId: CLIP_GRID },
      1_000,
    ).stage;
    const noop = sendCommand(
      pending,
      "stage:setStrobe",
      { isStrobing: false },
      1_100,
    );
    expect(noop.ack).toEqual({
      ok: true,
      serverNow: 1_100,
      revision: 2,
      isNoop: true,
      applyAt: null,
    });
    expect(noop.outgoing).toEqual([]);
    expect(noop.stage.pendingApplyAt).toBe(1_500);
  });

  it("strobe_timeout lands at once over a pending change and clears pendingApplyAt", () => {
    const pending = sendCommand(
      beatGridStage(),
      "stage:goClip",
      { clipId: CLIP_GRID },
      1_000,
    ).stage;
    const strobing = sendCommand(
      pending,
      "stage:setStrobe",
      { isStrobing: true },
      1_100,
    ).stage;
    const timedOut = runEvent(strobing, { kind: "strobeTimeout" }, 1_200);
    expect(stageFrameOf(timedOut)).toMatchObject({
      cause: "strobe_timeout",
      sourceClientId: null,
      applyAt: null,
    });
    expect(timedOut.ack).toBeNull();
    expect(timedOut.stage.pendingApplyAt).toBeNull();
    expect(timedOut.stage.state.revision).toBe(4);
    expect(timedOut.stage.state.effects).toMatchObject({
      isStrobing: false,
      strobeStartedAt: null,
    });
    expect(timedOut.stage.state.liveClipId).toBe(CLIP_GRID);
  });

  it("an immediate strobe stop lands at once over a pending change", () => {
    const pending = sendCommand(
      beatGridStage(),
      "stage:goClip",
      { clipId: CLIP_GRID },
      1_000,
    ).stage;
    const strobing = sendCommand(
      pending,
      "stage:setStrobe",
      { isStrobing: true },
      1_100,
    ).stage;
    const stopped = sendCommand(
      strobing,
      "stage:setStrobe",
      { isStrobing: false, isImmediate: true },
      1_200,
    );
    expect(stopped.ack).toMatchObject({ isNoop: false, applyAt: null });
    expect(stopped.stage.pendingApplyAt).toBeNull();
    expect(stopped.stage.state.effects.strobeStartedAt).toBeNull();
  });
});

describe("demo rulebook pin: overlay hideAt and the attach applyAt", () => {
  it("stamps overlay.hideAt from now with quantize off", () => {
    const result = sendCommand(
      remoteStage(),
      "stage:setOverlay",
      { text: "Hello", isVisible: true, hideAfterMs: 5_000 },
      1_000,
    );
    expect(result.ack).toMatchObject({ applyAt: null });
    expect(result.stage.state.overlay).toMatchObject({
      text: "Hello",
      isVisible: true,
      hideAt: 6_000,
    });
  });

  it("stamps overlay.hideAt from the beat the reveal lands on with quantize on", () => {
    const result = sendCommand(
      beatGridStage(),
      "stage:setOverlay",
      { text: "Hello", isVisible: true, hideAfterMs: 5_000 },
      1_000,
    );
    expect(result.ack).toMatchObject({ applyAt: 1_500 });
    expect(result.stage.state.overlay.hideAt).toBe(6_500);
  });

  it("an attach while a change is pending carries its applyAt, and none after it", () => {
    const pending = sendCommand(
      beatGridStage(),
      "stage:goClip",
      { clipId: CLIP_GRID },
      1_000,
    ).stage;
    const early = attachRemote(pending, "late-remote", 1_200);
    expect(stageFrameOf(early)).toMatchObject({
      cause: "attach",
      sourceClientId: null,
      applyAt: 1_500,
    });
    const onTime = attachRemote(pending, "late-remote", 1_500);
    expect(stageFrameOf(onTime)).toMatchObject({
      cause: "attach",
      applyAt: null,
    });
  });
});

/** A remote attached and the set list playing from step 1 at 10 000 with
 *  quantize off, so step 1 ends at 18 000. */
function playingStage(): VjDemoStage {
  return sendCommand(
    remoteStage(),
    "stage:setlistSelect",
    { setlistId: SETLIST_ID, index: null, isPlaying: true },
    10_000,
  ).stage;
}

describe("demo rulebook pin: the step timer lands by scheduledAt", () => {
  it("quantize off lands the advance at the step end", () => {
    const playing = playingStage();
    expect(playing.state.setlistPlayback).toMatchObject({
      status: "playing",
      stepStartedAt: 10_000,
      stepEndsAt: 18_000,
    });
    const advanced = runEvent(playing, { kind: "setlistTimer" }, 17_700);
    expect(stageFrameOf(advanced)).toMatchObject({
      cause: "setlist",
      applyAt: 18_000,
    });
    expect(advanced.stage.pendingApplyAt).toBe(18_000);
    expect(advanced.stage.state.liveClipId).toBe(CLIP_HAZE);
    expect(advanced.stage.state.liveSince).toBe(18_000);
    expect(advanced.stage.state.setlistPlayback).toMatchObject({
      itemId: ITEM_IDS[1],
      stepStartedAt: 18_000,
      stepEndsAt: 26_000,
    });
  });

  it("quantize bar lands the advance on the first bar at or after the step end", () => {
    const barGrid = sendCommand(
      playingStage(),
      "stage:setTempo",
      { bpm: 120, downbeatAt: 10_500, quantize: "bar" },
      10_000,
    );
    expect(barGrid.ack).toMatchObject({ isNoop: false, applyAt: null });
    expect(barGrid.stage.state.setlistPlayback.stepEndsAt).toBe(18_000);
    const advanced = runEvent(barGrid.stage, { kind: "setlistTimer" }, 17_700);
    // Bars fall every 2 000 ms from 10 500, so the first one at or after
    // 17 998 (the step end less its 2 ms slack) is 18 500.
    expect(stageFrameOf(advanced)).toMatchObject({
      cause: "setlist",
      applyAt: 18_500,
    });
    expect(advanced.stage.state.setlistPlayback).toMatchObject({
      stepStartedAt: 18_500,
      stepEndsAt: 26_500,
    });
    expect(advanced.stage.state.liveSince).toBe(18_500);
  });
});

/** A screen attaching to a fresh stage at RESTORE_NOW with a saved state. */
function attachWithRestore(
  restoreState: unknown,
  library: VjDemoLibraryLookup,
): VjDemoStageResult {
  return runEvent(
    createVjDemoStage(STAGE_EPOCH, 0),
    {
      kind: "attach",
      tabId: "screen-tab",
      payload: {
        role: "screen",
        contractVersion: VJ_CONTRACT_VERSION,
        screenId: SCREEN_ID,
        restoreState,
      },
    },
    RESTORE_NOW,
    library,
  );
}

/** A v2 restore payload with every field at a non-default, valid value. */
function fullRestore(
  overrides: Record<string, unknown> = {},
): Record<string, unknown> {
  return {
    stageEpoch: OLD_STAGE_EPOCH,
    revision: 42,
    activePackId: PACK_ID,
    liveClipId: CLIP_GRID,
    liveGeneratorId: null,
    liveGeneratorVariant: null,
    transition: { mode: "fade", length: { unit: "beats", value: 4 } },
    overlay: {
      text: "  Doors at ten  ",
      style: "ticker",
      isVisible: true,
      position: "top",
      size: "xl",
      colorToken: "coral",
      hideAt: RESTORE_NOW + 60_000,
    },
    countdown: {
      isVisible: true,
      targetAt: RESTORE_NOW + HOUR_MS,
      label: "Doors",
    },
    logo: { isVisible: true, corner: "topLeft" },
    eventCard: { isVisible: true, kind: "nextEvent" },
    effects: {
      speed: 2,
      settings: {
        invert: { isOn: true, amount: 0.7, variant: "beat" },
        monochrome: { isOn: true, amount: 1, variant: null },
      },
      isStrobing: true,
      isBlackout: true,
      strobeStartedAt: RESTORE_NOW - 1_000,
    },
    mix: { clipId: MIX_CLIP_ID, amount: 0.456, blendMode: "screen" },
    tempo: {
      bpm: 127.46,
      downbeatAt: RESTORE_NOW - 90_000,
      quantize: "bar",
      source: "tap",
    },
    shuffle: {
      isOn: true,
      intervalKind: "beats",
      intervalValue: 16,
      source: "favorites",
      excludedClipIds: [OUTSIDE_CLIP_ID, EXCLUDED_CLIP_ID],
    },
    activeSetlistId: SETLIST_ID,
    setlistIndex: 2,
    setlistPlayback: {
      status: "paused",
      itemId: ITEM_IDS[2],
      isFlashConfirmed: true,
      stepStartedAt: null,
      stepEndsAt: null,
      stepDurationMs: STEP_MS,
      pausedRemainingMs: 3_000,
      isLooping: false,
    },
    ...overrides,
  };
}

describe("demo rulebook pin: restore of a saved v2 state", () => {
  it("restores every field, canonical, at revision 1", () => {
    const result = attachWithRestore(fullRestore(), ALL_FOUND_LIBRARY);
    expect(result.ack).toMatchObject({ ok: true, isRestored: true });
    expect(stageFrameOf(result)).toMatchObject({
      cause: "restore",
      applyAt: null,
    });
    expect(result.stage.pendingApplyAt).toBeNull();
    expect(result.stage.setlistItemIds).toEqual(ITEM_IDS);
    expect(result.stage.state).toEqual({
      stageEpoch: STAGE_EPOCH,
      revision: 1,
      clipSequence: 1,
      activePackId: PACK_ID,
      liveClipId: CLIP_GRID,
      liveGeneratorId: null,
      liveGeneratorVariant: null,
      liveSince: RESTORE_NOW,
      transition: { mode: "fade", length: { unit: "beats", value: 4 } },
      overlay: {
        text: "Doors at ten",
        style: "ticker",
        isVisible: true,
        position: "top",
        size: "xl",
        colorToken: "coral",
        hideAt: RESTORE_NOW + 60_000,
      },
      countdown: {
        isVisible: true,
        targetAt: RESTORE_NOW + HOUR_MS,
        label: "Doors",
      },
      logo: { isVisible: true, corner: "topLeft" },
      eventCard: { isVisible: true, kind: "nextEvent" },
      effects: {
        speed: 2,
        settings: {
          monochrome: { isOn: true, amount: 1, variant: null },
          invert: { isOn: true, amount: 0.7, variant: "beat" },
        },
        isStrobing: false,
        isBlackout: true,
        strobeStartedAt: null,
      },
      mix: { clipId: MIX_CLIP_ID, amount: 0.46, blendMode: "screen" },
      tempo: {
        bpm: 127.5,
        downbeatAt: RESTORE_NOW - 90_000,
        quantize: "bar",
        source: "tap",
      },
      shuffle: {
        isOn: true,
        intervalKind: "beats",
        intervalValue: 16,
        source: "favorites",
        excludedClipIds: [EXCLUDED_CLIP_ID],
      },
      recentClipIds: [CLIP_GRID],
      screenOverrides: {},
      activeSetlistId: SETLIST_ID,
      setlistIndex: 2,
      setlistPlayback: {
        status: "paused",
        itemId: ITEM_IDS[2],
        isFlashConfirmed: false,
        stepStartedAt: null,
        stepEndsAt: null,
        stepDurationMs: STEP_MS,
        pausedRemainingMs: 3_000,
        isLooping: true,
      },
      updatedAt: RESTORE_NOW,
    });
  });

  it("keeps excluded clip ids only inside the restored pack", () => {
    const withPack = attachWithRestore(fullRestore(), ALL_FOUND_LIBRARY);
    expect(withPack.stage.state.shuffle.excludedClipIds).toEqual([
      EXCLUDED_CLIP_ID,
    ]);
    const withoutPack = attachWithRestore(
      fullRestore({ activePackId: null }),
      ALL_FOUND_LIBRARY,
    );
    expect(withoutPack.stage.state.shuffle.excludedClipIds).toEqual([]);
  });

  it("answers a canonical state with uppercase ids lowercased", () => {
    const restored = attachWithRestore(
      fullRestore({
        activePackId: PACK_ID.toUpperCase(),
        liveClipId: CLIP_GRID.toUpperCase(),
      }),
      ALL_FOUND_LIBRARY,
    ).stage.state;
    expect(restored.activePackId).toBe(PACK_ID);
    expect(restored.liveClipId).toBe(CLIP_GRID);
    expect(restored).toEqual(canonicalVjStageState(restored));
  });

  it("restores only at revision 0", () => {
    const restored = attachWithRestore(fullRestore(), ALL_FOUND_LIBRARY).stage;
    const again = runEvent(
      restored,
      {
        kind: "attach",
        tabId: "second-screen-tab",
        payload: {
          role: "screen",
          contractVersion: VJ_CONTRACT_VERSION,
          screenId: "22222222-2222-4222-8222-22222222222b",
          restoreState: fullRestore({ liveClipId: MIX_CLIP_ID }),
        },
      },
      RESTORE_NOW + 1_000,
      ALL_FOUND_LIBRARY,
    );
    expect(again.ack).toMatchObject({ isRestored: false });
    expect(again.stage.state).toBe(restored.state);
  });
});

describe("demo rulebook pin: restore defaults, dropped ids and v1", () => {
  it("a bad field takes its default", () => {
    const result = attachWithRestore(
      fullRestore({
        liveClipId: "not-a-uuid",
        liveGeneratorId: "prideFlagWave",
        liveGeneratorVariant: "plaid",
        transition: { mode: "spin", length: { unit: "ms", value: 9_000 } },
        overlay: {
          text: 5,
          style: "sparkle",
          isVisible: true,
          position: "middle",
          size: "xxl",
          colorToken: "teal",
          hideAt: "soon",
        },
        countdown: {
          isVisible: true,
          targetAt: RESTORE_NOW + 2 * VJ_LIMITS.countdownLeadMsMax,
          label: "Doors\n",
        },
        logo: { isVisible: "yes", corner: "middle" },
        eventCard: { isVisible: 1, kind: "poster" },
        effects: {
          speed: 5,
          settings: {
            monochrome: { isOn: true, amount: 2, variant: null },
            invert: { isOn: true, amount: 0.5, variant: "beat" },
          },
          isBlackout: "no",
        },
        mix: { clipId: "not-a-uuid", amount: 0.5, blendMode: "glow" },
        tempo: {
          bpm: 400,
          downbeatAt: 1.5,
          quantize: "triplet",
          source: "midi",
        },
        shuffle: {
          isOn: "on",
          intervalKind: "beats",
          intervalValue: 5,
          source: "all",
          excludedClipIds: "everything",
        },
        setlistIndex: 9,
        setlistPlayback: { status: "bogus" },
      }),
      ALL_FOUND_LIBRARY,
    );
    expect(result.stage.state).toMatchObject({
      activePackId: PACK_ID,
      liveClipId: null,
      liveGeneratorId: "prideFlagWave",
      liveGeneratorVariant: "rainbow",
      liveSince: RESTORE_NOW,
      recentClipIds: [],
      transition: { mode: "cut", length: { unit: "ms", value: 800 } },
      overlay: {
        text: "",
        style: "big",
        isVisible: false,
        position: "center",
        size: "l",
        colorToken: "cream",
        hideAt: null,
      },
      countdown: { isVisible: false, targetAt: null, label: "" },
      logo: { isVisible: false, corner: "bottomRight" },
      eventCard: { isVisible: false, kind: "qr" },
      effects: {
        speed: 1,
        settings: { invert: { isOn: true, amount: 0.5, variant: "beat" } },
        isStrobing: false,
        isBlackout: false,
        strobeStartedAt: null,
      },
      mix: { clipId: null, amount: 0, blendMode: "normal" },
      tempo: {
        bpm: VJ_LIMITS.bpmDefault,
        downbeatAt: RESTORE_NOW,
        quantize: "off",
        source: "manual",
      },
      shuffle: {
        isOn: false,
        intervalKind: "beats",
        intervalValue: VJ_LIMITS.shuffleBeatsDefault,
        source: "pack",
        excludedClipIds: [],
      },
      activeSetlistId: SETLIST_ID,
      setlistIndex: null,
      setlistPlayback: createVjSetlistPlayback(true),
    });
  });

  it("drops every id the library does not find", () => {
    const result = attachWithRestore(fullRestore(), pinLibrary());
    expect(result.stage.state).toMatchObject({
      activePackId: null,
      liveClipId: null,
      liveGeneratorId: null,
      liveGeneratorVariant: null,
      liveSince: null,
      recentClipIds: [],
      eventCard: { isVisible: false, kind: "nextEvent" },
      mix: { clipId: null, amount: 0, blendMode: "screen" },
      shuffle: { excludedClipIds: [] },
      activeSetlistId: null,
      setlistIndex: null,
      setlistPlayback: createVjSetlistPlayback(false),
    });
    expect(result.stage.setlistItemIds).toBeNull();
  });

  it("a v1-shaped snapshot seeds a current stage", () => {
    const v1Snapshot = {
      stageEpoch: OLD_STAGE_EPOCH,
      revision: 7,
      activePackId: PACK_ID,
      liveClipId: CLIP_GRID,
      transition: { mode: "cut", fadeMs: 400 },
      overlay: { text: "Hello", style: "ticker", isVisible: true },
      effects: {
        speed: 2,
        isMonochrome: true,
        isMirrored: false,
        isHueCycling: true,
        isStrobing: true,
        isBlackout: false,
        strobeStartedAt: RESTORE_NOW - 1_000,
      },
      shuffle: {
        isOn: true,
        intervalKind: "seconds",
        intervalValue: 10,
        bpm: 128,
      },
    };
    const result = attachWithRestore(
      v1Snapshot,
      pinLibrary({
        packs: new Map([[PACK_ID, { eventId: null }]]),
        clipIds: [CLIP_GRID],
      }),
    );
    expect(result.ack).toMatchObject({ isRestored: true });
    expect(result.stage.state).toMatchObject({
      stageEpoch: STAGE_EPOCH,
      revision: 1,
      clipSequence: 1,
      activePackId: PACK_ID,
      liveClipId: CLIP_GRID,
      liveSince: RESTORE_NOW,
      transition: { mode: "cut", length: { unit: "ms", value: 400 } },
      overlay: {
        text: "Hello",
        style: "ticker",
        isVisible: true,
        position: "bottom",
        size: "l",
        colorToken: "cream",
        hideAt: null,
      },
      effects: {
        speed: 2,
        settings: {
          monochrome: { isOn: true, amount: 1, variant: null },
          hueCycle: { isOn: true, amount: 0.5, variant: null },
        },
        isStrobing: false,
        strobeStartedAt: null,
      },
      tempo: {
        bpm: 128,
        downbeatAt: RESTORE_NOW,
        quantize: "off",
        source: "manual",
      },
      shuffle: {
        isOn: true,
        intervalKind: "seconds",
        intervalValue: 10,
        source: "pack",
        excludedClipIds: [],
      },
      recentClipIds: [CLIP_GRID],
      activeSetlistId: null,
      setlistPlayback: createVjSetlistPlayback(false),
      updatedAt: RESTORE_NOW,
    });
    expect(result.stage.state.shuffle).not.toHaveProperty("bpm");
  });
});
