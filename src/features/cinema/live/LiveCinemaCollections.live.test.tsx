import { render, screen, waitFor } from "@testing-library/react";
import { Route, Routes } from "react-router-dom";
import { describe, expect, it } from "vitest";
import { awaitCatalog } from "../../../test/awaitCatalog";
import { TestProviders } from "../../../test/TestProviders";
import {
  DEMO_CINEMA_COLLECTION_CARDS,
  demoCollection,
} from "../api/cinemaDemo.data";
import { findMoneyText } from "../testing/moneyText";
import { LiveCinemaCollectionPage } from "./LiveCinemaCollectionPage";
import { LiveCinemaCollectionsPage } from "./LiveCinemaCollectionsPage";

/** Both pages read through the collections hooks; in demo mode the hooks answer
 * with the contract-shaped fixtures the live API would send. */
const COLLECTION_SLUG = DEMO_CINEMA_COLLECTION_CARDS[0]!.slug;

/** The page's own text. TestProviders runs in demo mode, where the Cinema
 *  shell keeps its sustain price button on purpose (CinemaShell.test covers
 *  both shells), so the money checks read only what sits under <main>. */
function pageText(): string {
  return screen.getByRole("main").textContent ?? "";
}

async function renderIndex() {
  render(
    <TestProviders initialEntries={["/cinema/collections"]}>
      <Routes>
        <Route
          path="/cinema/collections"
          element={<LiveCinemaCollectionsPage />}
        />
      </Routes>
    </TestProviders>,
  );
  await awaitCatalog("cinema");
}

async function renderCollection(slug: string) {
  render(
    <TestProviders initialEntries={[`/cinema/collections/${slug}`]}>
      <Routes>
        <Route
          path="/cinema/collections/:slug"
          element={<LiveCinemaCollectionPage />}
        />
      </Routes>
    </TestProviders>,
  );
  await awaitCatalog("cinema");
}

describe("LiveCinemaCollectionsPage", () => {
  it("shows one featured collection and the rest as cards", async () => {
    await renderIndex();
    await waitFor(() =>
      expect(
        document.querySelector(
          `a[href="/cinema/collections/${COLLECTION_SLUG}"]`,
        ),
      ).not.toBeNull(),
    );
    for (const card of DEMO_CINEMA_COLLECTION_CARDS) {
      expect(
        document.querySelectorAll(`a[href="/cinema/collections/${card.slug}"]`),
      ).toHaveLength(1);
    }
    expect(document.querySelectorAll("[class*='feat']").length).toBeGreaterThan(
      0,
    );
  });

  it("shows no filter chips, no propose-a-collection panel and no money", async () => {
    await renderIndex();
    await waitFor(() =>
      expect(
        document.querySelector(
          `a[href="/cinema/collections/${COLLECTION_SLUG}"]`,
        ),
      ).not.toBeNull(),
    );
    expect(screen.queryByText("Filter:")).toBeNull();
    expect(screen.queryByText(/propose a collection/i)).toBeNull();
    expect(findMoneyText(pageText())).toBeNull();
  });
});

describe("LiveCinemaCollectionPage", () => {
  it("links every entry to its watch page and its film page", async () => {
    const collection = demoCollection(COLLECTION_SLUG);
    expect(collection).not.toBeNull();
    await renderCollection(COLLECTION_SLUG);
    await waitFor(() =>
      expect(screen.getByRole("heading", { level: 1 })).toBeInTheDocument(),
    );
    for (const entry of collection?.entries ?? []) {
      expect(
        document.querySelector(
          `a[href="/cinema/films/${entry.title.slug}/watch"]`,
        ),
      ).not.toBeNull();
      expect(
        document.querySelector(`a[href="/cinema/films/${entry.title.slug}"]`),
      ).not.toBeNull();
    }
  });

  it("shows the why note with the curator name", async () => {
    const collection = demoCollection(COLLECTION_SLUG);
    const noted = collection?.entries.find(
      (entry) => entry.whyNote && entry.whyCurator,
    );
    expect(noted).toBeDefined();
    await renderCollection(COLLECTION_SLUG);
    expect(await screen.findByText(noted!.whyNote!)).toBeInTheDocument();
    expect(screen.getAllByText(noted!.whyCurator!.name).length).toBeGreaterThan(
      0,
    );
  });

  it("starts watching at the first entry and shows no price or progress card", async () => {
    const collection = demoCollection(COLLECTION_SLUG);
    const firstEntry = [...(collection?.entries ?? [])].sort(
      (first, second) => first.position - second.position,
    )[0];
    await renderCollection(COLLECTION_SLUG);
    await waitFor(() =>
      expect(screen.getByRole("heading", { level: 1 })).toBeInTheDocument(),
    );
    const startLink = document.querySelector(
      `a[href="/cinema/films/${firstEntry?.title.slug}/watch"]`,
    );
    expect(startLink).not.toBeNull();
    expect(screen.queryByText(/sign in to track/i)).toBeNull();
    expect(screen.queryByText(/save collection/i)).toBeNull();
    expect(findMoneyText(pageText())).toBeNull();
  });

  it("names the unavailable collection for an unknown slug", async () => {
    await renderCollection("nobody-curated-this");
    expect(await screen.findByText("Collection not found")).toBeInTheDocument();
    expect(document.querySelector('a[href="/cinema/browse"]')).not.toBeNull();
  });
});
