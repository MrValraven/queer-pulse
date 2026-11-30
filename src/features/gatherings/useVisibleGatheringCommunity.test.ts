import { describe, expect, it } from "vitest";
import type { Membership } from "../communities/membership.types";
import { resolveEventCommunityKind } from "./useVisibleGatheringCommunity";

function membershipOf(kind: "community" | "book_club"): Membership {
  return { kind } as Membership;
}

describe("resolveEventCommunityKind", () => {
  it("resolves an event community kind from the membership map", () => {
    const memberships = { x: membershipOf("book_club") };
    expect(resolveEventCommunityKind({ slug: "x" }, memberships)).toBe(
      "book_club",
    );
    expect(resolveEventCommunityKind({ slug: "unknown" }, memberships)).toBe(
      "community",
    );
  });

  it("prefers the kind the server sent over the membership map", () => {
    const memberships = { x: membershipOf("community") };
    expect(
      resolveEventCommunityKind({ slug: "x", kind: "book_club" }, memberships),
    ).toBe("book_club");
  });

  it("reads a membership with no kind as a community", () => {
    expect(
      resolveEventCommunityKind({ slug: "x" }, { x: {} as Membership }),
    ).toBe("community");
  });
});
