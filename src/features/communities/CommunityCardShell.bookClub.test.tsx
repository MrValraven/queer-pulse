import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { TestProviders } from "../../test/TestProviders";
import { awaitCatalog } from "../../test/awaitCatalog";
import { CommunityCardShell } from "./CommunityCardShell";

function renderShell(kind?: "community" | "book_club") {
  render(
    <TestProviders>
      <CommunityCardShell
        slug="sapphic-readers"
        kind={kind}
        name="Sapphic Readers"
        type="social"
        typeLabel="Social"
        description="A monthly read."
        countLabel="12 members"
      />
    </TestProviders>,
  );
}

describe("CommunityCardShell for a book club", () => {
  it("tags and links a book club card", async () => {
    renderShell("book_club");
    await awaitCatalog("communities");

    expect(screen.getByRole("link")).toHaveAttribute(
      "href",
      "/book-club/sapphic-readers",
    );
    expect(screen.getByText("Book club")).toBeInTheDocument();
  });

  it("links a community card under /community with no tag", async () => {
    renderShell("community");
    await awaitCatalog("communities");

    expect(screen.getByRole("link")).toHaveAttribute(
      "href",
      "/community/sapphic-readers",
    );
    expect(screen.queryByText("Book club")).not.toBeInTheDocument();
  });

  it("treats a card with no kind as a community", async () => {
    renderShell(undefined);
    await awaitCatalog("communities");

    expect(screen.getByRole("link")).toHaveAttribute(
      "href",
      "/community/sapphic-readers",
    );
  });
});
