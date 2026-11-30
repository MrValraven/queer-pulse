import { beforeEach, describe, expect, it } from "vitest";
import {
  createCommunityRecord,
  createdCommunityKind,
  resetCreatedCommunities,
} from "./createdCommunities.store";
import { emptyDraft, ownerStewardFrom } from "./useCommunityForm";

const bookClubDraft = {
  ...emptyDraft(ownerStewardFrom(null)),
  name: "Porto Readers",
  handle: "porto-readers",
  nowReading: "Orlando",
};

describe("createdCommunities.store kind", () => {
  beforeEach(() => {
    resetCreatedCommunities();
  });

  it("records the kind on a created community", () => {
    const record = createCommunityRecord(bookClubDraft, "me", "book_club");
    expect(record.kind).toBe("book_club");
    expect(createdCommunityKind(record.slug)).toBe("book_club");
    expect(createdCommunityKind("nobody-founded-this")).toBeNull();
  });

  it("records a community when no kind is given", () => {
    const record = createCommunityRecord(
      { ...bookClubDraft, name: "Porto Runners", handle: "porto-runners" },
      "me",
    );
    expect(record.kind).toBe("community");
    expect(createdCommunityKind(record.slug)).toBe("community");
  });

  it("empties the store on reset", () => {
    const record = createCommunityRecord(bookClubDraft, "me", "book_club");
    resetCreatedCommunities();
    expect(createdCommunityKind(record.slug)).toBeNull();
  });
});
