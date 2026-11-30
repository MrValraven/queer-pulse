import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it, vi } from "vitest";
import { I18nProvider } from "../../app/providers/I18nProvider";
import type { AffiliationOptionDTO } from "./api/subprofiles.api";
import { SubprofileAffiliationTargetPicker } from "./SubprofileAffiliationTargetPicker";

const OPTIONS: AffiliationOptionDTO[] = [
  {
    targetType: "community",
    targetSlug: "queer-reads",
    name: "Queer Reads",
    imageUrl: null,
    startsAt: null,
    kind: "book_club",
  },
  {
    targetType: "community",
    targetSlug: "pride-run",
    name: "Pride Run",
    imageUrl: null,
    startsAt: null,
    kind: "community",
  },
];

function renderPicker(selectedSlug: string) {
  return render(
    <I18nProvider>
      <MemoryRouter>
        <SubprofileAffiliationTargetPicker
          targetType="community"
          targetSlug={selectedSlug}
          options={OPTIONS}
          isLoading={false}
          hasError={false}
          takenKeys={new Set()}
          onChange={vi.fn()}
        />
      </MemoryRouter>
    </I18nProvider>,
  );
}

describe("SubprofileAffiliationTargetPicker, book clubs", () => {
  it("labels a book club in the affiliation picker", async () => {
    renderPicker("queer-reads");
    expect(await screen.findByText("Queer Reads · Book club")).toBeTruthy();
  });

  it("keeps the bare name for a community", async () => {
    renderPicker("pride-run");
    expect(await screen.findByText("Pride Run")).toBeTruthy();
    expect(screen.queryByText(/Book club/)).toBeNull();
  });
});
