import { createDemoAccessSwitch } from "../../../shared/grantedArea/createDemoAccessSwitch";

/** Demo only: `?cinemaAccess=off` makes `useCinemaAccess()` report no grant,
 *  so the Cinema teaser card can be reviewed; `?cinemaAccess=on` restores it.
 *  The choice is kept in this browser so it survives navigation. */
export const DEMO_CINEMA_ACCESS_STORAGE_KEY = "qp.demoCinemaAccess.v1";
const SWITCH_PARAM = "cinemaAccess";

const cinemaAccessSwitch = createDemoAccessSwitch(
  SWITCH_PARAM,
  DEMO_CINEMA_ACCESS_STORAGE_KEY,
);

/** Reads the switch. Writing the remembered choice here is idempotent, so a
 *  render that calls it twice lands in the same state. */
export function isDemoCinemaAccessOff(search?: string): boolean {
  return cinemaAccessSwitch.isAccessOff(search);
}
