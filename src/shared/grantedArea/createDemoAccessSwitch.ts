import { safeStorage } from "../storage/safeStorage";

export interface DemoAccessSwitch {
  /** Reads the switch from `search` (the current URL's by default).
   *  Writing the remembered choice here is idempotent, so a render that
   *  calls it twice lands in the same state. */
  isAccessOff: (search?: string) => boolean;
}

function currentSearch(): string {
  return typeof window === "undefined" ? "" : window.location.search;
}

/**
 * Demo only: `?<param>=off` makes the area's access hook report no grant, so
 * its teaser can be reviewed; `?<param>=on` restores it. Any other value
 * changes nothing. The choice is kept in this browser under `storageKey`, so
 * it survives navigation.
 */
export function createDemoAccessSwitch(
  param: string,
  storageKey: string,
): DemoAccessSwitch {
  return Object.freeze({
    isAccessOff: (search: string = currentSearch()): boolean => {
      const requested = new URLSearchParams(search).get(param);
      if (requested === "off") {
        safeStorage.set(storageKey, "off");
        return true;
      }
      if (requested === "on") {
        safeStorage.remove(storageKey);
        return false;
      }
      return safeStorage.get(storageKey) === "off";
    },
  });
}
