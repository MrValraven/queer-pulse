import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { TestProviders } from "../../test/TestProviders";
import { awaitCatalog } from "../../test/awaitCatalog";
import { EditCommunityModal } from "./EditCommunityModal";
import { CommunityKindProvider } from "./CommunityKindProvider";
import type { EditableCommunityFields } from "./api/communities.adapters";

const mutateMock = vi.fn();

vi.mock("./api/useCommunityMutations", async (importOriginal) => {
  const original =
    await importOriginal<typeof import("./api/useCommunityMutations")>();
  return {
    ...original,
    useUpdateCommunity: () => ({ mutate: mutateMock, isPending: false }),
  };
});

const EDITABLE_FIXTURE: EditableCommunityFields = {
  name: "Sapphic Readers",
  tagline: "A club for the neighbourhood",
  type: "social",
  whoFor: "Anyone who likes reading",
  purpose: "Read one book a month together",
  accessTier: "public",
  rosterVisible: true,
  features: [],
  rules: ["Be kind"],
  coverImageUrl: "",
  tags: ["music"],
  avatarImageUrl: "",
  welcomeMessage: "",
  nowReading: "Real Life",
};

function renderModal(kind?: "community" | "book_club") {
  const modal = (
    <EditCommunityModal
      slug="sapphic-readers"
      editable={EDITABLE_FIXTURE}
      onClose={() => {}}
    />
  );
  return render(
    <TestProviders>
      {kind ? (
        <CommunityKindProvider kind={kind}>{modal}</CommunityKindProvider>
      ) : (
        modal
      )}
    </TestProviders>,
  );
}

describe("EditCommunityModal book club", () => {
  beforeEach(() => {
    mutateMock.mockClear();
  });

  it("shows Now reading on a book club", async () => {
    renderModal("book_club");
    await awaitCatalog("communities");

    expect(screen.getByLabelText(/now reading/i)).toHaveValue("Real Life");
  });

  it("hides Now reading on a community", async () => {
    renderModal();
    await awaitCatalog("communities");

    expect(screen.queryByLabelText(/now reading/i)).not.toBeInTheDocument();
  });

  it("holds Save on a book club with no book", async () => {
    const user = userEvent.setup();
    renderModal("book_club");
    await awaitCatalog("communities");

    await user.clear(screen.getByLabelText(/now reading/i));
    await user.click(screen.getByRole("button", { name: "Save changes" }));

    expect(
      screen.getByText("Add the book your club is reading"),
    ).toBeInTheDocument();
    expect(mutateMock).not.toHaveBeenCalled();
  });
});
