import { beforeEach, describe, expect, it } from "vitest";
import {
  emptyBookClubDraft,
  type StartBookClubDraft,
} from "./startBookClub.model";
import {
  clearBookClubDraft,
  clearStoredBookClubDrafts,
  readBookClubDraft,
  writeBookClubDraft,
} from "./bookClubDraftStorage";

const anaDraft: StartBookClubDraft = {
  ...emptyBookClubDraft("Lisbon"),
  name: "Sunday Readers",
  book: "Orlando",
  format: "either",
};

const beaDraft: StartBookClubDraft = {
  ...emptyBookClubDraft("Lisbon"),
  name: "Porto Poetry",
  book: "Ariel",
  format: "online",
  accessTier: "public",
};

beforeEach(() => {
  window.localStorage.clear();
});

describe("bookClubDraftStorage", () => {
  it("round-trips a draft per member", () => {
    writeBookClubDraft("ana", anaDraft);
    writeBookClubDraft("bea", beaDraft);
    expect(readBookClubDraft("ana")).toEqual(anaDraft);
    expect(readBookClubDraft("bea")).toEqual(beaDraft);
    expect(
      window.localStorage.getItem("qp.book-club-draft.ana"),
    ).not.toBeNull();

    clearBookClubDraft("ana");
    expect(readBookClubDraft("ana")).toBeNull();
    expect(readBookClubDraft("bea")).toEqual(beaDraft);
  });

  it("ignores a malformed entry", () => {
    window.localStorage.setItem("qp.book-club-draft.ana", "{");
    expect(readBookClubDraft("ana")).toBeNull();
    window.localStorage.setItem(
      "qp.book-club-draft.ana",
      JSON.stringify({ ...anaDraft, format: "somewhere" }),
    );
    expect(readBookClubDraft("ana")).toBeNull();
  });

  it("clears every book club draft", () => {
    writeBookClubDraft("ana", anaDraft);
    writeBookClubDraft("bea", beaDraft);
    window.localStorage.setItem("qp.theme", "dark");

    clearStoredBookClubDrafts();

    expect(readBookClubDraft("ana")).toBeNull();
    expect(readBookClubDraft("bea")).toBeNull();
    expect(window.localStorage.getItem("qp.theme")).toBe("dark");
  });
});
