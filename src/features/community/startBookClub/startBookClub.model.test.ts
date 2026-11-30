import { describe, expect, it } from "vitest";
import type { TFunction } from "../../../shared/i18n/types";
import {
  bookClubCreateDto,
  bookClubDemoDraft,
  bookClubTags,
  defaultBookClubCity,
  emptyBookClubDraft,
  missingBookClubFields,
  type StartBookClubDraft,
} from "./startBookClub.model";

/** Echoes the key and its book, so a test can read which line was asked for. */
const echoTranslate: TFunction = (key, options) =>
  `${key}|${String(options?.book ?? "")}`;

const EMPTY_BOOK_CLUB_DRAFT = emptyBookClubDraft("Lisbon");

function draftWith(patch: Partial<StartBookClubDraft>): StartBookClubDraft {
  return { ...EMPTY_BOOK_CLUB_DRAFT, ...patch };
}

describe("startBookClub.model", () => {
  it("asks for a name and a book", () => {
    expect(missingBookClubFields(EMPTY_BOOK_CLUB_DRAFT)).toEqual([
      "name",
      "book",
    ]);
    expect(
      missingBookClubFields(draftWith({ name: "Sunday Readers", book: "   " })),
    ).toEqual(["book"]);
  });

  it("maps either to both format tags and online", () => {
    expect(bookClubTags("either")).toEqual([
      "in-person-meetups",
      "virtual-online",
    ]);
    expect(bookClubTags("irl")).toEqual(["in-person-meetups"]);
    expect(bookClubTags("online")).toEqual(["virtual-online"]);
    const createDto = bookClubCreateDto(
      draftWith({ name: "Sunday Readers", book: "Orlando", format: "either" }),
      echoTranslate,
    );
    expect(createDto.isOnline).toBe(true);
    expect(createDto.city).toBe("Lisbon");
    expect(createDto.tags).toEqual(["in-person-meetups", "virtual-online"]);
  });

  it("keeps no city for an online club", () => {
    const createDto = bookClubCreateDto(
      draftWith({
        name: "Sunday Readers",
        book: "Orlando",
        format: "online",
        city: "Porto",
      }),
      echoTranslate,
    );
    expect(createDto.city).toBeNull();
    expect(createDto.isOnline).toBe(true);
  });

  it("fills the create defaults", () => {
    const createDto = bookClubCreateDto(
      draftWith({ name: " Sunday Readers ", book: " Orlando " }),
      echoTranslate,
    );
    expect(createDto.kind).toBe("book_club");
    expect(createDto.name).toBe("Sunday Readers");
    expect(createDto.type).toBe("arts");
    expect(createDto.features).toEqual(["discussion", "events", "roster"]);
    expect(createDto.rules).toEqual([]);
    expect(createDto.accessTier).toBe("request");
    expect(createDto.rosterVisible).toBe(true);
    expect(createDto.nowReading).toBe("Orlando");
    expect(createDto.isOnline).toBe(false);
    expect(createDto.coverImageUrl).toBeNull();
    expect(createDto.tagline).toBe(
      "communities:bookClub.start.default.startingWith|Orlando",
    );
    expect(createDto.purpose).toBe(
      "communities:bookClub.start.default.whoFor|Orlando",
    );
    expect(createDto.whoFor).toBe(
      "communities:bookClub.detail.nextEvent.openToAllMembers|",
    );
    expect(
      new Set([createDto.tagline, createDto.purpose, createDto.whoFor]).size,
    ).toBe(3);
  });

  it("keeps the opening line in the demo purpose alone", () => {
    const demoDraft = bookClubDemoDraft(
      draftWith({ name: "Sunday Readers", book: "Orlando" }),
      echoTranslate,
    );
    expect(demoDraft.tagline).toBe("");
    expect(demoDraft.purpose).toBe(
      "communities:bookClub.start.default.startingWith|Orlando",
    );
    expect(demoDraft.whoFor).not.toBe(demoDraft.purpose);
  });

  it("starts the city in the spelling of the app language", () => {
    expect(defaultBookClubCity("en")).toBe("Lisbon");
    expect(defaultBookClubCity("pt")).toBe("Lisboa");
    expect(emptyBookClubDraft(defaultBookClubCity("pt")).city).toBe("Lisboa");
  });

  it("derives the handle from the name when empty", () => {
    const sundayDraft = draftWith({ name: "Sunday Readers", book: "Orlando" });
    expect(bookClubCreateDto(sundayDraft, echoTranslate).handle).toBe(
      "sunday-readers",
    );
    expect(bookClubDemoDraft(sundayDraft, echoTranslate).handle).toBe(
      "sunday-readers",
    );
    expect(
      bookClubCreateDto(
        draftWith({ ...sundayDraft, handle: "sapphic-sundays" }),
        echoTranslate,
      ).handle,
    ).toBe("sapphic-sundays");
  });
});
