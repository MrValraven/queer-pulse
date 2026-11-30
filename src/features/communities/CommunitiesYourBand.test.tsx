import { render, screen, waitFor } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { MotionProvider } from "../../app/providers/MotionProvider";
import { TestProviders } from "../../test/TestProviders";
import { awaitCatalog } from "../../test/awaitCatalog";
import { CommunitiesYourBand } from "./CommunitiesYourBand";
import type { CommunitiesHomeData } from "./useCommunitiesHomeData";

/** A live hub for a member whose only memberships are book clubs: no
 *  communities to list, and one book club with join requests waiting. */
function bookClubOnlyHomeData(): CommunitiesHomeData {
  return {
    isLoading: false,
    myCommunities: [],
    demo: {
      pulse: [],
      todos: [],
      upcoming: [],
      digest: { posts: 0, events: 0, joined: 0 },
    },
    live: {
      isLoading: false,
      isError: false,
      error: null,
      refetch: () => {},
      digest: null,
      pulse: [],
      upcoming: [],
      todos: [
        {
          slug: "sapphic-readers",
          name: "Sapphic Readers",
          kind: "book_club",
          requests: 2,
          reports: 0,
        },
      ],
      isModeratorSomewhere: true,
    },
  };
}

function renderBand(homeData: CommunitiesHomeData) {
  return render(
    <TestProviders>
      <MotionProvider>
        <CommunitiesYourBand
          homeData={homeData}
          isResolving={false}
          isShown={false}
          onShowOnlyJoined={vi.fn()}
        />
      </MotionProvider>
    </TestProviders>,
  );
}

describe("CommunitiesYourBand", () => {
  it("shows a book club's to-dos to a member of book clubs only", async () => {
    renderBand(bookClubOnlyHomeData());
    await awaitCatalog("communities");
    await waitFor(() =>
      expect(
        screen.getByRole("link", { name: "Sapphic Readers" }),
      ).toBeVisible(),
    );
    expect(screen.getByText("Needs your attention")).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: /2 .* Sapphic Readers/ }),
    ).toBeInTheDocument();
    // No communities to list: no "Your communities" heading and no button.
    expect(screen.queryByRole("heading", { level: 2 })).toBeNull();
    expect(screen.queryByRole("button", { name: /Show only/ })).toBeNull();
  });

  it("renders nothing for a member of book clubs with no to-dos", async () => {
    const homeData = bookClubOnlyHomeData();
    homeData.live!.todos = [];
    renderBand(homeData);
    await awaitCatalog("communities");
    expect(screen.queryByText("Needs your attention")).toBeNull();
    expect(screen.queryByRole("link", { name: "Sapphic Readers" })).toBeNull();
  });
});
