import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { useRovingRadioGroup } from "../../../shared/hooks/useRovingRadioGroup";
import { awaitCatalog } from "../../../test/awaitCatalog";
import { TestProviders } from "../../../test/TestProviders";
import { AudienceRow } from "./ComposeAudienceRow";
import type { ComposeAudience } from "./composeThread.types";

function AudienceRowHarness({ audience }: { audience: ComposeAudience }) {
  const { getRadioProps } = useRovingRadioGroup<HTMLButtonElement>({
    optionCount: 1,
    checkedIndex: 0,
    onSelect: vi.fn(),
  });
  return (
    <AudienceRow
      audience={audience}
      isChecked={false}
      radioProps={getRadioProps(0)}
      onSelect={vi.fn()}
    />
  );
}

async function renderRow(audience: ComposeAudience) {
  render(
    <TestProviders>
      <AudienceRowHarness audience={audience} />
    </TestProviders>,
  );
  await awaitCatalog("forum", "communities");
}

describe("AudienceRow", () => {
  it("lists a book club among forum audiences", async () => {
    await renderRow({
      slug: "sunday-readers",
      name: "Sunday Readers",
      isPrivate: false,
      kind: "book_club",
    });
    expect(screen.getByRole("radio")).toHaveTextContent("Sunday Readers");
    expect(screen.getByText("Book club")).toBeInTheDocument();
  });

  it("draws no kind tag for a community", async () => {
    await renderRow({
      slug: "queer-runners",
      name: "Queer Runners",
      isPrivate: false,
      kind: "community",
    });
    expect(screen.getByRole("radio")).toHaveTextContent("Queer Runners");
    expect(screen.queryByText("Book club")).toBeNull();
  });

  it("draws no kind tag when the audience carries no kind", async () => {
    await renderRow({
      slug: "queer-runners",
      name: "Queer Runners",
      isPrivate: false,
    });
    expect(screen.queryByText("Book club")).toBeNull();
  });
});
