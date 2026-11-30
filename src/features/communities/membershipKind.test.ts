import { beforeEach, describe, expect, it } from "vitest";
import { isBookClubMembership, membershipKind } from "./membershipKind";
import {
  createCommunityRecord,
  resetCreatedCommunities,
} from "./startCommunity/createdCommunities.store";
import {
  emptyDraft,
  ownerStewardFrom,
} from "./startCommunity/useCommunityForm";

const draft = {
  ...emptyDraft(ownerStewardFrom(null)),
  name: "Lisbon Readers",
  handle: "lisbon-readers",
};

describe("membershipKind", () => {
  beforeEach(() => {
    resetCreatedCommunities();
  });

  it("reads a demo book club membership from the created store", () => {
    const record = createCommunityRecord(draft, "me", "book_club");
    const membership = { role: "owner" as const, joinedAt: "" };
    expect(membershipKind(record.slug, membership, true)).toBe("book_club");
    expect(isBookClubMembership(record.slug, membership, true)).toBe(true);
  });

  it("trusts the live kind", () => {
    expect(
      membershipKind(
        "x",
        { role: "member", joinedAt: "", kind: "book_club" },
        false,
      ),
    ).toBe("book_club");
  });

  it("reads an unknown live membership as a community", () => {
    // Live mode never consults the demo store, even for a slug it holds.
    const record = createCommunityRecord(draft, "me", "book_club");
    expect(
      membershipKind(record.slug, { role: "member", joinedAt: "" }, false),
    ).toBe("community");
    expect(
      isBookClubMembership("x", { role: "member", joinedAt: "" }, true),
    ).toBe(false);
  });
});
