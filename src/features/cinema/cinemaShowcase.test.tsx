import type { ReactNode } from "react";
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { awaitCatalog } from "../../test/awaitCatalog";
import { TestProviders } from "../../test/TestProviders";
import { routes } from "../../app/routeMap";
import type { CinemaSource } from "./api/cinemaSource";
import { CinemaSourceProvider } from "./api/useCinemaSource";
import { CinemaShell } from "./CinemaShell";
import { FilmPage } from "./FilmPage";

/**
 * The pages read `capabilities.hasShowcasePages` from the Cinema source seam.
 * TestProviders forces the demo flag on, so an injected live-shaped stub shows
 * the capability alone picks the showcase or the live frame.
 */
function stubCinemaSource(hasShowcasePages: boolean): CinemaSource {
  const partialSource: Partial<CinemaSource> = {
    scope: hasShowcasePages ? "demo" : "live",
    capabilities: { isServerKept: !hasShowcasePages, hasShowcasePages },
  };
  return partialSource as CinemaSource;
}

function linkTo(path: string): Element | null {
  return document.querySelector(`a[href="${path}"]`);
}

function renderWithSource(
  hasShowcasePages: boolean,
  page: ReactNode,
  initialEntries: string[] = [routes.cinema],
) {
  return render(
    <TestProviders initialEntries={initialEntries}>
      <CinemaSourceProvider source={stubCinemaSource(hasShowcasePages)}>
        {page}
      </CinemaSourceProvider>
    </TestProviders>,
  );
}

describe("Cinema showcase capability", () => {
  it("the showcase shell keeps sustain, the ledger and the split", async () => {
    renderWithSource(true, <CinemaShell>x</CinemaShell>);
    await awaitCatalog("cinema");
    expect(screen.getByRole("link", { name: /sustain/i })).toBeInTheDocument();
    expect(linkTo(routes.governance)).not.toBeNull();
    expect(document.body.textContent).toContain(
      "80% of every rent goes to the filmmaker.",
    );
    expect(linkTo(routes.cinemaSubmitMine)).toBeNull();
  });

  it("the live shell links submissions and credits with no money", async () => {
    renderWithSource(false, <CinemaShell>x</CinemaShell>);
    await awaitCatalog("cinema");
    expect(screen.queryByRole("link", { name: /sustain/i })).toBeNull();
    expect(linkTo(routes.governance)).toBeNull();
    expect(document.body.textContent).not.toContain(
      "80% of every rent goes to the filmmaker.",
    );
    expect(linkTo(routes.cinemaSubmitMine)).not.toBeNull();
    expect(linkTo(routes.cinemaMyCredits)).not.toBeNull();
  });

  it("the showcase film page renders the sample film", async () => {
    renderWithSource(true, <FilmPage />, [routes.film]);
    await awaitCatalog("cinema");
    expect(screen.getByText(/Cláudia Borges/)).toBeInTheDocument();
    expect(
      screen.queryByRole("heading", { level: 1, name: /on the big screen/ }),
    ).toBeNull();
  });

  it("without the showcase the film page shows coming soon", async () => {
    renderWithSource(false, <FilmPage />, [routes.film]);
    await awaitCatalog("cinema");
    expect(
      screen.getByRole("heading", { level: 1, name: /on the big screen/ }),
    ).toBeInTheDocument();
    expect(screen.queryByText(/Cláudia Borges/)).toBeNull();
  });
});
