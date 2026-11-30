import type { ReactNode } from "react";
import { renderHook } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { TestProviders } from "../../test/TestProviders";
import { awaitCatalog } from "../../test/awaitCatalog";
import { CommunityKindProvider } from "./CommunityKindProvider";
import { useCommunityCopy } from "./useCommunityCopy";

const listedKey = "communities:detail.breadcrumb";

vi.mock("./communityKindCopy.data", () => ({
  BOOK_CLUB_COPY_KEYS: new Set(["communities:detail.breadcrumb"]),
}));

describe("useCommunityCopy", () => {
  it("returns community copy outside a provider", async () => {
    const { result } = renderHook(() => useCommunityCopy(), {
      wrapper: ({ children }: { children: ReactNode }) => (
        <TestProviders>{children}</TestProviders>
      ),
    });
    await awaitCatalog("communities");
    expect(result.current.kind).toBe("community");
    expect(result.current.copyKey(listedKey)).toBe(listedKey);
  });

  it("returns the variant under a book club provider", async () => {
    const { result } = renderHook(() => useCommunityCopy(), {
      wrapper: ({ children }: { children: ReactNode }) => (
        <TestProviders>
          <CommunityKindProvider kind="book_club">
            {children}
          </CommunityKindProvider>
        </TestProviders>
      ),
    });
    await awaitCatalog("communities");
    expect(result.current.kind).toBe("book_club");
    expect(result.current.copyKey(listedKey)).toBe(
      "communities:bookClub.detail.breadcrumb",
    );
  });
});
