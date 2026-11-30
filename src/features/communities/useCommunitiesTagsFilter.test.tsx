import type { ReactNode } from "react";
import { renderHook } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { TestProviders } from "../../test/TestProviders";
import { useCommunitiesTagsFilter } from "./useCommunitiesTagsFilter";

function wrapperAt(url: string) {
  return function Wrapper({ children }: { children: ReactNode }) {
    return <TestProviders initialEntries={[url]}>{children}</TestProviders>;
  };
}

describe("useCommunitiesTagsFilter", () => {
  it("drops the retired book-club id from the URL filter", () => {
    const { result } = renderHook(() => useCommunitiesTagsFilter(), {
      wrapper: wrapperAt("/communities?tags=book-club,music"),
    });
    const [tagIds] = result.current;
    expect(tagIds).toEqual(["music"]);
  });
});
