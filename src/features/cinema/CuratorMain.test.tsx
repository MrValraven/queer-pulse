import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { awaitCatalog } from "../../test/awaitCatalog";
import { TestProviders } from "../../test/TestProviders";
import type { CuratorProfile } from "./cinemaCurator.data";
import { CuratorMain } from "./CuratorMain";

const minimalCurator: CuratorProfile = {
  slug: "ana-rocha",
  initials: "AR",
  tone: "coral",
  kicker: [{ label: "Curator" }],
  namePre: "Ana ",
  nameEm: "Rocha",
  bio: "Programs documentaries.",
  focus: [],
  programmes: [],
  collections: [],
  leadCollectionTo: "/cinema/collections",
  outroSub: "",
  links: [],
};

describe("CuratorMain", () => {
  it("a curator without a notebook hides that section", async () => {
    render(
      <TestProviders>
        <CuratorMain curator={{ ...minimalCurator, notebook: undefined }} />
      </TestProviders>,
    );
    await awaitCatalog("cinema");
    expect(screen.queryByText(/notebook/i)).toBeNull();
  });

  it("hides empty programmes and collections sections", async () => {
    render(
      <TestProviders>
        <CuratorMain curator={minimalCurator} />
      </TestProviders>,
    );
    await awaitCatalog("cinema");
    expect(document.querySelector("[class*='progList']")).toBeNull();
    expect(document.querySelector("[class*='collsList']")).toBeNull();
  });
});
