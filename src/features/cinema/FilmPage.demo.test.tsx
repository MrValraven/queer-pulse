import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { TestProviders } from "../../test/TestProviders";
import { awaitCatalog } from "../../test/awaitCatalog";
import { FilmBody } from "./FilmBody";
import { FilmPage } from "./FilmPage";
import { FilmRelated } from "./FilmRelated";

describe("film page presentational split", () => {
  it("demo film page keeps its content", async () => {
    render(
      <TestProviders initialEntries={["/film"]}>
        <FilmPage />
      </TestProviders>,
    );
    await awaitCatalog("cinema");
    expect(screen.getByText(/Cláudia Borges/)).toBeInTheDocument();
    expect(screen.getByText(/I first met Maria's footage/)).toBeInTheDocument();
    // related cards
    expect(
      document.querySelectorAll("a[href='/film']").length,
    ).toBeGreaterThanOrEqual(4);
  });

  it("FilmBody hides the note and crew blocks when absent", () => {
    render(
      <TestProviders>
        <FilmBody crew={[]} sidebar={null} />
      </TestProviders>,
    );
    expect(screen.queryByText(/João Ribeiro/)).toBeNull();
  });

  it("FilmRelated renders nothing for no films", () => {
    const { container } = render(
      <TestProviders>
        <FilmRelated films={[]} />
      </TestProviders>,
    );
    expect(container.textContent).toBe("");
  });
});
