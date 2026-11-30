import { describe, expect, it } from "vitest";
import { kindGatePath, kindRedirectPath } from "./communityKindRedirect";

describe("kindRedirectPath", () => {
  it("returns null when the kinds agree", () => {
    expect(
      kindRedirectPath({
        routeKind: "book_club",
        loadedKind: "book_club",
        slug: "x",
        search: "?tab=about",
        hash: "",
      }),
    ).toBeNull();
    expect(
      kindRedirectPath({
        routeKind: "community",
        loadedKind: "community",
        slug: "x",
        search: "",
        hash: "",
      }),
    ).toBeNull();
  });

  it("redirects a book club loaded under /community and keeps the query", () => {
    expect(
      kindRedirectPath({
        routeKind: "community",
        loadedKind: "book_club",
        slug: "x",
        search: "?tab=modtools&mod=requests",
        hash: "#post-1",
      }),
    ).toBe("/book-club/x?tab=modtools&mod=requests#post-1");
  });

  it("redirects a post permalink to the book club prefix", () => {
    expect(
      kindRedirectPath({
        routeKind: "community",
        loadedKind: "book_club",
        slug: "x",
        postId: "p",
        search: "",
        hash: "",
      }),
    ).toBe("/book-club/x/post/p");
  });

  it("does not redirect a community route whose row carries no kind", () => {
    expect(
      kindRedirectPath({
        routeKind: "community",
        loadedKind: undefined,
        slug: "x",
        search: "",
        hash: "",
      }),
    ).toBeNull();
    expect(
      kindRedirectPath({
        routeKind: "community",
        loadedKind: null,
        slug: "x",
        search: "",
        hash: "",
      }),
    ).toBeNull();
  });

  it("sends a community loaded under /book-club back to /community", () => {
    expect(
      kindRedirectPath({
        routeKind: "book_club",
        loadedKind: "community",
        slug: "x",
        search: "?tab=events",
        hash: "",
      }),
    ).toBe("/community/x?tab=events");
    expect(
      kindRedirectPath({
        routeKind: "book_club",
        loadedKind: undefined,
        slug: "x",
        postId: "p",
        search: "",
        hash: "",
      }),
    ).toBe("/community/x/post/p");
  });

  it("builds the gate path per kind", () => {
    expect(kindGatePath("book_club", "x")).toBe("/book-clubs?gate=x");
    expect(kindGatePath("community", "x")).toBe("/communities?gate=x");
  });
});
