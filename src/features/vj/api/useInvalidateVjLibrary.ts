import { useQueryClient } from "@tanstack/react-query";
import { useCallback } from "react";
import type { VjLibraryChange } from "../../../shared/contracts/vj";
import {
  vjInvalidationTargetsOf,
  type VjInvalidationTarget,
} from "./vjLibraryInvalidation";
import { useVjSource } from "./useVjSource";
import { vjKeysFor, type VjKeys } from "./vjKeys";

/** The query key a target marks stale. The two roots match every pack in both
 *  modes; the rest carry the current mode flag. */
function queryKeyOf(
  target: VjInvalidationTarget,
  keys: VjKeys,
): readonly unknown[] {
  switch (target.kind) {
    case "root":
      return keys.root;
    case "packs":
      return keys.packs();
    case "clips":
      return keys.clips();
    case "packClipsRoot":
      return keys.packClipsRoot;
    case "packClips":
      return keys.packClips(target.packId);
    case "packEventRoot":
      return keys.packEventRoot;
    case "scenes":
      return keys.scenes();
    case "setlists":
      return keys.setlists();
  }
}

/**
 * Marks the library queries stale after a change someone else made (a socket
 * `library:changed` frame, or another demo tab's message). Which queries go
 * stale follows `vjInvalidationTargetsOf`: a null change and every v1 pack or
 * clip kind refresh the whole library, a pack's clip list change refreshes the
 * packs it names plus the pack and clip lists, and each v2 kind refreshes the
 * clips, packs, pack event cards, scenes or set lists it touches.
 */
export function useInvalidateVjLibrary(): (
  change: VjLibraryChange | null,
) => void {
  const queryClient = useQueryClient();
  const { scope } = useVjSource();
  return useCallback(
    (change) => {
      const keys = vjKeysFor(scope);
      for (const target of vjInvalidationTargetsOf(change)) {
        void queryClient.invalidateQueries({
          queryKey: queryKeyOf(target, keys),
        });
      }
    },
    [queryClient, scope],
  );
}
