import { httpVjClips } from "./source/clips";
import { httpVjEvents } from "./source/events";
import { httpVjLive } from "./source/live";
import { httpVjPacks } from "./source/packs";
import { httpVjShow } from "./source/show";
import type { VjSource, VjSourceCapabilities } from "./vjSource";

const HTTP_VJ_CAPABILITIES = {
  isServerKept: true,
} as const satisfies VjSourceCapabilities;

/** The live adapter: every area calls the VJ admin API. */
export function createHttpVjSource(): VjSource {
  return {
    scope: "live",
    capabilities: HTTP_VJ_CAPABILITIES,
    ...httpVjPacks(),
    ...httpVjClips(),
    ...httpVjEvents(),
    ...httpVjShow(),
    ...httpVjLive(),
  } satisfies VjSource;
}
