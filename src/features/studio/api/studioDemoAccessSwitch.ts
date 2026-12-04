import { createDemoAccessSwitch } from "../../../shared/grantedArea/createDemoAccessSwitch";

/** Demo only: `?studioAccess=off` makes `useStudioAccess()` report no grant,
 *  so the Studio teaser card can be reviewed; `?studioAccess=on` restores it.
 *  The choice is kept in this browser so it survives navigation. */
export const DEMO_STUDIO_ACCESS_STORAGE_KEY = "qp.demoStudioAccess.v1";
const SWITCH_PARAM = "studioAccess";

const studioAccessSwitch = createDemoAccessSwitch(
  SWITCH_PARAM,
  DEMO_STUDIO_ACCESS_STORAGE_KEY,
);

/** Reads the switch. Writing the remembered choice here is idempotent, so a
 *  render that calls it twice lands in the same state. */
export function isDemoStudioAccessOff(search?: string): boolean {
  return studioAccessSwitch.isAccessOff(search);
}
