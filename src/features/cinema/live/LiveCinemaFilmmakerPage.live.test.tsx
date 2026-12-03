import { render, screen, waitFor } from "@testing-library/react";
import { Route, Routes } from "react-router-dom";
import { describe, expect, it } from "vitest";
import { awaitCatalog } from "../../../test/awaitCatalog";
import { TestProviders } from "../../../test/TestProviders";
import { demoFilmmaker } from "../api/cinemaDemo.data";
import { findMoneyText } from "../testing/moneyText";
import { LiveCinemaFilmmakerPage } from "./LiveCinemaFilmmakerPage";

/** The page reads through `useCinemaFilmmaker`; the fixtures are the contract
 * shaped DTOs the live API would answer with. */
const HANDLE = "maria-vasconcelos";

async function renderPage(handle: string) {
  render(
    <TestProviders initialEntries={[`/cinema/filmmakers/${handle}`]}>
      <Routes>
        <Route
          path="/cinema/filmmakers/:handle"
          element={<LiveCinemaFilmmakerPage />}
        />
      </Routes>
    </TestProviders>,
  );
  await awaitCatalog("cinema");
}

describe("LiveCinemaFilmmakerPage", () => {
  it("links every filmography card to its film page", async () => {
    const filmmaker = demoFilmmaker(HANDLE);
    expect(filmmaker).not.toBeNull();
    await renderPage(HANDLE);
    await waitFor(() =>
      expect(
        screen.getByRole("heading", { level: 1, name: /Vasconcelos/ }),
      ).toBeInTheDocument(),
    );
    for (const entry of filmmaker?.filmography ?? []) {
      expect(
        document.querySelector(`a[href="/cinema/films/${entry.title.slug}"]`),
      ).not.toBeNull();
    }
  });

  it("links the persona page once, to /p/<handle>", async () => {
    await renderPage(HANDLE);
    await waitFor(() =>
      expect(document.querySelector(`a[href="/p/${HANDLE}"]`)).not.toBeNull(),
    );
    expect(document.querySelectorAll(`a[href="/p/${HANDLE}"]`)).toHaveLength(1);
  });

  it("shows no tip, earned or festival text and no money", async () => {
    await renderPage(HANDLE);
    await waitFor(() =>
      expect(document.querySelector(`a[href="/p/${HANDLE}"]`)).not.toBeNull(),
    );
    // TestProviders runs in demo mode, where the Cinema shell keeps its
    // sustain price button on purpose (CinemaShell.test covers both shells),
    // so the checks read only the page under <main>.
    const pageText = screen.getByRole("main").textContent ?? "";
    expect(pageText).not.toMatch(/tip jar|earned|festival circuit/i);
    expect(findMoneyText(pageText)).toBeNull();
  });

  it("invites a submission through the submit page", async () => {
    await renderPage(HANDLE);
    await waitFor(() =>
      expect(document.querySelector('a[href="/cinema/submit"]')).not.toBeNull(),
    );
  });

  it("names the unavailable filmmaker page for an unknown handle", async () => {
    await renderPage("nobody-here");
    expect(await screen.findByText("Filmmaker not found")).toBeInTheDocument();
    expect(
      screen.getByText(/This filmmaker page isn't available/),
    ).toBeInTheDocument();
    expect(document.querySelector('a[href="/cinema"]')).not.toBeNull();
  });
});
