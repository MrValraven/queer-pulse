import { createHttpCinemaAdminAccessPort } from "./access.http";
import {
  LIVE_CINEMA_ADMIN_CAPABILITIES,
  type CinemaAdminSource,
} from "./cinemaAdminSource";
import { createHttpCinemaAdminCurationPort } from "./curation.http";
import { createHttpCinemaAdminQueuesPort } from "./queues.http";
import { createHttpCinemaAdminTitlePartsPort } from "./titleParts.http";
import { createHttpCinemaAdminTitlesPort } from "./titles.http";

/** The live Cinema staff console: every method calls the admin API. */
export function createHttpCinemaAdminSource(): CinemaAdminSource {
  return {
    scope: "live",
    capabilities: LIVE_CINEMA_ADMIN_CAPABILITIES,
    ...createHttpCinemaAdminTitlesPort(),
    ...createHttpCinemaAdminTitlePartsPort(),
    ...createHttpCinemaAdminCurationPort(),
    ...createHttpCinemaAdminQueuesPort(),
    ...createHttpCinemaAdminAccessPort(),
  };
}
