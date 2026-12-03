import type { DirectoryPlace } from "../../directoryPlaces";
import { ADULT_ONLINE_DIRECTORY_PLACES } from "../../directoryOnlinePlaces.data";
import { cardDtoToPlace } from "../directory.adapters";
import { getAdultDirectory } from "../directory.api";
import type { DirectorySourceEnv } from "../directorySource";

/** The Online tab's member-only 18+ list ("Show 18+ shops"). */
export interface DirectoryAdultPort {
  /** The 18+ listings matching a trimmed search (empty searches nothing).
   *  The live adapter lets an `ApiError` propagate untouched. */
  adultPlaces(query: string): Promise<DirectoryPlace[]>;
}

/** Live: the member-only `GET /directory/adult` (`ActiveMemberGuard`,
 *  `private, no-store`), adapted. It never reads a fixture. */
export function httpDirectoryAdult(): DirectoryAdultPort {
  return {
    adultPlaces: async (query) => {
      const cards = await getAdultDirectory({ q: query || undefined });
      return cards.map(cardDtoToPlace);
    },
  };
}

/** Demo: the 18+ fixture, searched on its name and blurb. It answers a
 *  signed-in viewer only, as the live read refuses everybody else. */
export function demoDirectoryAdult(
  env: DirectorySourceEnv,
): DirectoryAdultPort {
  return {
    adultPlaces: (query) => {
      if (!env.viewer.isLoggedIn) return Promise.resolve([]);
      const needle = query.toLowerCase();
      return Promise.resolve(
        ADULT_ONLINE_DIRECTORY_PLACES.filter((place) =>
          `${place.name} ${place.desc}`.toLowerCase().includes(needle),
        ),
      );
    },
  };
}
