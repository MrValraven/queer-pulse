import { safeStorage } from "../../../shared/storage/safeStorage";
import type { AccessTier } from "../../communities/membership.types";
import type { Format } from "../readingGroups.data";
import type { StartBookClubDraft } from "./startBookClub.model";

/**
 * Where the "Start a book club" form keeps an unsent draft in this browser,
 * one slot per member (`qp.book-club-draft.<member slug>`). Sign-out and Quick
 * Exit clear every slot through `clearStoredBookClubDrafts`, so the next person
 * on a shared device finds nobody else's words. Sign-out imports this file, so
 * it reads the model for its type only and pulls in no form code.
 */
const BOOK_CLUB_DRAFT_KEY_PREFIX = "qp.book-club-draft.";

const FORMATS: readonly Format[] = ["irl", "online", "either"];
const ACCESS_TIERS: readonly AccessTier[] = [
  "public",
  "request",
  "invite",
  "private",
];

function draftKeyFor(ownerSlug: string): string {
  return `${BOOK_CLUB_DRAFT_KEY_PREFIX}${ownerSlug || "anon"}`;
}

function isFormat(value: unknown): value is Format {
  return FORMATS.some((format) => format === value);
}

function isAccessTier(value: unknown): value is AccessTier {
  return ACCESS_TIERS.some((tier) => tier === value);
}

export function readBookClubDraft(
  ownerSlug: string,
): StartBookClubDraft | null {
  const storedText = safeStorage.get(draftKeyFor(ownerSlug));
  if (!storedText) return null;
  try {
    const parsed: unknown = JSON.parse(storedText);
    if (typeof parsed !== "object" || parsed === null) return null;
    const stored = parsed as Record<string, unknown>;
    const { name, book, format, city, accessTier, coverImageUrl, handle } =
      stored;
    const isEveryTextField = [name, book, city, coverImageUrl, handle].every(
      (fieldValue) => typeof fieldValue === "string",
    );
    // A draft from another build, or a hand edit, is dropped whole: half a
    // draft would reopen the form on answers nobody gave.
    if (!isEveryTextField || !isFormat(format) || !isAccessTier(accessTier)) {
      return null;
    }
    return {
      name: name as string,
      book: book as string,
      format,
      city: city as string,
      accessTier,
      coverImageUrl: coverImageUrl as string,
      handle: handle as string,
    };
  } catch {
    // Unparseable text never blocks the form.
    return null;
  }
}

export function writeBookClubDraft(
  ownerSlug: string,
  draft: StartBookClubDraft,
): void {
  safeStorage.set(draftKeyFor(ownerSlug), JSON.stringify(draft));
}

export function clearBookClubDraft(ownerSlug: string): void {
  safeStorage.remove(draftKeyFor(ownerSlug));
}

/** Forgets every member's book club draft in this browser. */
export function clearStoredBookClubDrafts(): void {
  safeStorage
    .keys()
    .filter((storageKey) => storageKey.startsWith(BOOK_CLUB_DRAFT_KEY_PREFIX))
    .forEach((storageKey) => safeStorage.remove(storageKey));
}
