import type {
  UpdateVjClipBody,
  VjClipDTO,
  VjClipDeletedDTO,
  VjClipListDTO,
  VjClipMediaListDTO,
} from "../../../../shared/contracts/vj";
import {
  deleteVjClip,
  getVjClips,
  getVjClipsMedia,
  updateVjClip,
} from "../vj.api";
import { loadVjDemoStore } from "./loadVjDemo";

/** The library's clips outside any pack. Creating a clip and attaching its
 *  preview stay with the upload transport, outside this port. */
export interface VjClipsPort {
  readonly readClips: (signal?: AbortSignal) => Promise<VjClipListDTO>;
  /** The body holds only the properties the caller set. */
  readonly updateClip: (
    clipId: string,
    body: UpdateVjClipBody,
  ) => Promise<VjClipDTO>;
  readonly deleteClip: (clipId: string) => Promise<VjClipDeletedDTO>;
  /** Media of the listed clips, in the order asked; unknown ids are left out.
   *  The answer carries presigned URLs that expire, so it never goes through
   *  the query cache. */
  readonly readClipsMedia: (
    clipIds: string[],
    signal?: AbortSignal,
  ) => Promise<VjClipMediaListDTO>;
}

/** Live: each call reaches its VJ endpoint. */
export function httpVjClips(): VjClipsPort {
  return {
    readClips: (signal) => getVjClips(signal),
    updateClip: (clipId, body) => updateVjClip(clipId, body),
    deleteClip: (clipId) => deleteVjClip(clipId),
    readClipsMedia: (clipIds, signal) => getVjClipsMedia(clipIds, signal),
  };
}

/** Demo: each call answers from the shared demo library. A refusal the store
 *  throws rejects. The signal is unused. */
export function demoVjClips(): VjClipsPort {
  return {
    readClips: async () => (await loadVjDemoStore()).demoGetVjClips(),
    updateClip: async (clipId, body) =>
      (await loadVjDemoStore()).demoUpdateVjClip(clipId, body),
    deleteClip: async (clipId) =>
      (await loadVjDemoStore()).demoDeleteVjClip(clipId),
    readClipsMedia: async (clipIds) =>
      (await loadVjDemoStore()).demoGetVjClipsMedia(clipIds),
  };
}
