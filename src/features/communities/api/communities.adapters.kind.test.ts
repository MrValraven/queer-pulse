import { describe, expect, it } from "vitest";
import type { TFunction } from "../../../shared/i18n/types";
import {
  emptyDraft,
  ownerStewardFrom,
} from "../startCommunity/useCommunityForm";
import type { CommunityDraft } from "../startCommunity/startCommunity.data";
import {
  cardDtoToCommunity,
  draftToCreateDto,
  draftToUpdateDto,
} from "./communities.adapters";
import type { CommunityCardDTO } from "./communities.api";

// The stub echoes the key: these assertions are about the kind and the link.
const translate = ((key: string) => key) as TFunction;

function card(overrides: Partial<CommunityCardDTO> = {}): CommunityCardDTO {
  return {
    slug: "sapphic-readers",
    name: "Sapphic Readers",
    type: "social",
    tagline: "We read together",
    accessTier: "public",
    ref: "QP-C-0042",
    memberCount: 12,
    activeThisWeek: 2,
    postsThisWeek: 1,
    myRole: null,
    coverImageUrl: null,
    ...overrides,
  };
}

function draft(overrides: Partial<CommunityDraft> = {}): CommunityDraft {
  return {
    ...emptyDraft(ownerStewardFrom(null)),
    name: "Sapphic Readers",
    handle: "sapphic-readers",
    ...overrides,
  };
}

describe("the card adapter reads the kind", () => {
  it("reads a card with no kind as a community", () => {
    const community = cardDtoToCommunity(card(), translate);
    expect(community.kind).toBe("community");
    expect(community.href).toBe("/community/sapphic-readers");
  });

  it("links a book club card to /book-club", () => {
    const community = cardDtoToCommunity(
      card({ kind: "book_club" }),
      translate,
    );
    expect(community.kind).toBe("book_club");
    expect(community.href).toBe("/book-club/sapphic-readers");
  });
});

describe("the update payload names a book for a book club only", () => {
  it("sends the book on a book club update", () => {
    const patch = draftToUpdateDto(
      draft({ nowReading: " Orlando " }),
      "book_club",
    );
    expect(patch.nowReading).toBe("Orlando");
  });

  it("clears the book on a community update", () => {
    const patch = draftToUpdateDto(
      draft({ nowReading: "Orlando" }),
      "community",
    );
    expect(patch.nowReading).toBeNull();
  });
});

describe("a saved draft with a retired tag", () => {
  it("drops a retired tag id from a saved draft", () => {
    const created = draftToCreateDto(draft({ tags: ["book-club", "music"] }));
    expect(created.tags).toEqual(["music"]);
    const patch = draftToUpdateDto(draft({ tags: ["book-club", "music"] }));
    expect(patch.tags).toEqual(["music"]);
  });
});
