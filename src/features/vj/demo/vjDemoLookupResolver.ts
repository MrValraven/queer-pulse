// The demo's adapter of the lookup seam (contract 7.7): turns the lookups a
// generated rule lists into the answers its apply step reads, from the demo
// library, synchronously. Mirrors resolveVjLookups of
// queerpulse-backend/src/vj/vj-lookup-resolver.ts: ids lowercased, every
// `clip` lookup merged into one `existingClipIds` read, the `clipsInPack`
// lookups of one pack merged into one read, each distinct pack, pack clip,
// scene and set list position read once, keys as `VjLookupResults` documents
// them.

import {
  vjPackClipKey,
  vjSetlistItemKey,
  type VjCommandLookup,
  type VjLookupResults,
} from "../../../shared/contracts/generated/vj/stage/vj-rule-kit";
import type {
  VjSceneLook,
  VjSetlistRead,
  VjSetlistReadPosition,
} from "../../../shared/contracts/vj";
import type { VjDemoLibraryLookup } from "./vjDemoCommandKit";

/** The lookups grouped so each distinct read appears once, ids lowercased. */
interface VjDemoGroupedLookups {
  packIds: Set<string>;
  clipIds: Set<string>;
  clipIdsByPack: Map<string, Set<string>>;
  packClips: Map<string, { packId: string; clipId: string }>;
  sceneIds: Set<string>;
  setlistItems: Map<
    string,
    { setlistId: string; position: VjSetlistReadPosition }
  >;
}

/** Each lookup kind with the lookup shape it names. */
type VjLookupByKind = {
  [Kind in VjCommandLookup["kind"]]: Extract<VjCommandLookup, { kind: Kind }>;
};

/** How each lookup kind joins the grouped reads, one handler per kind. */
type VjDemoLookupGroupers = {
  [Kind in keyof VjLookupByKind]: (
    grouped: VjDemoGroupedLookups,
    lookup: VjLookupByKind[Kind],
  ) => void;
};

const VJ_DEMO_LOOKUP_GROUPERS: VjDemoLookupGroupers = {
  pack: (grouped, lookup) => {
    grouped.packIds.add(lookup.packId.toLowerCase());
  },
  clip: (grouped, lookup) => {
    grouped.clipIds.add(lookup.clipId.toLowerCase());
  },
  clipsInPack: (grouped, lookup) => {
    const packId = lookup.packId.toLowerCase();
    const packClipIds = grouped.clipIdsByPack.get(packId) ?? new Set<string>();
    for (const clipId of lookup.clipIds) {
      packClipIds.add(clipId.toLowerCase());
    }
    grouped.clipIdsByPack.set(packId, packClipIds);
  },
  packClip: (grouped, lookup) => {
    grouped.packClips.set(vjPackClipKey(lookup.packId, lookup.clipId), {
      packId: lookup.packId.toLowerCase(),
      clipId: lookup.clipId.toLowerCase(),
    });
  },
  scene: (grouped, lookup) => {
    grouped.sceneIds.add(lookup.sceneId.toLowerCase());
  },
  setlistItem: (grouped, lookup) => {
    grouped.setlistItems.set(
      vjSetlistItemKey(lookup.setlistId, lookup.position),
      {
        setlistId: lookup.setlistId.toLowerCase(),
        position: lookup.position,
      },
    );
  },
};

/** Adds one lookup to the grouped reads through its kind's grouper. */
function groupVjDemoLookup<Kind extends keyof VjLookupByKind>(
  grouped: VjDemoGroupedLookups,
  kind: Kind,
  lookup: VjLookupByKind[Kind],
): void {
  VJ_DEMO_LOOKUP_GROUPERS[kind](grouped, lookup);
}

/** Groups the lookups by the read that answers them. */
function groupVjDemoLookups(
  lookups: readonly VjCommandLookup[],
): VjDemoGroupedLookups {
  const grouped: VjDemoGroupedLookups = {
    packIds: new Set(),
    clipIds: new Set(),
    clipIdsByPack: new Map(),
    packClips: new Map(),
    sceneIds: new Set(),
    setlistItems: new Map(),
  };
  for (const lookup of lookups) {
    groupVjDemoLookup(grouped, lookup.kind, lookup);
  }
  return grouped;
}

/** Reads every distinct lookup once from the demo library and answers the
 *  results the apply step's rules read (contract 7.7). */
export function resolveVjDemoLookups(
  lookups: readonly VjCommandLookup[],
  library: VjDemoLibraryLookup,
): VjLookupResults {
  const grouped = groupVjDemoLookups(lookups);
  const packs = new Map<string, { eventId: string | null } | null>();
  for (const packId of grouped.packIds) {
    packs.set(packId, library.readPackForStage(packId));
  }
  const existingClipIds = new Set<string>(
    grouped.clipIds.size > 0
      ? library.existingClipIds([...grouped.clipIds])
      : [],
  );
  const clipIdsInPack = new Set<string>();
  for (const [packId, clipIds] of grouped.clipIdsByPack) {
    library
      .clipIdsInPack(packId, [...clipIds])
      .forEach((clipId) => clipIdsInPack.add(clipId));
  }
  const packClips = new Map<string, { isFavorite: boolean } | null>();
  for (const [key, pair] of grouped.packClips) {
    packClips.set(
      key,
      library.readPackClipForAdvance(pair.packId, pair.clipId),
    );
  }
  const scenes = new Map<string, VjSceneLook | null>();
  for (const sceneId of grouped.sceneIds) {
    scenes.set(sceneId, library.readSceneLook(sceneId));
  }
  const setlistItems = new Map<string, VjSetlistRead | null>();
  for (const [key, request] of grouped.setlistItems) {
    setlistItems.set(
      key,
      library.readSetlist(request.setlistId, request.position),
    );
  }
  return {
    packs,
    existingClipIds,
    clipIdsInPack,
    packClips,
    scenes,
    setlistItems,
  };
}
