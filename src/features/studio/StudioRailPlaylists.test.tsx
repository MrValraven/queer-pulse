import { render, screen, within } from "@testing-library/react";
import { beforeEach, describe, expect, it } from "vitest";
import { TestProviders } from "../../test/TestProviders";
import { awaitCatalog } from "../../test/awaitCatalog";
import { resetDemoPlaylists } from "./api/studioDemoPlaylists";
import { resetStudioLibrarySeedForTests } from "./api/useStudioLibrarySaves";
import { buildStudioLinkParam } from "./studioLinkParam";
import { StudioRailPlaylists } from "./StudioRailPlaylists";

beforeEach(() => {
  window.localStorage.clear();
  resetDemoPlaylists();
  resetStudioLibrarySeedForTests();
});

async function renderRail(
  initialEntry = "/studio/collection?id=demo-playlist-kitchen-tapes",
) {
  render(
    <TestProviders initialEntries={[initialEntry]}>
      <StudioRailPlaylists />
    </TestProviders>,
  );
  await awaitCatalog("studio");
}

/** The rail link whose first line is this playlist name. */
async function findRowLink(name: string) {
  const title = await screen.findByText(name);
  return title.closest("a")!;
}

describe("rail playlists (demo)", () => {
  it("pins Liked songs first as an auto playlist", async () => {
    await renderRail();
    const nav = screen.getByRole("navigation");
    const [firstItem] = within(nav).getAllByRole("listitem");
    const likedLink = within(firstItem!).getByRole("link");
    expect(likedLink).toHaveAttribute("href", "/studio/liked");
    expect(likedLink).toHaveTextContent("Liked songs");
    expect(likedLink).toHaveTextContent("Auto playlist");
  });

  it("marks a collaborative playlist for screen readers", async () => {
    await renderRail();
    expect(await findRowLink("For the group chat")).toHaveTextContent(
      "Collaborative",
    );
  });

  it("names the owner of a saved playlist", async () => {
    await renderRail();
    expect(await findRowLink("Lisbon dyke-bar standards")).toHaveTextContent(
      "Sara Marques",
    );
  });

  it("lists a liked album under the playlists, marked as an album", async () => {
    await renderRail();
    const albumLink = await findRowLink("Cidade dos santos");
    expect(albumLink).toHaveAttribute(
      "href",
      `/studio/album/${buildStudioLinkParam(
        "demo-release-cidade-dos-santos",
        "Cidade dos santos",
      )}`,
    );
    expect(albumLink).toHaveTextContent("Album · Mariana Sol");
    expect(albumLink).not.toHaveAttribute("aria-current");
    // A taken-down release stays in the Library alone.
    expect(screen.queryByText("Bairro antigo")).not.toBeInTheDocument();
  });

  it("marks the open album's row as the current page", async () => {
    await renderRail("/studio/album?id=demo-release-cidade-dos-santos");
    expect(await findRowLink("Cidade dos santos")).toHaveAttribute(
      "aria-current",
      "page",
    );
    expect(await findRowLink("Kitchen tapes")).not.toHaveAttribute(
      "aria-current",
    );
  });

  it("marks the open playlist as the current page", async () => {
    await renderRail();
    const kitchenLink = await findRowLink("Kitchen tapes");
    expect(kitchenLink).toHaveAttribute("aria-current", "page");
    expect(
      screen.getByRole("link", { name: /Liked songs/ }),
    ).not.toHaveAttribute("aria-current");
  });

  it("marks the open playlist on its readable link", async () => {
    const linkParam = buildStudioLinkParam(
      "demo-playlist-kitchen-tapes",
      "Kitchen tapes",
    );
    await renderRail(`/studio/playlist/${linkParam}`);
    expect(await findRowLink("Kitchen tapes")).toHaveAttribute(
      "aria-current",
      "page",
    );
    expect(await findRowLink("For the group chat")).not.toHaveAttribute(
      "aria-current",
    );
  });

  it("marks the open playlist on a readable link with an old name", async () => {
    const currentParam = buildStudioLinkParam(
      "demo-playlist-kitchen-tapes",
      "Kitchen tapes",
    );
    const code = currentParam.slice(currentParam.lastIndexOf("-") + 1);
    await renderRail(`/studio/playlist/old-name-${code}`);
    expect(await findRowLink("Kitchen tapes")).toHaveAttribute(
      "aria-current",
      "page",
    );
  });

  it("marks the open album on its readable link", async () => {
    const linkParam = buildStudioLinkParam(
      "demo-release-cidade-dos-santos",
      "Cidade dos santos",
    );
    await renderRail(`/studio/album/${linkParam}`);
    expect(await findRowLink("Cidade dos santos")).toHaveAttribute(
      "aria-current",
      "page",
    );
    expect(await findRowLink("Kitchen tapes")).not.toHaveAttribute(
      "aria-current",
    );
  });
});
