import { render, screen } from "@testing-library/react";
import { QueryClient } from "@tanstack/react-query";
import { describe, expect, it, vi } from "vitest";
import type { TFunction } from "../../../shared/i18n/types";
import { TestProviders } from "../../../test/TestProviders";
import { awaitCatalog } from "../../../test/awaitCatalog";
import type {
  CommunitySource,
  CommunitySourceCapabilities,
} from "../api/communitySource";
import { createHttpCommunitySource } from "../api/communitySource.http";
import { CommunitySourceProvider } from "../api/useCommunitySource";
import { CommunityGivingEditor } from "./CommunityGivingEditor";

/**
 * The editor's until-reload note follows the communities port: it shows when
 * saves stay in the browser (`isServerKept` false) and stays away when they
 * reach a server. The demo flag is on under vitest, so the injected live
 * adapter shows that the port alone decides.
 */

const translateKey: TFunction = (key: string) => key;
const UNTIL_RELOAD_NOTE =
  "In the demo, your changes last until you reload the page.";

function liveSourceWith(
  capabilities: Partial<CommunitySourceCapabilities>,
): CommunitySource {
  const liveSource = createHttpCommunitySource({
    queryClient: new QueryClient(),
    t: translateKey,
    language: "en",
    session: {
      membership: null,
      edits: null,
      created: [],
      sharedPostsBySlug: {},
    },
  });
  return {
    ...liveSource,
    capabilities: { ...liveSource.capabilities, ...capabilities },
  };
}

async function renderEditor(source: CommunitySource) {
  render(
    <TestProviders>
      <CommunitySourceProvider source={source}>
        <CommunityGivingEditor
          slug="club"
          communityName="Club"
          giving={null}
          onClose={vi.fn()}
        />
      </CommunitySourceProvider>
    </TestProviders>,
  );
  await awaitCatalog("communities");
}

describe("CommunityGivingEditor", () => {
  it("shows the until-reload note when saves stay in the browser", async () => {
    await renderEditor(liveSourceWith({ isServerKept: false }));
    expect(await screen.findByText(UNTIL_RELOAD_NOTE)).toBeInTheDocument();
  });

  it("leaves the note out when saves reach a server", async () => {
    await renderEditor(liveSourceWith({}));
    expect(
      await screen.findByText(
        "Each save shows up in Mod tools, under History.",
      ),
    ).toBeInTheDocument();
    expect(screen.queryByText(UNTIL_RELOAD_NOTE)).not.toBeInTheDocument();
  });
});
