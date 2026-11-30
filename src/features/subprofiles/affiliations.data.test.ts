import { describe, expect, it } from "vitest";
import { affiliationHref } from "./affiliations.data";
import type { AffiliationDTO } from "./api/subprofiles.api";

function affiliationOf(overrides: Partial<AffiliationDTO>): AffiliationDTO {
  return {
    targetType: "community",
    targetSlug: "sapphic-readers",
    role: "member",
    name: "Sapphic Readers",
    imageUrl: null,
    ...overrides,
  };
}

describe("affiliationHref", () => {
  it("links a book club affiliation under /book-club", () => {
    expect(affiliationHref(affiliationOf({ kind: "book_club" }))).toBe(
      "/book-club/sapphic-readers",
    );
  });

  it("links a community affiliation under /community", () => {
    expect(affiliationHref(affiliationOf({ kind: "community" }))).toBe(
      "/community/sapphic-readers",
    );
  });

  it("treats a missing kind as a community link", () => {
    expect(affiliationHref(affiliationOf({}))).toBe(
      "/community/sapphic-readers",
    );
  });
});
