import { DIRECTORY_PLACES, type DirectoryPlace } from "../../directoryPlaces";
import { cardDtoToPlace } from "../directory.adapters";
import { getDirectory } from "../directory.api";

/**
 * The whole-catalog read: every business as one unfiltered list, for the
 * gatherings venue picker, @mention suggestions and the detail page's
 * related places strip.
 */
export interface DirectoryCatalogPort {
  catalog(): Promise<DirectoryPlace[]>;
  /**
   * The same answer, synchronously, when the adapter holds it in memory, so
   * a demo caller paints on the first render. `undefined` means "no
   * snapshot": the live adapter always answers that and the query loads.
   */
  catalogSnapshot(): DirectoryPlace[] | undefined;
}

/** Live catalog: the members-only `GET /directory` (every live listing,
 *  capped at the backend's `DEFAULT_LIST_LIMIT`, `private, no-store`),
 *  adapted card by card. It never reads a fixture. */
export function httpDirectoryCatalog(): DirectoryCatalogPort {
  return {
    catalog: async () => {
      const cards = await getDirectory();
      return cards.map(cardDtoToPlace);
    },
    catalogSnapshot: () => undefined,
  };
}

/** Demo catalog: the prototype's own `DIRECTORY_PLACES` registry, the same
 *  array every time. The 18+ fixture is never part of it. */
export function demoDirectoryCatalog(): DirectoryCatalogPort {
  return {
    catalog: () => Promise.resolve(DIRECTORY_PLACES),
    catalogSnapshot: () => DIRECTORY_PLACES,
  };
}
