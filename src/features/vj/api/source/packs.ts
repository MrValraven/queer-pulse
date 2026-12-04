import type {
  VjPackClipsDTO,
  VjPackDTO,
  VjPackDeletedDTO,
  VjPackListDTO,
  VjPackMediaDTO,
} from "../../../../shared/contracts/vj";
import {
  addVjPackClip,
  createVjPack,
  deleteVjPack,
  getVjPackClips,
  getVjPackMedia,
  getVjPacks,
  removeVjPackClip,
  renameVjPack,
  reorderVjPackClips,
  reorderVjPacks,
} from "../vj.api";
import { loadVjDemoStore } from "./loadVjDemo";

/** The packs and each pack's clip list. Every method answers what its
 *  `vj.api.ts` route answers, list DTOs included. */
export interface VjPacksPort {
  readonly readPacks: (signal?: AbortSignal) => Promise<VjPackListDTO>;
  readonly createPack: (body: { name: string }) => Promise<VjPackDTO>;
  readonly renamePack: (
    packId: string,
    body: { name: string },
  ) => Promise<VjPackDTO>;
  readonly reorderPacks: (body: {
    packIds: string[];
  }) => Promise<VjPackListDTO>;
  readonly deletePack: (packId: string) => Promise<VjPackDeletedDTO>;
  readonly readPackClips: (
    packId: string,
    signal?: AbortSignal,
  ) => Promise<VjPackClipsDTO>;
  /** The screen's preload source. `clipIds` narrows the answer to those
   *  clips; a null or empty list asks for the whole pack. The answer carries
   *  presigned URLs that expire, so it never goes through the query cache. */
  readonly readPackMedia: (
    packId: string,
    clipIds: string[] | null,
    signal?: AbortSignal,
  ) => Promise<VjPackMediaDTO>;
  readonly addPackClip: (
    packId: string,
    body: { clipId: string },
  ) => Promise<VjPackClipsDTO>;
  readonly reorderPackClips: (
    packId: string,
    body: { clipIds: string[] },
  ) => Promise<VjPackClipsDTO>;
  readonly removePackClip: (
    packId: string,
    clipId: string,
  ) => Promise<VjPackClipsDTO>;
}

/** Live: each call reaches its VJ endpoint. */
export function httpVjPacks(): VjPacksPort {
  return {
    readPacks: (signal) => getVjPacks(signal),
    createPack: (body) => createVjPack(body),
    renamePack: (packId, body) => renameVjPack(packId, body),
    reorderPacks: (body) => reorderVjPacks(body),
    deletePack: (packId) => deleteVjPack(packId),
    readPackClips: (packId, signal) => getVjPackClips(packId, signal),
    readPackMedia: (packId, clipIds, signal) =>
      getVjPackMedia(packId, clipIds, signal),
    addPackClip: (packId, body) => addVjPackClip(packId, body),
    reorderPackClips: (packId, body) => reorderVjPackClips(packId, body),
    removePackClip: (packId, clipId) => removeVjPackClip(packId, clipId),
  };
}

/** Demo: each call answers from the shared demo library, which follows the
 *  server's rules and refusals. A refusal the store throws rejects. The
 *  signal is unused: a store call is synchronous once loaded. */
export function demoVjPacks(): VjPacksPort {
  return {
    readPacks: async () => (await loadVjDemoStore()).demoGetVjPacks(),
    createPack: async (body) =>
      (await loadVjDemoStore()).demoCreateVjPack(body),
    renamePack: async (packId, body) =>
      (await loadVjDemoStore()).demoRenameVjPack(packId, body),
    reorderPacks: async (body) =>
      (await loadVjDemoStore()).demoReorderVjPacks(body),
    deletePack: async (packId) =>
      (await loadVjDemoStore()).demoDeleteVjPack(packId),
    readPackClips: async (packId) =>
      (await loadVjDemoStore()).demoGetVjPackClips(packId),
    readPackMedia: async (packId, clipIds) =>
      (await loadVjDemoStore()).demoGetVjPackMedia(packId, clipIds),
    addPackClip: async (packId, body) =>
      (await loadVjDemoStore()).demoAddVjPackClip(packId, body),
    reorderPackClips: async (packId, body) =>
      (await loadVjDemoStore()).demoReorderVjPackClips(packId, body),
    removePackClip: async (packId, clipId) =>
      (await loadVjDemoStore()).demoRemoveVjPackClip(packId, clipId),
  };
}
