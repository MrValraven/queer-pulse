import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { TestProviders } from "../../test/TestProviders";
import type { Post } from "./community.model";
import { roleLookup } from "./communityPeople";
import { PulsePost } from "./PulsePost";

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

function makePost(body: string): Post {
  return {
    id: "post-cinema",
    author: { initials: "JS", name: "Jonas Silva", tint: "jade" },
    body,
    kind: "post",
    reactions: [{ key: "heart", count: 2 }],
    replies: [],
    createdAt: "2026-10-14T10:00:00.000Z",
    communitySlug: "trans-hub",
  };
}

function renderPost(body: string) {
  return render(
    <TestProviders>
      <PulsePost
        post={makePost(body)}
        roleOf={roleLookup([])}
        isMember
        viewer={null}
      />
    </TestProviders>,
  );
}

describe("PulsePost with a Cinema link", () => {
  it("cards a film link in a community timeline post", () => {
    renderPost("watch this /cinema/films/salt-water tonight");
    expect(screen.getByText("watch this tonight")).toBeInTheDocument();
    expect(screen.queryByText(/salt-water/)).toBeNull();
    const card = screen.getByTestId("lazy-cinema-share-card");
    expect(card).toHaveAttribute("data-slug", "salt-water");
    expect(card).toHaveAttribute("data-surface", "post");
  });

  it("shows no card for a post without a film link", () => {
    renderPost("see you Sunday");
    expect(screen.getByText("see you Sunday")).toBeInTheDocument();
    expect(screen.queryByTestId("lazy-cinema-share-card")).toBeNull();
  });
});
