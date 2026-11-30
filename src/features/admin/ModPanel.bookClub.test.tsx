import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { MotionProvider } from "../../app/providers/MotionProvider";
import { TestProviders } from "../../test/TestProviders";
import { awaitCatalog } from "../../test/awaitCatalog";
import { getLiving } from "../communities/livingCommunities.data";
import { ModPanel } from "./ModPanel";

// A demo club made with the form carries no living hub, so the panel would
// show its not-found state. The panel opens a registry community instead, and
// `useCommunity` reads that row back as a book club: the panel provides the
// loaded row's kind to everything below it.
vi.mock("../communities/api/useCommunity", async (importOriginal) => {
  const original =
    await importOriginal<typeof import("../communities/api/useCommunity")>();
  type CommunityResult = ReturnType<typeof original.useCommunity>;
  // One overridden value per real value: a fresh object on every call would
  // re-run every effect keyed on the community and loop the panel.
  let cached: { source: CommunityResult; value: CommunityResult } | null = null;
  return {
    ...original,
    useCommunity: (slug: string | undefined) => {
      const result = original.useCommunity(slug);
      if (!result.community) return result;
      if (cached?.source !== result) {
        cached = {
          source: result,
          value: {
            ...result,
            community: { ...result.community, kind: "book_club" },
          },
        };
      }
      return cached.value;
    },
  };
});

const RUNNERS = "queer-runners";

const PAGE_TITLE = "Mod tools";

function renderModPanel(slug: string) {
  return render(
    <TestProviders initialEntries={[`/mod/${slug}`]}>
      <MotionProvider>
        <ModPanel slug={slug} title={PAGE_TITLE} />
      </MotionProvider>
    </TestProviders>,
  );
}

describe("ModPanel on a book club", () => {
  it("words the mod panel archive confirm for a book club", async () => {
    if (!getLiving(RUNNERS)) throw new Error(`No demo community ${RUNNERS}`);
    const user = userEvent.setup();
    renderModPanel(RUNNERS);
    await awaitCatalog("admin", "communities");

    await user.click(await screen.findByRole("tab", { name: "Settings" }));
    await user.click(await screen.findByRole("button", { name: /^Archive/ }));

    expect(
      await screen.findByText("Archive this book club?"),
    ).toBeInTheDocument();
    expect(screen.queryByText("Archive this community?")).toBeNull();
  });
});
