import { useCallback } from "react";
import type { VjPackMediaDTO } from "../../../shared/contracts/vj";
import { useVjSource } from "./useVjSource";

export type VjPackMediaFetcher = (
  packId: string,
  clipIds: string[] | null,
  signal?: AbortSignal,
) => Promise<VjPackMediaDTO>;

/** Imperative preload-URL source for the screen. The answer carries presigned
 *  URLs that expire, so it never goes through the query cache: every call asks
 *  again (contract 5.2). */
export function useVjPackMediaFetcher(): VjPackMediaFetcher {
  const source = useVjSource();
  return useCallback<VjPackMediaFetcher>(
    async (packId, clipIds, signal) =>
      source.readPackMedia(packId, clipIds, signal),
    [source],
  );
}
