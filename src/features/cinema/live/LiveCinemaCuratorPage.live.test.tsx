import { render, screen } from "@testing-library/react";
import { http, HttpResponse } from "msw";
import { Route, Routes } from "react-router-dom";
import {
  afterAll,
  afterEach,
  beforeAll,
  describe,
  expect,
  it,
  vi,
} from "vitest";
import { API, API_V1 } from "../../../test/msw/handlers";
import { server } from "../../../test/msw/server";
import type { CinemaCurator } from "../api/cinema.types";
import { findMoneyText } from "../testing/moneyText";

/**
 * The live curator page through MSW: weekly picks show "Week of" labels and
 * link to film pages, there is no notebook, a 404 names the missing page, and
 * no money text renders.
 */

beforeAll(() => server.listen({ onUnhandledRequest: "error" }));
afterEach(() => {
  server.resetHandlers();
  vi.unstubAllEnvs();
});
afterAll(() => server.close());

const PERSONA = {
  id: "persona-1",
  handle: "ana-rocha",
  name: "Ana Rocha",
  kind: "curator",
  avatarUrl: null,
} as const;

const TITLE_CARD = {
  id: "title-1",
  slug: "the-light-between",
  title: "The light between",
  kind: "film",
  format: "documentary",
  year: 2025,
  durationSeconds: 5520,
  coverImageUrl: null,
  countries: [],
  moods: [],
  captionLanguages: [],
  directors: [],
  curators: [],
  publishedAt: "2026-11-01T10:00:00Z",
  myProgress: null,
};

const CURATOR_FIXTURE = {
  persona: {
    ...PERSONA,
    bio: "Programs documentaries.",
    city: null,
    coverUrl: null,
  },
  collections: [
    {
      id: "collection-1",
      slug: "iberian-queer-cinema",
      title: "Iberian queer cinema",
      tagline: null,
      coverImageUrl: null,
      isShortsShelf: false,
      titleCount: 4,
      curators: [{ persona: PERSONA, role: "lead" }],
      publishedAt: "2026-11-01T10:00:00Z",
    },
  ],
  picks: [
    {
      title: TITLE_CARD,
      position: 0,
      note: "A slow film about rooms.",
      curator: PERSONA,
      weekStartsOn: "2026-11-23",
    },
  ],
} as unknown as CinemaCurator;

async function renderCuratorPage(handle: string) {
  vi.resetModules();
  vi.stubEnv("VITE_API_URL", API);
  // Imported after resetModules with the page, so the page's useTranslation
  // reads the same I18nProvider context the wrapper mounts.
  const { LiveCinemaCuratorPage } = await import("./LiveCinemaCuratorPage");
  const { TestProviders } = await import("../../../test/TestProviders");
  const { awaitCatalog } = await import("../../../test/awaitCatalog");
  render(
    <TestProviders initialEntries={[`/cinema/curators/${handle}`]}>
      <Routes>
        <Route
          path="/cinema/curators/:handle"
          element={<LiveCinemaCuratorPage />}
        />
      </Routes>
    </TestProviders>,
  );
  await awaitCatalog("cinema");
}

describe("LiveCinemaCuratorPage (live mode via MSW)", () => {
  it("shows Week of labels, links picks to film pages and has no notebook or money", async () => {
    server.use(
      http.get(`${API_V1}/cinema/curators/:handle`, () =>
        HttpResponse.json(CURATOR_FIXTURE),
      ),
    );
    await renderCuratorPage("ana-rocha");

    expect(await screen.findByText(/Week of/)).toBeInTheDocument();
    const filmLink = screen.getByRole("link", { name: /The light between/ });
    expect(filmLink).toHaveAttribute("href", "/cinema/films/the-light-between");
    expect(screen.getByText("A slow film about rooms.")).toBeInTheDocument();
    expect(screen.queryByText(/notebook/i)).toBeNull();
    expect(findMoneyText(document.body.textContent ?? "")).toBeNull();
  });

  it("names a missing curator page and links back to the cinema", async () => {
    server.use(
      http.get(`${API_V1}/cinema/curators/:handle`, () =>
        HttpResponse.json(
          { statusCode: 404, code: "cinema_curator_not_found", message: "x" },
          { status: 404 },
        ),
      ),
    );
    await renderCuratorPage("gone");

    expect(await screen.findByText("Curator not found")).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: "Back to the cinema" }),
    ).toHaveAttribute("href", "/cinema");
    expect(findMoneyText(document.body.textContent ?? "")).toBeNull();
  });
});
