import type { TFunction } from "../../shared/i18n/types";
import type { CommunityKind, CommunityKindFilter } from "./api/communities.api";

/** Every community kind the app knows, in display order. */
export const COMMUNITY_KINDS: readonly CommunityKind[] = [
  "community",
  "book_club",
] as const;

/** Reads an untyped kind (a notification payload, a push param, an older
 *  backend's row). Only the exact string `book_club` reads as a book club;
 *  anything else, a missing value included, reads as a community. */
export function readCommunityKind(value: unknown): CommunityKind {
  return value === "book_club" ? "book_club" : "community";
}

/** Whether a row's kind is a book club. A missing kind is a community. */
export function isBookClub(kind: CommunityKind | null | undefined): boolean {
  return kind === "book_club";
}

/** Whether a row's kind passes a list filter. A missing kind reads as a
 *  community, and a missing filter lists communities, matching the server's
 *  default for `GET /communities`. */
export function matchesKindFilter(
  kind: CommunityKind | null | undefined,
  filter: CommunityKindFilter | undefined,
): boolean {
  const effectiveFilter = filter ?? "community";
  if (effectiveFilter === "any") return true;
  return readCommunityKind(kind) === effectiveFilter;
}

/** The plain-text label for a select or radio option: a book club reads
 *  "{name} · Book club", and a community keeps its bare name. */
export function communityOptionLabel(
  name: string,
  kind: CommunityKind | null | undefined,
  t: TFunction,
): string {
  return isBookClub(kind)
    ? t("communities:kind.bookClubOption", { name })
    : name;
}
