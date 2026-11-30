import {
  fireEvent,
  render,
  screen,
  waitFor,
  within,
} from "@testing-library/react";
import { Route, Routes } from "react-router-dom";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { TestProviders } from "../../test/TestProviders";
import { awaitCatalog } from "../../test/awaitCatalog";
import { resetDemoPlaylists } from "./api/studioDemoPlaylists";
import { resetDemoPurchases } from "./api/studioDemoPurchaseStore";
import { StudioLibraryPage } from "./StudioLibraryPage";
import { studioPlaylistPath, studioReleasePath } from "./studioPaths";

const showcase = vi.hoisted(() => ({ isOn: true, hasNoPlaylists: false }));
vi.mock("./api/useStudioMyPlaylists", async (importOriginal) => {
  const original =
    await importOriginal<typeof import("./api/useStudioMyPlaylists")>();
  return {
    ...original,
    useStudioMyPlaylists: (
      ...args: Parameters<typeof original.useStudioMyPlaylists>
    ) => {
      const result = original.useStudioMyPlaylists(...args);
      return showcase.hasNoPlaylists ? { ...result, playlists: [] } : result;
    },
  };
});
vi.mock("./useStudioShowcase", () => ({
  useStudioShowcase: () => showcase.isOn,
}));

beforeEach(() => {
  showcase.isOn = true;
  showcase.hasNoPlaylists = false;
  resetDemoPlaylists();
  resetDemoPurchases();
});

async function renderAt(path: string) {
  render(
    <TestProviders initialEntries={[path]}>
      <Routes>
        <Route path="/studio/library" element={<StudioLibraryPage />} />
        <Route
          path="/studio/liked"
          element={<div data-testid="liked-page" />}
        />
      </Routes>
    </TestProviders>,
  );
  await awaitCatalog("studio");
}

describe("library (demo)", () => {
  it("opens on Playlists with the member's own and a Create playlist button", async () => {
    await renderAt("/studio/library");
    expect(screen.getByRole("tab", { name: "Playlists" })).toHaveAttribute(
      "aria-selected",
      "true",
    );
    expect(
      await screen.findByRole("link", { name: "Kitchen tapes" }),
    ).toHaveAttribute(
      "href",
      studioPlaylistPath("demo-playlist-kitchen-tapes", "Kitchen tapes"),
    );
    expect(
      within(screen.getByRole("tabpanel")).getByRole("button", {
        name: /create playlist/i,
      }),
    ).toBeInTheDocument();
  });

  it("starts the Playlists grid with Liked songs, marked Private", async () => {
    await renderAt("/studio/library");
    const panel = screen.getByRole("tabpanel");
    const liked = within(panel).getByRole("link", { name: "Liked songs" });
    expect(liked).toHaveAttribute("href", "/studio/liked");
    const kitchen = await within(panel).findByRole("link", {
      name: "Kitchen tapes",
    });
    expect(
      liked.compareDocumentPosition(kitchen) & Node.DOCUMENT_POSITION_FOLLOWING,
    ).toBeTruthy();
    expect(
      within(liked.closest("article")!).getByText("Private"),
    ).toBeInTheDocument();
  });

  it("keeps Liked songs above the empty Playlists state", async () => {
    showcase.hasNoPlaylists = true;
    await renderAt("/studio/library");
    const panel = screen.getByRole("tabpanel");
    await within(panel).findByRole("link", { name: "Browse the studio" });
    expect(
      within(panel).getByRole("link", { name: "Liked songs" }),
    ).toHaveAttribute("href", "/studio/liked");
  });

  it("offers Playlists, Releases, Artists and Purchases as the library tabs", async () => {
    await renderAt("/studio/library");
    expect(screen.queryByRole("tab", { name: "Tracks" })).toBeNull();
    expect(screen.getAllByRole("tab").map((tab) => tab.textContent)).toEqual([
      "Playlists",
      "Releases",
      "Artists",
      "Purchases",
    ]);
  });

  it("opens Liked songs from the old Tracks tab link", async () => {
    await renderAt("/studio/library?tab=tracks");
    expect(screen.getByTestId("liked-page")).toBeInTheDocument();
  });

  it("links a withdrawn save to its release and leaves another lost save unlinked", async () => {
    await renderAt("/studio/library");
    fireEvent.click(screen.getByRole("tab", { name: "Releases" }));
    const panel = await screen.findByRole("tabpanel");
    expect(
      within(panel).getByRole("link", { name: "Cidade dos santos" }),
    ).toBeInTheDocument();
    expect(
      within(panel).getByRole("link", { name: "Bairro antigo" }),
    ).toHaveAttribute(
      "href",
      studioReleasePath("demo-release-withdrawn", "Bairro antigo"),
    );
    expect(within(panel).getByText("Withdrawn")).toBeInTheDocument();
    expect(within(panel).getByText("Demo tape, 2019")).toBeInTheDocument();
    expect(
      within(panel).queryByRole("link", { name: "Demo tape, 2019" }),
    ).not.toBeInTheDocument();
    expect(within(panel).getByText("No longer available")).toBeInTheDocument();
  });

  it("lists followed artists who make music", async () => {
    await renderAt("/studio/library?tab=artists");
    expect(
      await within(await screen.findByRole("tabpanel")).findByRole("link", {
        name: /nightform/i,
      }),
    ).toHaveAttribute("href", "/studio/artist?id=sp-diogo-nightform");
  });

  it("keeps the paid-to-artists line to the demo showcase", async () => {
    showcase.isOn = false;
    await renderAt("/studio/library");
    expect(
      screen.getByText(
        "Your playlists, Liked songs, saved releases and the artists you follow",
      ),
    ).toBeInTheDocument();
    expect(screen.queryByText(/paid/)).not.toBeInTheDocument();
  });

  it("offers Create playlist in the empty Playlists state and opens the dialog", async () => {
    showcase.hasNoPlaylists = true;
    await renderAt("/studio/library");
    const panel = screen.getByRole("tabpanel");
    await within(panel).findByRole("link", { name: "Browse the studio" });
    const createButtons = within(panel).getAllByRole("button", {
      name: /create playlist/i,
    });
    expect(createButtons).toHaveLength(1);
    const createButton = createButtons[0]!;
    fireEvent.click(createButton);
    expect(await screen.findByRole("dialog")).toBeInTheDocument();
  });

  it("opens Purchases from ?tab=purchases with its heading and no filter or sort", async () => {
    await renderAt("/studio/library?tab=purchases");
    expect(screen.getByRole("tab", { name: "Purchases" })).toHaveAttribute(
      "aria-selected",
      "true",
    );
    const panel = screen.getByRole("tabpanel");
    expect(
      within(panel).getByRole("heading", { name: "Your purchases" }),
    ).toBeInTheDocument();
    expect(
      await within(panel).findByRole("list", { name: "Your purchases" }),
    ).toBeInTheDocument();
    expect(
      screen.queryByRole("searchbox", { name: "Filter your library" }),
    ).toBeNull();
  });

  it("folds the filter away on the Purchases tab and brings it back on Releases", async () => {
    await renderAt("/studio/library");
    expect(
      screen.getByRole("searchbox", { name: "Filter your library" }),
    ).toBeInTheDocument();
    fireEvent.click(screen.getByRole("tab", { name: "Purchases" }));
    await waitFor(() =>
      expect(
        screen.queryByRole("searchbox", { name: "Filter your library" }),
      ).toBeNull(),
    );
    fireEvent.click(screen.getByRole("tab", { name: "Releases" }));
    expect(
      await screen.findByRole("searchbox", { name: "Filter your library" }),
    ).toBeInTheDocument();
  });
});
