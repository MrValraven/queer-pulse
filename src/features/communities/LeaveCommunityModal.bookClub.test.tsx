import { afterEach, describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { TestProviders } from "../../test/TestProviders";
import { awaitCatalog } from "../../test/awaitCatalog";
import type { CommunityKind } from "./api/communities.api";
import { CommunityKindProvider } from "./CommunityKindProvider";
import { LeaveCommunityModal } from "./LeaveCommunityModal";

const LANGUAGE_STORAGE_KEY = "qp.lang";

function renderLeaveDialog(kind: CommunityKind) {
  render(
    <TestProviders>
      <CommunityKindProvider kind={kind}>
        <LeaveCommunityModal
          name="Sapphic Readers"
          onConfirm={vi.fn()}
          onClose={vi.fn()}
        />
      </CommunityKindProvider>
    </TestProviders>,
  );
}

describe("LeaveCommunityModal for a book club", () => {
  afterEach(() => {
    window.localStorage.removeItem(LANGUAGE_STORAGE_KEY);
  });

  it("words the leave dialog for a book club", async () => {
    renderLeaveDialog("book_club");
    await awaitCatalog("communities");

    expect(
      screen.getByRole("button", { name: "Leave book club" }),
    ).toBeInTheDocument();
    expect(
      screen.queryByRole("button", { name: "Leave community" }),
    ).not.toBeInTheDocument();
  });

  it("keeps the community wording on a community", async () => {
    renderLeaveDialog("community");
    await awaitCatalog("communities");

    expect(
      screen.getByRole("button", { name: "Leave community" }),
    ).toBeInTheDocument();
  });

  it("words the leave dialog for a book club in Portuguese", async () => {
    window.localStorage.setItem(LANGUAGE_STORAGE_KEY, "pt");
    renderLeaveDialog("book_club");

    expect(
      await screen.findByRole("button", { name: "Sair do clube de leitura" }),
    ).toBeInTheDocument();
    expect(
      screen.queryByRole("button", { name: "Sair da comunidade" }),
    ).not.toBeInTheDocument();
  });
});
