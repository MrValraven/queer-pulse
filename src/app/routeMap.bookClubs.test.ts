import { describe, expect, it } from "vitest";
import {
  bookClubPath,
  bookClubPostPath,
  communityDirectoryPath,
  communityHref,
  communityPostHref,
} from "./routeMap";

describe("book club routes", () => {
  it("builds book club paths", () => {
    expect(bookClubPath("x")).toBe("/book-club/x");
    expect(bookClubPostPath("x", "p")).toBe("/book-club/x/post/p");
  });

  it("picks the prefix from the kind", () => {
    expect(communityHref({ kind: "book_club", slug: "x" })).toBe(
      "/book-club/x",
    );
    expect(communityHref({ kind: "community", slug: "x" })).toBe(
      "/community/x",
    );
  });

  it("treats a missing kind as a community link", () => {
    expect(communityHref({ slug: "x" })).toBe("/community/x");
    expect(communityHref({ kind: null, slug: "x" })).toBe("/community/x");
  });

  it("builds kind-aware post links", () => {
    expect(
      communityPostHref({ kind: "book_club", slug: "x", postId: "p" }),
    ).toBe("/book-club/x/post/p");
    expect(communityPostHref({ slug: "x", postId: "p" })).toBe(
      "/community/x/post/p",
    );
  });

  it("names each kind's directory", () => {
    expect(communityDirectoryPath("book_club")).toBe("/book-clubs");
    expect(communityDirectoryPath("community")).toBe("/communities");
    expect(communityDirectoryPath(undefined)).toBe("/communities");
  });
});
