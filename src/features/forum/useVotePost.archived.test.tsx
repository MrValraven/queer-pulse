import type { ReactNode } from "react";
import { renderHook, waitFor } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { awaitCatalog } from "../../test/awaitCatalog";
import { TestProviders } from "../../test/TestProviders";
import { ApiError } from "../../shared/api/client";
import { forum as forumCatalogEn } from "../../shared/i18n/catalogs/en/forum";
import { votePost } from "./api/forum.api";
import { useVotePost } from "./api/useForumMutations";

/**
 * ENG-751, D1: a post vote in an archived community answers 409 with
 * `COMMUNITY_ARCHIVED`, the one code every archived write sends. The vote
 * hook owns its error UI, so the member reads the forum's archive line from
 * `forumErrors.ts`, the one replies and poll votes already show.
 */

const { showToastMock, mockDemoMode } = vi.hoisted(() => ({
  showToastMock: vi.fn(),
  mockDemoMode: { current: false },
}));
vi.mock("../../shared/components/feedback/useToast", () => ({
  useToast: () => ({ showToast: showToastMock }),
}));
vi.mock("../../app/providers/DemoModeProvider", async (importOriginal) => ({
  ...(await importOriginal<
    typeof import("../../app/providers/DemoModeProvider")
  >()),
  useDemoMode: () => ({ demoMode: mockDemoMode.current }),
}));
vi.mock("./api/forum.api", async (importOriginal) => ({
  ...(await importOriginal<typeof import("./api/forum.api")>()),
  votePost: vi.fn(),
}));

const wrapper = ({ children }: { children: ReactNode }) => (
  <TestProviders>{children}</TestProviders>
);

beforeEach(() => {
  mockDemoMode.current = false;
  showToastMock.mockReset();
  vi.mocked(votePost).mockReset();
});

describe("useVotePost refusals", () => {
  it("toasts the archive line when the community is archived", async () => {
    vi.mocked(votePost).mockRejectedValue(
      new ApiError(409, "This community has been archived. It is read-only.", {
        code: "COMMUNITY_ARCHIVED",
      }),
    );
    const { result } = renderHook(() => useVotePost(), { wrapper });
    await awaitCatalog("forum");

    result.current.vote("post-42", 1);

    await waitFor(() =>
      expect(showToastMock).toHaveBeenCalledWith(
        forumCatalogEn["error.archived"],
        "error",
      ),
    );
  });

  it("makes no request and shows no toast in demo mode", async () => {
    mockDemoMode.current = true;
    const { result } = renderHook(() => useVotePost(), { wrapper });

    result.current.vote("post-42", 1);

    await waitFor(() => expect(result.current.isPending).toBe(false));
    expect(votePost).not.toHaveBeenCalled();
    expect(showToastMock).not.toHaveBeenCalled();
  });
});
