import { createRef, type ReactNode } from "react";
import { render, screen, within } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { MotionProvider } from "../../app/providers/MotionProvider";
import { TestProviders } from "../../test/TestProviders";
import { awaitCatalog } from "../../test/awaitCatalog";
import { CommunityKindProvider } from "./CommunityKindProvider";
import { CommunitySetupChecklist } from "./CommunitySetupChecklist";
import type { CommunityKind } from "./api/communities.api";
import {
  SETUP_CHECKLIST_ITEM_IDS,
  type SetupChecklistItemId,
} from "./communitySetupChecklist.data";
import type { SetupChecklistView } from "./communitySetupChecklist.model";

vi.mock("../../shared/components/feedback/useToast", () => ({
  useToast: () => ({ showToast: vi.fn() }),
}));

vi.mock("./api/useDismissSetupChecklist", () => ({
  useDismissSetupChecklist: () => ({ mutate: vi.fn(), isPending: false }),
}));

const hubStartRef = createRef<HTMLDivElement>();

/** A seven item view with every item still open. */
function buildOpenView(): SetupChecklistView {
  const items = SETUP_CHECKLIST_ITEM_IDS.map(
    (itemId: SetupChecklistItemId) => ({
      id: itemId,
      isDone: false,
      action: { kind: "edit" as const, field: "cover" as const },
      isWaitingForMembers: false,
    }),
  );
  return { items, doneCount: 0, totalCount: items.length };
}

function checklistTree(kind: CommunityKind): ReactNode {
  return (
    <TestProviders>
      <MotionProvider>
        <CommunityKindProvider kind={kind}>
          <CommunitySetupChecklist
            slug="club"
            communityName="The Club"
            view={buildOpenView()}
            onOpenEditAt={vi.fn()}
            focusAfterDismissRef={hubStartRef}
          />
        </CommunityKindProvider>
        <div ref={hubStartRef} tabIndex={-1} />
      </MotionProvider>
    </TestProviders>
  );
}

async function renderChecklist(kind: CommunityKind) {
  render(checklistTree(kind));
  await awaitCatalog("communities");
  return within(
    screen.getByRole("region", { name: "Finish setting up The Club" }),
  );
}

describe("CommunitySetupChecklist for a book club", () => {
  it("words a setup row for a book club", async () => {
    const card = await renderChecklist("book_club");
    expect(card.getByText("Add a book club mark")).toBeTruthy();
    expect(
      card.getByText("A small square mark shown beside your book club's name."),
    ).toBeTruthy();
    expect(
      card.getByText(
        "Only stewards of this book club see this list. Each item ticks itself once it is done.",
      ),
    ).toBeTruthy();
    expect(card.queryByText("Add a community mark")).toBeNull();
  });

  it("keeps a row without a book club variant on its community line", async () => {
    const card = await renderChecklist("book_club");
    expect(card.getByText("Write a welcome message")).toBeTruthy();
  });

  it("keeps the community wording on a community", async () => {
    const card = await renderChecklist("community");
    expect(card.getByText("Add a community mark")).toBeTruthy();
    expect(card.queryByText("Add a book club mark")).toBeNull();
  });
});
