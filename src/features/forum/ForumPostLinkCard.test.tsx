import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { TestProviders } from "../../test/TestProviders";
import { ForumPostLinkCard } from "./ForumPostLinkCard";
import type { ForumPostLink } from "./forumPostLink";

vi.mock("../studio/share/LazyStudioShareCard", () => ({
  LazyStudioShareCard: () => <div data-testid="studio-share-card" />,
}));
vi.mock("../cinema/share/LazyCinemaShareCard", () => ({
  LazyCinemaShareCard: ({ url }: { url: string }) => (
    <div data-testid="cinema-share-card" data-url={url} />
  ),
}));

const STUDIO_LINK: ForumPostLink = {
  visibleText: "Diogo you'll want this one",
  cardLink: {
    kind: "studio",
    target: {
      kind: "track",
      id: "3f0c2a52-8d1e-4c6b-9a57-2b7f1e9d4c10",
      startAtSeconds: null,
    },
  },
  previewUrl: null,
};

const FILM_PATH = "/cinema/films/salt-water";

const FILM_LINK: ForumPostLink = {
  visibleText: "watch this one",
  cardLink: {
    kind: "cinema",
    target: { kind: "film", slug: "salt-water" },
    url: FILM_PATH,
  },
  previewUrl: null,
};

function renderCard(isEnabled: boolean, link: ForumPostLink = STUDIO_LINK) {
  return render(
    <TestProviders>
      <ForumPostLinkCard link={link} isEnabled={isEnabled} />
    </TestProviders>,
  );
}

describe("ForumPostLinkCard with a Studio link", () => {
  it("holds the fixed frame and loads nothing until the post is enabled", () => {
    const { container } = renderCard(false);
    expect(screen.queryByTestId("studio-share-card")).toBeNull();
    const frame = container.querySelector('[data-studio-share-frame="post"]');
    expect(frame).not.toBeNull();
    expect(frame?.querySelector('[aria-hidden="true"]')).not.toBeNull();
  });

  it("mounts the Studio card once the post is enabled", () => {
    renderCard(true);
    expect(screen.getByTestId("studio-share-card")).toBeInTheDocument();
  });
});

describe("ForumPostLinkCard with a Cinema film link", () => {
  it("holds the film card's fixed frame and loads nothing until the post is enabled", () => {
    const { container } = renderCard(false, FILM_LINK);
    expect(screen.queryByTestId("cinema-share-card")).toBeNull();
    expect(
      container.querySelector('[data-cinema-share-frame="post"]'),
    ).not.toBeNull();
  });

  it("mounts the film card once the post is enabled", () => {
    renderCard(true, FILM_LINK);
    expect(screen.getByTestId("cinema-share-card")).toHaveAttribute(
      "data-url",
      FILM_PATH,
    );
  });
});
