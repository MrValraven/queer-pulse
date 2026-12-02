import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { TestProviders } from "../../test/TestProviders";
import type { HubPost } from "../communities/HubPulseCard";
import { CommunityPostCard } from "./CommunityPostCard";
import type { FeedPost } from "./feed.data";

vi.mock("../cinema/share/LazyCinemaShareCard", () => ({
  LazyCinemaShareCard: ({
    target,
    url,
    surface,
  }: {
    target: { slug: string };
    url: string;
    surface: string;
  }) => (
    <div
      data-testid="lazy-cinema-share-card"
      data-slug={target.slug}
      data-url={url}
      data-surface={surface}
    />
  ),
}));

vi.mock("../studio/share/LazyStudioShareCard", () => ({
  LazyStudioShareCard: () => <div data-testid="studio-card" />,
}));

const RELEASE_ID = "3f0c2a52-8d1e-4c6b-9a57-2b7f1e9d4c10";

const livePost: FeedPost = {
  id: "post-1",
  slug: "jonas",
  authorName: "Jonas Silva",
  authorInitials: "JS",
  authorTint: "jade",
  time: "2h",
  context: "Trans & Non-Binary Hub",
  body: "come watch /cinema/films/salt-water tonight",
  likeCount: 3,
  replies: [],
  link: "/community/trans-hub/post/post-1",
  cinemaLink: "/cinema/films/salt-water",
};

function renderCard(props: { post?: FeedPost; hub?: HubPost }) {
  return render(
    <TestProviders>
      <CommunityPostCard {...props} />
    </TestProviders>,
  );
}

describe("CommunityPostCard with a Cinema link", () => {
  it("takes the Cinema URL out of the post words and shows the card", () => {
    renderCard({ post: livePost });
    expect(screen.getByText("come watch tonight")).toBeVisible();
    expect(screen.queryByText(/salt-water/)).toBeNull();
    const card = screen.getByTestId("lazy-cinema-share-card");
    expect(card).toHaveAttribute("data-slug", "salt-water");
    expect(card).toHaveAttribute("data-url", "/cinema/films/salt-water");
    expect(card).toHaveAttribute("data-surface", "post");
  });

  it("shows the Studio card and the Cinema card when a post has both", () => {
    renderCard({
      post: {
        ...livePost,
        body:
          "two things /cinema/films/salt-water and https://queerpulse.com/studio/album?id=" +
          RELEASE_ID,
        studioLink: `/studio/album?id=${RELEASE_ID}`,
      },
    });
    expect(screen.getByTestId("studio-card")).toBeInTheDocument();
    expect(screen.getByTestId("lazy-cinema-share-card")).toBeInTheDocument();
  });

  it("leaves a post without a film link as it was", () => {
    renderCard({
      post: { ...livePost, body: "see you Sunday", cinemaLink: null },
    });
    expect(screen.getByText("see you Sunday")).toBeInTheDocument();
    expect(screen.queryByTestId("lazy-cinema-share-card")).toBeNull();
  });

  it("finds the film link in a demo hub post's full body", () => {
    renderCard({
      hub: {
        communityName: "Trans & Non-Binary Hub",
        communitySlug: "trans-hub",
        post: {
          id: "hub-p-cinema",
          author: { initials: "JS", name: "Jonas Silva", tint: "jade" },
          body: "movie night /cinema/films/salt-water",
          kind: "post",
          reactions: [{ key: "heart", count: 1 }],
          replies: [],
          time: "3h",
          communitySlug: "trans-hub",
        },
      },
    });
    expect(screen.getByText("movie night")).toBeInTheDocument();
    expect(screen.getByTestId("lazy-cinema-share-card")).toHaveAttribute(
      "data-slug",
      "salt-water",
    );
  });
});
