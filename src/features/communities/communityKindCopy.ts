import type { TFunction } from "../../shared/i18n/types";
import type { CommunityKind } from "./api/communities.api";
import { BOOK_CLUB_COPY_KEYS } from "./communityKindCopy.data";
import { isBookClub } from "./communityKind";

const BOOK_CLUB_SEGMENT = "bookClub.";

/** The book club variant of a catalog key: `bookClub.` goes right after the
 *  namespace (`communities:detail.breadcrumb` becomes
 *  `communities:bookClub.detail.breadcrumb`). A key with no namespace gets
 *  `bookClub.` at the front. */
export function bookClubCopyKey(key: string): string {
  const separatorIndex = key.indexOf(":");
  if (separatorIndex === -1) return `${BOOK_CLUB_SEGMENT}${key}`;
  const namespace = key.slice(0, separatorIndex + 1);
  const rest = key.slice(separatorIndex + 1);
  return `${namespace}${BOOK_CLUB_SEGMENT}${rest}`;
}

/** The key to read for a row of this kind. A book club swaps to its variant
 *  only when the key is listed, so a key with no variant keeps its community
 *  copy and never renders raw. */
export function kindCopyKey(
  key: string,
  kind: CommunityKind | null | undefined,
  variantKeys: ReadonlySet<string> = BOOK_CLUB_COPY_KEYS,
): string {
  return isBookClub(kind) && variantKeys.has(key) ? bookClubCopyKey(key) : key;
}

/** Wraps `t` so every listed key reads its book club variant for a book
 *  club. Options pass through untouched, so `{token}` values and plurals
 *  still apply. For callers outside React (notification adapters, push). */
export function withKindCopy(
  t: TFunction,
  kind: CommunityKind | null | undefined,
  variantKeys: ReadonlySet<string> = BOOK_CLUB_COPY_KEYS,
): TFunction {
  if (!isBookClub(kind)) return t;
  return (key, options) => t(kindCopyKey(key, kind, variantKeys), options);
}
