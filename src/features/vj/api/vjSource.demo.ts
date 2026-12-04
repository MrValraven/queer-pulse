import { demoVjClips } from "./source/clips";
import { demoVjEvents } from "./source/events";
import { demoVjLive } from "./source/live";
import { demoVjPacks } from "./source/packs";
import { demoVjShow } from "./source/show";
import type { VjSource, VjSourceCapabilities } from "./vjSource";

const DEMO_VJ_CAPABILITIES = {
  isServerKept: false,
} as const satisfies VjSourceCapabilities;

/** The demo adapter: every area answers from the shared demo library or the
 *  demo server, each loaded on first use, and never touches the network. */
export function createDemoVjSource(): VjSource {
  return {
    scope: "demo",
    capabilities: DEMO_VJ_CAPABILITIES,
    ...demoVjPacks(),
    ...demoVjClips(),
    ...demoVjEvents(),
    ...demoVjShow(),
    ...demoVjLive(),
  } satisfies VjSource;
}
