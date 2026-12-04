import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import type { CinemaShareCardProps } from "../../../features/cinema/share/LazyCinemaShareCard";
import type { StudioShareCardProps } from "../../../features/studio/share/LazyStudioShareCard";
import { TestProviders } from "../../../test/TestProviders";
import type { CinemaPostLink, PostLink, StudioPostLink } from "./postLinkCards";
import { PostLinkCardList, type PostLinkCardFrame } from "./PostLinkCardList";

vi.mock("../../../features/studio/share/LazyStudioShareCard", () => ({
  LazyStudioShareCard: ({ target, surface }: StudioShareCardProps) => (
    <div
      data-testid="studio-share-card"
      data-kind={target.kind}
      data-surface={surface}
    />
  ),
}));

vi.mock("../../../features/cinema/share/LazyCinemaShareCard", () => ({
  LazyCinemaShareCard: ({ target, url, surface }: CinemaShareCardProps) => (
    <div
      data-testid="cinema-share-card"
      data-kind={target.kind}
      data-url={url}
      data-surface={surface}
    />
  ),
}));

const RELEASE_ID = "3f0c2a52-8d1e-4c6b-9a57-2b7f1e9d4c10";
const FILM_PATH = "/cinema/films/salt-water";

const releaseLink: StudioPostLink = {
  kind: "studio",
  target: { kind: "release", id: RELEASE_ID, startAtSeconds: null },
};

const filmLink: CinemaPostLink = {
  kind: "cinema",
  target: { kind: "film", slug: "salt-water" },
  url: FILM_PATH,
};

const SHARE_CARD_TEST_ID = /^(studio|cinema)-share-card$/;

function renderCardList({
  links = [releaseLink, filmLink],
  frame,
  isInteractive,
  shouldLoad,
}: {
  links?: readonly PostLink[];
  frame?: PostLinkCardFrame;
  isInteractive?: boolean;
  shouldLoad?: boolean;
} = {}) {
  return render(
    <TestProviders>
      <div data-testid="card-list">
        <PostLinkCardList
          links={links}
          frame={frame}
          isInteractive={isInteractive}
          shouldLoad={shouldLoad}
        />
      </div>
    </TestProviders>,
  );
}

function renderedCardTestIds(): (string | null)[] {
  return screen
    .getAllByTestId(SHARE_CARD_TEST_ID)
    .map((card) => card.getAttribute("data-testid"));
}

describe("PostLinkCardList in the post frame", () => {
  it("renders the Studio card and then the Cinema card", () => {
    renderCardList();
    expect(renderedCardTestIds()).toEqual([
      "studio-share-card",
      "cinema-share-card",
    ]);
  });

  it("renders each lazy card on the post surface with its link", () => {
    renderCardList({ frame: "post" });
    const studioCard = screen.getByTestId("studio-share-card");
    const cinemaCard = screen.getByTestId("cinema-share-card");
    expect(studioCard).toHaveAttribute("data-kind", "release");
    expect(studioCard).toHaveAttribute("data-surface", "post");
    expect(cinemaCard).toHaveAttribute("data-kind", "film");
    expect(cinemaCard).toHaveAttribute("data-url", FILM_PATH);
    expect(cinemaCard).toHaveAttribute("data-surface", "post");
  });

  it("keeps the frame interactive by default", () => {
    renderCardList();
    const studioFrame = screen.getByTestId("studio-share-card").parentElement;
    const cinemaFrame = screen.getByTestId("cinema-share-card").parentElement;
    expect(studioFrame).not.toHaveAttribute("inert");
    expect(cinemaFrame).not.toHaveAttribute("inert");
  });

  it("makes every frame inert when the list is not interactive", () => {
    renderCardList({ isInteractive: false });
    const studioFrame = screen.getByTestId("studio-share-card").parentElement;
    const cinemaFrame = screen.getByTestId("cinema-share-card").parentElement;
    expect(studioFrame).toHaveAttribute("inert");
    expect(cinemaFrame).toHaveAttribute("inert");
  });

  it("loads no lazy card while it should not load", () => {
    renderCardList({ shouldLoad: false });
    expect(screen.queryAllByTestId(SHARE_CARD_TEST_ID)).toEqual([]);
  });
});

describe("PostLinkCardList in the bare frame", () => {
  it("renders the Studio card and then the Cinema card", () => {
    renderCardList({ frame: "bare" });
    expect(renderedCardTestIds()).toEqual([
      "studio-share-card",
      "cinema-share-card",
    ]);
  });

  it("renders each lazy card on the post surface with no frame around it", () => {
    renderCardList({ frame: "bare" });
    const cardList = screen.getByTestId("card-list");
    const studioCard = screen.getByTestId("studio-share-card");
    const cinemaCard = screen.getByTestId("cinema-share-card");
    expect(studioCard).toHaveAttribute("data-surface", "post");
    expect(cinemaCard).toHaveAttribute("data-surface", "post");
    expect(cinemaCard).toHaveAttribute("data-url", FILM_PATH);
    expect(studioCard.parentElement).toBe(cardList);
    expect(cinemaCard.parentElement).toBe(cardList);
  });
});

describe("PostLinkCardList with no links", () => {
  it("renders nothing", () => {
    renderCardList({ links: [] });
    expect(screen.getByTestId("card-list")).toBeEmptyDOMElement();
  });
});
