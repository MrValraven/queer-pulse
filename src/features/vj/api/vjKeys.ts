import { isDemoScope, type SourceScope } from "../../../shared/api/sourceScope";

/** Query keys of the VJ library. The mode flag comes last so a demo cache never
 *  answers for a live one. */
export const vjKeys = {
  root: ["admin", "vj"] as const,
  packs: (isDemoMode: boolean) =>
    ["admin", "vj", "packs", { demo: isDemoMode }] as const,
  packClipsRoot: ["admin", "vj", "packClips"] as const,
  packClips: (packId: string, isDemoMode: boolean) =>
    ["admin", "vj", "packClips", packId, { demo: isDemoMode }] as const,
  clips: (isDemoMode: boolean) =>
    ["admin", "vj", "clips", { demo: isDemoMode }] as const,
  scenes: (isDemoMode: boolean) =>
    ["admin", "vj", "scenes", { demo: isDemoMode }] as const,
  setlists: (isDemoMode: boolean) =>
    ["admin", "vj", "setlists", { demo: isDemoMode }] as const,
  packEventRoot: ["admin", "vj", "packEvent"] as const,
  packEvent: (packId: string, isDemoMode: boolean) =>
    ["admin", "vj", "packEvent", packId, { demo: isDemoMode }] as const,
  upcomingEvents: (isDemoMode: boolean) =>
    ["admin", "vj", "upcomingEvents", { demo: isDemoMode }] as const,
  live: (isDemoMode: boolean) =>
    ["admin", "vj", "live", { demo: isDemoMode }] as const,
};

/** Every VJ key with its mode slot filled from the source scope, byte for
 *  byte the arrays `vjKeys` builds from the demo flag, so callers still on
 *  `vjKeys` keep matching. The roots carry no mode. */
export function vjKeysFor(scope: SourceScope) {
  const isDemoMode = isDemoScope(scope);
  return {
    root: vjKeys.root,
    packs: () => vjKeys.packs(isDemoMode),
    packClipsRoot: vjKeys.packClipsRoot,
    packClips: (packId: string) => vjKeys.packClips(packId, isDemoMode),
    clips: () => vjKeys.clips(isDemoMode),
    scenes: () => vjKeys.scenes(isDemoMode),
    setlists: () => vjKeys.setlists(isDemoMode),
    packEventRoot: vjKeys.packEventRoot,
    packEvent: (packId: string) => vjKeys.packEvent(packId, isDemoMode),
    upcomingEvents: () => vjKeys.upcomingEvents(isDemoMode),
    live: () => vjKeys.live(isDemoMode),
  };
}

export type VjKeys = ReturnType<typeof vjKeysFor>;

/** The mutation key every library write carries, so `useVjIsWriting` can see
 *  any of them in flight. */
export const VJ_WRITE_KEY = ["admin", "vj", "write"] as const;
