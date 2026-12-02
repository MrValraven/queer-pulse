import type { InfiniteData } from "@tanstack/react-query";
import { describe, expect, it } from "vitest";
import type {
  AdminCinemaAccessRequest,
  AdminCinemaAccessRequestPage,
} from "../../cinema/api/cinema.types";
import { cinemaAccessRequestPagesWithout } from "./cinemaAdminAccess.api";

function requestRow(id: string): AdminCinemaAccessRequest {
  return {
    id,
    member: { id: `member-${id}`, slug: id, displayName: id, avatarUrl: null },
    requestedAt: "2026-11-01T10:00:00.000Z",
    isFromInvite: false,
  };
}

function pagesOf(): InfiniteData<AdminCinemaAccessRequestPage, string | null> {
  return {
    pageParams: [null, "cursor-2"],
    pages: [
      {
        items: [requestRow("a"), requestRow("b")],
        nextCursor: "cursor-2",
        totalCount: 31,
      },
      { items: [requestRow("c")], nextCursor: null, totalCount: 31 },
    ],
  };
}

describe("cinemaAccessRequestPagesWithout", () => {
  it("drops removed rows and lowers every page's total", () => {
    const result = cinemaAccessRequestPagesWithout(
      pagesOf(),
      (request) => request.id === "b",
    );
    expect(
      result?.pages.map((page) => page.items.map((row) => row.id)),
    ).toEqual([["a"], ["c"]]);
    expect(result?.pages.map((page) => page.totalCount)).toEqual([30, 30]);
    expect(result?.pageParams).toEqual([null, "cursor-2"]);
  });

  it("returns the same object when nothing matched", () => {
    const data = pagesOf();
    expect(cinemaAccessRequestPagesWithout(data, () => false)).toBe(data);
  });

  it("returns undefined for an empty cache", () => {
    expect(cinemaAccessRequestPagesWithout(undefined, () => true)).toBe(
      undefined,
    );
  });
});
