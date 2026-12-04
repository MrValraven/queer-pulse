import type {
  CreateVjSceneBody,
  CreateVjSetlistBody,
  SetVjSetlistItemsBody,
  UpdateVjSceneBody,
  UpdateVjSetlistBody,
  VjSceneDTO,
  VjSceneDeletedDTO,
  VjSceneListDTO,
  VjSetlistDTO,
  VjSetlistDeletedDTO,
  VjSetlistListDTO,
} from "../../../../shared/contracts/vj";
import {
  createVjScene,
  createVjSetlist,
  deleteVjScene,
  deleteVjSetlist,
  getVjScenes,
  getVjSetlists,
  reorderVjScenes,
  reorderVjSetlists,
  setVjSetlistItems,
  updateVjScene,
  updateVjSetlist,
} from "../vj.api";
import { loadVjDemoStore } from "./loadVjDemo";

/** The show: saved scenes and set lists. */
export interface VjShowPort {
  readonly readScenes: (signal?: AbortSignal) => Promise<VjSceneListDTO>;
  readonly createScene: (body: CreateVjSceneBody) => Promise<VjSceneDTO>;
  /** The body holds only the properties the caller set. */
  readonly updateScene: (
    sceneId: string,
    body: UpdateVjSceneBody,
  ) => Promise<VjSceneDTO>;
  readonly reorderScenes: (body: {
    sceneIds: string[];
  }) => Promise<VjSceneListDTO>;
  readonly deleteScene: (sceneId: string) => Promise<VjSceneDeletedDTO>;
  readonly readSetlists: (signal?: AbortSignal) => Promise<VjSetlistListDTO>;
  readonly createSetlist: (body: CreateVjSetlistBody) => Promise<VjSetlistDTO>;
  /** Changes a set list's name, Loop or default step length. */
  readonly updateSetlist: (
    setlistId: string,
    body: UpdateVjSetlistBody,
  ) => Promise<VjSetlistDTO>;
  readonly reorderSetlists: (body: {
    setlistIds: string[];
  }) => Promise<VjSetlistListDTO>;
  /** Writes the whole step list; an entry with an `id` keeps that step. */
  readonly setSetlistItems: (
    setlistId: string,
    body: SetVjSetlistItemsBody,
  ) => Promise<VjSetlistDTO>;
  readonly deleteSetlist: (setlistId: string) => Promise<VjSetlistDeletedDTO>;
}

/** Live: each call reaches its VJ endpoint. */
export function httpVjShow(): VjShowPort {
  return {
    readScenes: (signal) => getVjScenes(signal),
    createScene: (body) => createVjScene(body),
    updateScene: (sceneId, body) => updateVjScene(sceneId, body),
    reorderScenes: (body) => reorderVjScenes(body),
    deleteScene: (sceneId) => deleteVjScene(sceneId),
    readSetlists: (signal) => getVjSetlists(signal),
    createSetlist: (body) => createVjSetlist(body),
    updateSetlist: (setlistId, body) => updateVjSetlist(setlistId, body),
    reorderSetlists: (body) => reorderVjSetlists(body),
    setSetlistItems: (setlistId, body) => setVjSetlistItems(setlistId, body),
    deleteSetlist: (setlistId) => deleteVjSetlist(setlistId),
  };
}

/** Demo: each call answers from the shared demo library. A refusal the store
 *  throws rejects. The signal is unused. */
export function demoVjShow(): VjShowPort {
  return {
    readScenes: async () => (await loadVjDemoStore()).demoGetVjScenes(),
    createScene: async (body) =>
      (await loadVjDemoStore()).demoCreateVjScene(body),
    updateScene: async (sceneId, body) =>
      (await loadVjDemoStore()).demoUpdateVjScene(sceneId, body),
    reorderScenes: async (body) =>
      (await loadVjDemoStore()).demoReorderVjScenes(body),
    deleteScene: async (sceneId) =>
      (await loadVjDemoStore()).demoDeleteVjScene(sceneId),
    readSetlists: async () => (await loadVjDemoStore()).demoGetVjSetlists(),
    createSetlist: async (body) =>
      (await loadVjDemoStore()).demoCreateVjSetlist(body),
    updateSetlist: async (setlistId, body) =>
      (await loadVjDemoStore()).demoUpdateVjSetlist(setlistId, body),
    reorderSetlists: async (body) =>
      (await loadVjDemoStore()).demoReorderVjSetlists(body),
    setSetlistItems: async (setlistId, body) =>
      (await loadVjDemoStore()).demoSetVjSetlistItems(setlistId, body),
    deleteSetlist: async (setlistId) =>
      (await loadVjDemoStore()).demoDeleteVjSetlist(setlistId),
  };
}
