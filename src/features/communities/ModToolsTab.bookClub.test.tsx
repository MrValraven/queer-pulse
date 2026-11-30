import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { MotionProvider } from "../../app/providers/MotionProvider";
import { TestProviders } from "../../test/TestProviders";
import { awaitCatalog } from "../../test/awaitCatalog";
import { CommunityKindProvider } from "./CommunityKindProvider";
import { ModToolsTab } from "./ModToolsTab";
import { getLiving } from "./livingCommunities.data";

// A demo club made with the form carries no living hub, so the mod console is
// rendered straight from a registry community framed as a book club.
const RUNNERS = "queer-runners";

// Spread as props: a literal `role` prop on a component trips jsx-a11y.
const MOD_VIEWER = { role: "mod" } as const;

const rosterPaging = {
  hasNextPage: false,
  fetchNextPage: () => Promise.resolve(),
  isFetchingNextPage: false,
  isFetchNextPageError: false,
};

describe("ModToolsTab on a book club", () => {
  it("words the mod tools for a book club", async () => {
    const living = getLiving(RUNNERS);
    if (!living) throw new Error(`No demo community ${RUNNERS}`);
    render(
      <TestProviders initialEntries={[`/book-club/${RUNNERS}?tab=modtools`]}>
        <MotionProvider>
          <CommunityKindProvider kind="book_club">
            <ModToolsTab
              living={living}
              {...MOD_VIEWER}
              communityName={living.slug}
              rosterPaging={rosterPaging}
            />
          </CommunityKindProvider>
        </MotionProvider>
      </TestProviders>,
    );
    await awaitCatalog("communities");

    // The Overview pane carries the insights label, a listed P1 line.
    expect(await screen.findByText("Book club insights")).toBeInTheDocument();
    expect(screen.queryByText("Community insights")).toBeNull();

    const rail = await screen.findByRole("tablist", {
      name: "Mod tools sections",
    });
    expect(within(rail).getByRole("tab", { name: /Overview/ })).toBeVisible();
    expect(within(rail).queryByRole("tab", { name: /Spaces/ })).toBeNull();
  });
});
