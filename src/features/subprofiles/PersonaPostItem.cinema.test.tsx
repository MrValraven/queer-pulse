import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { TestProviders } from "../../test/TestProviders";
import type { CinemaShareCardProps } from "../cinema/share/LazyCinemaShareCard";
import type { PersonaPostView } from "./api/personaPosts.adapters";
import { PersonaPostItem } from "./PersonaPostItem";

vi.mock("../cinema/share/LazyCinemaShareCard", () => ({
  LazyCinemaShareCard: ({ target, url, surface }: CinemaShareCardProps) => (
    <div
      data-testid="cinema-card"
      data-slug={target.slug}
      data-url={url}
      data-surface={surface}
    />
  ),
}));

const FILM_URL = "https://queerpulse.com/cinema/films/salt-water";

const filmPost: PersonaPostView = {
  id: "post-film",
  body: "our short is streaming",
  linkUrl: FILM_URL,
  link: { href: FILM_URL, host: "queerpulse.com" },
  imageUrl: null,
  createdAt: new Date().toISOString(),
  editedAt: null,
  isEdited: false,
  canEdit: false,
};

function renderItem(isInteractive: boolean) {
  return render(
    <TestProviders>
      <PersonaPostItem
        post={filmPost}
        subprofileId="sp-1"
        isInteractive={isInteractive}
        isEditing={false}
        menuItems={[]}
        onEditDone={() => {}}
      />
    </TestProviders>,
  );
}

describe("PersonaPostItem with a Cinema link", () => {
  it("shows the Cinema card and no host link card", () => {
    renderItem(true);
    const card = screen.getByTestId("cinema-card");
    expect(card).toHaveAttribute("data-slug", "salt-water");
    expect(card).toHaveAttribute("data-url", FILM_URL);
    expect(card).toHaveAttribute("data-surface", "post");
    expect(screen.queryByText("queerpulse.com")).toBeNull();
    expect(screen.getByText("our short is streaming")).toBeInTheDocument();
  });

  it("makes the card inert in the editor preview", () => {
    renderItem(false);
    expect(screen.getByTestId("cinema-card").parentElement).toHaveAttribute(
      "inert",
    );
  });
});
