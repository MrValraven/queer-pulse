import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { awaitCatalog } from "../../test/awaitCatalog";
import { TestProviders } from "../../test/TestProviders";
import { ShareToCommunityModal } from "./ShareToCommunityModal";

vi.mock("../communities/api/useMyCommunityOptions", () => ({
  useMyCommunityOptions: () => [
    { slug: "sunday-readers", name: "Sunday Readers", kind: "book_club" },
    { slug: "queer-runners", name: "Queer Runners", kind: "community" },
  ],
}));

vi.mock("./api/useShareToCommunity", () => ({
  useShareToCommunity: () => ({ mutateAsync: vi.fn(), isPending: false }),
}));

describe("ShareToCommunityModal with a book club", () => {
  it("labels a book club in the share-to list", async () => {
    render(
      <TestProviders>
        <ShareToCommunityModal
          title="Barista"
          url="https://queerpulse.com/jobs/barista"
          defaultNote="for someone here"
          onClose={vi.fn()}
        />
      </TestProviders>,
    );
    await awaitCatalog("economy", "communities");
    // The first option is preselected, so the closed select shows its label.
    expect(
      await screen.findByText("Sunday Readers · Book club"),
    ).toBeInTheDocument();
    expect(screen.queryByText("Queer Runners · Book club")).toBeNull();
  });
});
