import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { TestProviders } from "../../test/TestProviders";
import { awaitCatalog } from "../../test/awaitCatalog";
import { CommunityKindTag } from "./CommunityKindTag";

describe("CommunityKindTag", () => {
  it("renders nothing for a community", async () => {
    render(
      <TestProviders>
        <span data-testid="tag-host">
          <CommunityKindTag kind="community" />
        </span>
      </TestProviders>,
    );
    await awaitCatalog("communities");
    expect(screen.getByTestId("tag-host")).toBeEmptyDOMElement();
  });

  it("shows Book club for a book club", async () => {
    render(
      <TestProviders>
        <CommunityKindTag kind="book_club" />
      </TestProviders>,
    );
    await awaitCatalog("communities");
    expect(screen.getByText("Book club")).toBeInTheDocument();
  });
});
