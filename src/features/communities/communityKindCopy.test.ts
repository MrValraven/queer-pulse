import { describe, expect, it, vi } from "vitest";
import type { TFunction } from "../../shared/i18n/types";
import {
  bookClubCopyKey,
  kindCopyKey,
  withKindCopy,
} from "./communityKindCopy";
import {
  communityOptionLabel,
  matchesKindFilter,
  readCommunityKind,
} from "./communityKind";

const baseKey = "communities:detail.breadcrumb";
const variantKey = "communities:bookClub.detail.breadcrumb";

function makeEcho() {
  return vi.fn<TFunction>((key) => key);
}

describe("community kind copy", () => {
  it("inserts bookClub after the namespace", () => {
    expect(bookClubCopyKey(baseKey)).toBe(variantKey);
    expect(bookClubCopyKey("detail.breadcrumb")).toBe(
      "bookClub.detail.breadcrumb",
    );
  });

  it("swaps a listed key on a book club", () => {
    expect(kindCopyKey(baseKey, "book_club", new Set([baseKey]))).toBe(
      variantKey,
    );
  });

  it("falls back to the base key when no variant is listed", () => {
    expect(kindCopyKey(baseKey, "book_club", new Set())).toBe(baseKey);
  });

  it("never swaps on a community", () => {
    expect(kindCopyKey(baseKey, "community", new Set([baseKey]))).toBe(baseKey);
    expect(kindCopyKey(baseKey, undefined, new Set([baseKey]))).toBe(baseKey);
  });

  it("wraps t so values still interpolate", () => {
    const echo = makeEcho();
    const translate = withKindCopy(echo, "book_club", new Set([baseKey]));
    translate(baseKey, { name: "A" });
    expect(echo).toHaveBeenCalledWith(variantKey, { name: "A" });
  });

  it("reads only an exact book_club as a book club", () => {
    expect(readCommunityKind("book_club")).toBe("book_club");
    expect(readCommunityKind("BOOK_CLUB")).toBe("community");
    expect(readCommunityKind(1)).toBe("community");
    expect(readCommunityKind(undefined)).toBe("community");
  });

  it("labels a book club option", () => {
    const echo = makeEcho();
    communityOptionLabel("Readers", "book_club", echo);
    expect(echo).toHaveBeenCalledWith("communities:kind.bookClubOption", {
      name: "Readers",
    });
    expect(communityOptionLabel("Readers", "community", makeEcho())).toBe(
      "Readers",
    );
  });

  it("matches kind filters", () => {
    expect(matchesKindFilter(undefined, undefined)).toBe(true);
    expect(matchesKindFilter("book_club", undefined)).toBe(false);
    expect(matchesKindFilter("book_club", "any")).toBe(true);
    expect(matchesKindFilter("book_club", "book_club")).toBe(true);
    expect(matchesKindFilter(null, "book_club")).toBe(false);
  });
});
