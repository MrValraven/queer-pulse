import { createDemoCinemaAdminAccessPort } from "./access.demo";
import {
  DEMO_CINEMA_ADMIN_CAPABILITIES,
  type CinemaAdminSource,
} from "./cinemaAdminSource";
import { createDemoCinemaAdminCurationPort } from "./curation.demo";
import { createDemoCinemaAdminQueuesPort } from "./queues.demo";
import { createDemoCinemaAdminTitlePartsPort } from "./titleParts.demo";
import { createDemoCinemaAdminTitlesPort } from "./titles.demo";

/**
 * The demo Cinema staff console. Each area adapter loads its demo store on
 * first use (`await import`), so the stores stay out of the live chunk, and
 * keeps the pause the demo took before each write.
 */
export function createDemoCinemaAdminSource(): CinemaAdminSource {
  return {
    scope: "demo",
    capabilities: DEMO_CINEMA_ADMIN_CAPABILITIES,
    ...createDemoCinemaAdminTitlesPort(),
    ...createDemoCinemaAdminTitlePartsPort(),
    ...createDemoCinemaAdminCurationPort(),
    ...createDemoCinemaAdminQueuesPort(),
    ...createDemoCinemaAdminAccessPort(),
  };
}
