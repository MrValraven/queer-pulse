import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { TestProviders } from "../../test/TestProviders";
import { awaitCatalog } from "../../test/awaitCatalog";
import type { CommunityKind } from "./api/communities.api";
import { CommunityKindProvider } from "./CommunityKindProvider";
import { PulseFeedList } from "./PulseFeedList";

const IDLE_PAGING = {
  hasNextPage: false,
  fetchNextPage: vi.fn(),
  isFetchingNextPage: false,
};

function renderEmptyFeed(kind: CommunityKind) {
  render(
    <TestProviders>
      <CommunityKindProvider kind={kind}>
        <PulseFeedList
          pinnedPosts={[]}
          feed={[]}
          isFeedEmpty
          isMember={false}
          paging={IDLE_PAGING}
          postProps={{} as Parameters<typeof PulseFeedList>[0]["postProps"]}
          momentAgo={() => ""}
        />
      </CommunityKindProvider>
    </TestProviders>,
  );
}

describe("Pulse tab copy for a book club", () => {
  it("words the Pulse empty state for a book club", async () => {
    renderEmptyFeed("book_club");
    await awaitCatalog("communities");

    expect(
      screen.getByText(
        "This book club has not posted yet. Join to be part of what comes next.",
      ),
    ).toBeInTheDocument();
    expect(screen.queryByText(/This community has not posted yet/)).toBeNull();
  });

  it("keeps the community line for a community", async () => {
    renderEmptyFeed("community");
    await awaitCatalog("communities");

    expect(
      screen.getByText(
        "This community has not posted yet. Join to be part of what comes next.",
      ),
    ).toBeInTheDocument();
  });
});
