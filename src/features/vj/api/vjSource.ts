import type { FeatureSourceBase } from "../../../shared/api/featureSourceSeam";
import type { VjClipsPort } from "./source/clips";
import type { VjEventsPort } from "./source/events";
import type { VjLivePort } from "./source/live";
import type { VjPacksPort } from "./source/packs";
import type { VjShowPort } from "./source/show";

/** What the adapter behind the port can do, named after what each flag
 *  drives. Hooks read these to decide how to read and what to run. */
export interface VjSourceCapabilities {
  /**
   * The library lives on a server that other admins write to. It drives the
   * stale time and the focus refetch of the library reads (live goes stale
   * after a while and reads again on focus), the demo cross-tab channel
   * subscription (only a library kept in shared demo storage follows other
   * tabs through it), and the demo flag the upload transport receives.
   * Without it the library changes only through writes, so its reads never
   * go stale.
   */
  readonly isServerKept: boolean;
}

/**
 * The VJ library's data port (ADR 0002 and 0003). `useVjSource` picks the
 * HTTP or the demo adapter once; each area file in `source/` holds one area's
 * port slice with both adapters, and the demo slices load the demo store on
 * first use. Creating a clip and attaching its preview stay with the upload
 * transport, outside this port.
 */
export interface VjSource
  extends
    FeatureSourceBase,
    VjPacksPort,
    VjClipsPort,
    VjEventsPort,
    VjShowPort,
    VjLivePort {
  readonly capabilities: VjSourceCapabilities;
}
