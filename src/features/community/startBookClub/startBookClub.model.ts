import type { Language, TFunction } from "../../../shared/i18n/types";
import type { CreateCommunityDto } from "../../communities/api/communities.api";
import type { AccessTier } from "../../communities/membership.types";
import {
  MAX_NOW_READING_LENGTH,
  slugify,
  type CommunityDraft,
  type Steward,
} from "../../communities/startCommunity/startCommunity.data";
import type { Format } from "../readingGroups.data";

/** Everything the "Start a book club" form asks for. */
export interface StartBookClubDraft {
  name: string;
  book: string;
  format: Format;
  city: string;
  accessTier: AccessTier;
  coverImageUrl: string;
  handle: string;
}

/** The city a new form starts on, in the spelling of the app language. */
export function defaultBookClubCity(language: Language): string {
  return language === "pt" ? "Lisboa" : "Lisbon";
}

/** A blank form. The city is passed in so this module stays pure. */
export function emptyBookClubDraft(defaultCity: string): StartBookClubDraft {
  return {
    name: "",
    book: "",
    format: "irl",
    city: defaultCity,
    accessTier: "request",
    coverImageUrl: "",
    handle: "",
  };
}

/** The two answers a book club cannot open without. */
export type StartBookClubMissing = "name" | "book";

/** The server caps the tagline and the purpose at this many characters. */
const MAX_DEFAULT_LINE_LENGTH = 200;

/** Every book club opens with these features on. */
const BOOK_CLUB_FEATURES = ["discussion", "events", "roster"];

export function missingBookClubFields(
  draft: StartBookClubDraft,
): StartBookClubMissing[] {
  const missing: StartBookClubMissing[] = [];
  if (!draft.name.trim()) missing.push("name");
  if (!draft.book.trim()) missing.push("book");
  return missing;
}

/** The curated tags a format maps to. An "either" club carries both, so it
 *  shows under both format chips in the directory. */
export function bookClubTags(format: Format): string[] {
  if (format === "irl") return ["in-person-meetups"];
  if (format === "online") return ["virtual-online"];
  return ["in-person-meetups", "virtual-online"];
}

/** The book as the server stores it: trimmed and capped. */
function bookTitle(draft: StartBookClubDraft): string {
  return draft.book.trim().slice(0, MAX_NOW_READING_LENGTH);
}

/** The opening line a new club carries: "A book club, starting with X." */
function startingWithLine(draft: StartBookClubDraft, t: TFunction): string {
  return t("communities:bookClub.start.default.startingWith", {
    book: bookTitle(draft),
  }).slice(0, MAX_DEFAULT_LINE_LENGTH);
}

/** A longer description that names the book once more, in other words. */
function descriptionLine(draft: StartBookClubDraft, t: TFunction): string {
  return t("communities:bookClub.start.default.whoFor", {
    book: bookTitle(draft),
  }).slice(0, MAX_DEFAULT_LINE_LENGTH);
}

/** The audience line. It names nobody and no book, so it never repeats the
 *  opening line on the detail page. */
function whoForLine(t: TFunction): string {
  return t("communities:bookClub.detail.nextEvent.openToAllMembers");
}

function bookClubHandle(draft: StartBookClubDraft): string {
  return draft.handle.trim() || slugify(draft.name.trim());
}

/** The `POST /communities` payload for a new book club. */
export function bookClubCreateDto(
  draft: StartBookClubDraft,
  t: TFunction,
): CreateCommunityDto {
  return {
    kind: "book_club",
    name: draft.name.trim(),
    nowReading: bookTitle(draft),
    tagline: startingWithLine(draft, t),
    purpose: descriptionLine(draft, t),
    whoFor: whoForLine(t),
    type: "arts",
    accessTier: draft.accessTier,
    rosterVisible: true,
    features: [...BOOK_CLUB_FEATURES],
    rules: [],
    tags: bookClubTags(draft.format),
    isOnline: draft.format !== "irl",
    city: draft.format === "online" ? null : draft.city.trim() || null,
    coverImageUrl: draft.coverImageUrl || null,
    handle: bookClubHandle(draft),
  };
}

/** The founder steward when the caller passes none: the demo detail page
 *  then reads its "Founder" label. */
const UNNAMED_OWNER: Steward = {
  key: "owner",
  name: "",
  initials: "?",
  tint: "plum",
  role: "owner",
};

/** The same book club on the wizard's draft shape, for the demo store. The
 *  owner steward names the founder on the demo detail page. */
export function bookClubDemoDraft(
  draft: StartBookClubDraft,
  t: TFunction,
  owner: Steward = UNNAMED_OWNER,
): CommunityDraft {
  return {
    stewards: [owner],
    welcomeMessage: "",
    tint: "coral",
    avatarImageUrl: "",
    invites: [],
    name: draft.name.trim(),
    nowReading: bookTitle(draft),
    // The demo detail page prints a non-empty tagline as a chip and again as
    // the first post, so the opening line lives in the purpose alone.
    tagline: "",
    purpose: startingWithLine(draft, t),
    whoFor: whoForLine(t),
    type: "arts",
    accessTier: draft.accessTier,
    rosterVisible: true,
    features: [...BOOK_CLUB_FEATURES],
    rules: [],
    tags: bookClubTags(draft.format),
    coverImageUrl: draft.coverImageUrl,
    handle: bookClubHandle(draft),
    consent: true,
  };
}

/** The three format chips, in the order the form shows them. */
export const BOOK_CLUB_FORMATS: readonly Format[] = ["irl", "online", "either"];

/** Whether a format meets somewhere, so the form asks for a city. */
export function isMeetingInPerson(format: Format): boolean {
  return format !== "online";
}
