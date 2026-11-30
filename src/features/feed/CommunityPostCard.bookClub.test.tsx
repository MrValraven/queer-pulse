import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { awaitCatalog } from "../../test/awaitCatalog";
import { TestProviders } from "../../test/TestProviders";
import type { CommunityKind } from "../communities/api/communities.api";
import { CommunityPostCard } from "./CommunityPostCard";
import type { FeedPost } from "./feed.data";

const bookClubPost: FeedPost = {
  id: "p",
  slug: "jonas",
  authorName: "Jonas Silva",
  authorInitials: "JS",
  authorTint: "jade",
  time: "2h",
  context: "Sapphic Readers",
  body: "Chapter three had me in tears",
  likeCount: 1,
  replies: [],
  link: "/book-club/x/post/p",
};

async function renderCard(communityKind: CommunityKind | null) {
  render(
    <TestProviders>
      <CommunityPostCard post={bookClubPost} communityKind={communityKind} />
    </TestProviders>,
  );
  await awaitCatalog("communities", "feed");
}

describe("CommunityPostCard book club", () => {
  it("labels a book club post and links it under /book-club", async () => {
    await renderCard("book_club");
    expect(screen.getByText("Book club")).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: /Sapphic Readers/ }),
    ).toHaveAttribute("href", "/book-club/x");
  });

  it("reads the community path out of a book club permalink", async () => {
    await renderCard("book_club");
    const communityLink = screen.getByRole("link", { name: /Sapphic Readers/ });
    expect(communityLink).toHaveAttribute("href", "/book-club/x");
    expect(communityLink).not.toHaveAttribute("href", bookClubPost.link);
  });

  it("draws no tag on a post from a community", async () => {
    await renderCard(null);
    expect(screen.queryByText("Book club")).toBeNull();
  });
});
