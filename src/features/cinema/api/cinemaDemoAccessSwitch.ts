import { safeStorage } from "../../../shared/storage/safeStorage";

/** Demo only: `?cinemaAccess=off` makes `useCinemaAccess()` report no grant,
 *  so the Cinema teaser card can be reviewed; `?cinemaAccess=on` restores it.
 *  The choice is kept in this browser so it survives navigation. Copies
 *  `studioDemoAccessSwitch.ts`. */
export const DEMO_CINEMA_ACCESS_STORAGE_KEY = "qp.demoCinemaAccess.v1";
const SWITCH_PARAM = "cinemaAccess";

/** Reads the switch. Writing the remembered choice here is idempotent, so a
 *  render that calls it twice lands in the same state. */
export function isDemoCinemaAccessOff(
  search: string = typeof window === "undefined" ? "" : window.location.search,
): boolean {
  const requested = new URLSearchParams(search).get(SWITCH_PARAM);
  if (requested === "off") {
    safeStorage.set(DEMO_CINEMA_ACCESS_STORAGE_KEY, "off");
    return true;
  }
  if (requested === "on") {
    safeStorage.remove(DEMO_CINEMA_ACCESS_STORAGE_KEY);
    return false;
  }
  return safeStorage.get(DEMO_CINEMA_ACCESS_STORAGE_KEY) === "off";
}
