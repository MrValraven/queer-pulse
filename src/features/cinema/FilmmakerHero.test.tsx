import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { awaitCatalog } from "../../test/awaitCatalog";
import { TestProviders } from "../../test/TestProviders";
import type { Filmmaker } from "./cinemaFilmmaker.data";
import { FilmmakerHero } from "./FilmmakerHero";

const minimalFilmmaker: Filmmaker = {
  slug: "ana-rocha",
  kicker: [{ label: "Filmmaker" }],
  namePre: "Ana ",
  nameEm: "Rocha",
  bio: "Makes short documentaries.",
  filmography: [],
  links: [],
};

describe("FilmmakerHero", () => {
  it("a filmmaker without stats or statement renders neither", async () => {
    render(
      <TestProviders>
        <FilmmakerHero
          filmmaker={{
            ...minimalFilmmaker,
            stats: undefined,
            statement: undefined,
          }}
          actions={null}
        />
      </TestProviders>,
    );
    await awaitCatalog("cinema");
    expect(document.querySelector("[class*='statStrip']")).toBeNull();
    expect(screen.queryByText(/“/)).toBeNull();
  });

  it("renders the actions slot only when given", async () => {
    render(
      <TestProviders>
        <FilmmakerHero
          filmmaker={minimalFilmmaker}
          actions={<button type="button">Slot action</button>}
        />
      </TestProviders>,
    );
    await awaitCatalog("cinema");
    expect(screen.getByText("Slot action")).toBeTruthy();
    expect(document.querySelector("[class*='pron']")).toBeNull();
    expect(document.querySelector("[class*='identity']")).toBeNull();
  });
});
