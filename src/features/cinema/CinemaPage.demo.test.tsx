import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { TestProviders } from "../../test/TestProviders";
import { awaitCatalog } from "../../test/awaitCatalog";
import { CinemaPage } from "./CinemaPage";

describe("CinemaPage demo hub", () => {
  it("renders the same content after the presentational split", async () => {
    render(
      <TestProviders initialEntries={["/cinema"]}>
        <CinemaPage />
      </TestProviders>,
    );
    await awaitCatalog("cinema");

    expect(screen.getAllByText(/Cascais/).length).toBeGreaterThan(0);
    expect(
      screen.getByText(/We chose six films this week/),
    ).toBeInTheDocument();
    expect(
      screen.getAllByRole("link", { name: /rent/i }).length,
    ).toBeGreaterThan(0);
    // The ledger stays in demo.
    expect(screen.getByText(/Paid to filmmakers/i)).toBeInTheDocument();
  });
});
