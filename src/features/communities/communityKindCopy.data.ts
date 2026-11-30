import { COMMUNITIES_BOOK_CLUB_COPY_KEYS } from "./bookClubCopyKeys.communities.data";
import { OTHER_BOOK_CLUB_COPY_KEYS } from "./bookClubCopyKeys.other.data";

/** Every base key that has a book club variant in the catalogs. Only these
 *  keys are swapped on a book club; each list file belongs to one catalog
 *  task, so two tasks never edit the same list. */
export const BOOK_CLUB_COPY_KEYS: ReadonlySet<string> = new Set([
  ...COMMUNITIES_BOOK_CLUB_COPY_KEYS,
  ...OTHER_BOOK_CLUB_COPY_KEYS,
]);
