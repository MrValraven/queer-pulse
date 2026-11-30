import { render, screen } from "@testing-library/react";
import { Route, Routes } from "react-router-dom";
import { describe, expect, it } from "vitest";
import { awaitCatalog } from "../../test/awaitCatalog";
import { TestProviders } from "../../test/TestProviders";
import { CinemaCollectionFilms } from "./CinemaCollectionFilms";
import { CinemaCollectionPage } from "./CinemaCollectionPage";
import { CollectionCard } from "./CinemaCollectionsSections";
import { collectionDetails } from "./cinemaCollection.data";
import { collections } from "./cinemaCollections.data";

const baseCollection = collections[1]!;
const baseDetail = collectionDetails["iberian-queer-cinema"]!;
const baseFilm = baseDetail.films[0]!;

describe("collections presentational split", () => {
  it("a one-poster mosaic renders one image slot", async () => {
    render(
      <TestProviders>
        <CollectionCard
          c={{ ...baseCollection, posters: ["https://x/p.jpg"] }}
        />
      </TestProviders>,
    );
    await awaitCatalog("cinema");
    expect(document.querySelectorAll("img").length).toBe(1);
  });

  it("a film entry without a price renders no price", async () => {
    render(
      <TestProviders>
        <CinemaCollectionFilms
          data={{
            ...baseDetail,
            films: [
              {
                ...baseFilm,
                price: undefined,
                secondary: undefined,
                watchTo: "/w",
                filmTo: "/f",
              },
            ],
          }}
        />
      </TestProviders>,
    );
    await awaitCatalog("cinema");
    expect(document.querySelector("a[href='/f']")).not.toBeNull();
    expect(document.querySelector("a[href='/w']")).not.toBeNull();
    expect(screen.queryByText(/€/)).toBeNull();
  });

  it("demo collection still shows its prices", async () => {
    render(
      <TestProviders
        initialEntries={["/cinema/collections/iberian-queer-cinema"]}
      >
        <Routes>
          <Route
            path="/cinema/collections/:slug"
            element={<CinemaCollectionPage />}
          />
        </Routes>
      </TestProviders>,
    );
    await awaitCatalog("cinema");
    expect(screen.getAllByText(/Rent|Sustainer|Free/).length).toBeGreaterThan(
      0,
    );
  });
});
