import {
  fireEvent,
  render,
  screen,
  waitFor,
  within,
} from "@testing-library/react";
import {
  afterAll,
  afterEach,
  beforeAll,
  describe,
  expect,
  it,
  vi,
} from "vitest";
import { http, HttpResponse } from "msw";
import { useLocation } from "react-router-dom";
import { server } from "../../../test/msw/server";
import { API, API_V1 } from "../../../test/msw/handlers";
import type { CinemaTitleCard } from "../api/cinema.types";
import { findMoneyText } from "../testing/moneyText";

/** The live browse page through MSW: URL to request, chips, paging. */

beforeAll(() => server.listen({ onUnhandledRequest: "bypass" }));
afterEach(() => {
  server.resetHandlers();
  vi.unstubAllEnvs();
});
afterAll(() => server.close());

const PAGE_SIZE = 24;

const card = (index: number) =>
  ({
    id: `t${index}`,
    slug: `film-${index}`,
    kind: "film",
    title: `Film ${index}`,
    format: "essay",
    year: 2025,
    countries: ["PT"],
    durationSeconds: 5400,
    coverImageUrl: null,
    directors: [],
    captionLanguages: ["en"],
    moods: ["tender"],
    publishedAt: "2026-01-01T00:00:00.000Z",
    myProgress: null,
  }) as CinemaTitleCard;

const FACETS = {
  formats: [
    { value: "essay", count: 3 },
    { value: "narrative", count: 2 },
  ],
  madeBy: [{ value: "queer", count: 5 }],
  countries: [{ value: "PT", count: 5 }],
  captionLanguages: [{ value: "en", count: 5 }],
  moods: [{ value: "tender", count: 4 }],
};

function serveBrowse(total: number): URL[] {
  const seenUrls: URL[] = [];
  server.use(
    http.get(`${API_V1}/cinema/titles`, ({ request }) => {
      const url = new URL(request.url);
      seenUrls.push(url);
      const page = Number(url.searchParams.get("page"));
      const firstIndex = (page - 1) * PAGE_SIZE;
      const count = Math.max(0, Math.min(PAGE_SIZE, total - firstIndex));
      return HttpResponse.json({
        items: Array.from({ length: count }, (_, offset) =>
          card(firstIndex + offset),
        ),
        total,
        page,
        pageSize: PAGE_SIZE,
      });
    }),
    http.get(`${API_V1}/cinema/facets`, () => HttpResponse.json(FACETS)),
  );
  return seenUrls;
}

function LocationProbe() {
  const location = useLocation();
  return <p data-testid="location">{location.search}</p>;
}

async function renderBrowse(entry: string) {
  vi.resetModules();
  vi.stubEnv("VITE_API_URL", API);
  const { LiveCinemaBrowsePage } = await import("./LiveCinemaBrowsePage");
  const { TestProviders } = await import("../../../test/TestProviders");
  const { awaitCatalog } = await import("../../../test/awaitCatalog");
  render(
    <TestProviders initialEntries={[entry]}>
      <LiveCinemaBrowsePage />
      <LocationProbe />
    </TestProviders>,
  );
  await awaitCatalog("cinema");
}

describe("LiveCinemaBrowsePage (live)", () => {
  it("sends the URL filters and rewrites the URL when a chip is removed", async () => {
    const seenUrls = serveBrowse(2);
    await renderBrowse("/cinema/browse?format=essay&mood=tender");
    await waitFor(() => expect(seenUrls.length).toBeGreaterThan(0));
    const firstUrl = seenUrls[0]!;
    expect(firstUrl.searchParams.getAll("format")).toEqual(["essay"]);
    expect(firstUrl.searchParams.getAll("mood")).toEqual(["tender"]);

    fireEvent.click(
      await screen.findByRole("button", { name: "Remove Essay film" }),
    );
    await waitFor(() =>
      expect(screen.getByTestId("location").textContent).toBe("?mood=tender"),
    );
    await waitFor(() =>
      expect(
        seenUrls.some((url) => url.searchParams.getAll("format").length === 0),
      ).toBe(true),
    );
  });

  it("shows Load more for a second page and requests page=2", async () => {
    const seenUrls = serveBrowse(30);
    await renderBrowse("/cinema/browse");
    fireEvent.click(
      await screen.findByRole("button", { name: "Load more films" }),
    );
    await waitFor(() =>
      expect(seenUrls.some((url) => url.searchParams.get("page") === "2")).toBe(
        true,
      ),
    );
    await screen.findByText("Film 29");
  });

  it("renders a hand-edited URL and sends no value it does not know", async () => {
    const seenUrls = serveBrowse(2);
    await renderBrowse("/cinema/browse?format=series");
    await screen.findByText("Film 0");
    expect(seenUrls[0]!.searchParams.has("format")).toBe(false);
  });

  it("renders no money and no access filter group", async () => {
    serveBrowse(2);
    await renderBrowse("/cinema/browse");
    await screen.findByText("Film 0");
    expect(findMoneyText(document.body.textContent ?? "")).toBeNull();
    // The live shell links its Access page from the nav and the footer; the
    // filter groups live in the page itself, under <main>.
    const page = within(screen.getByRole("main"));
    expect(page.queryByText("Access")).toBeNull();
    expect(page.queryByText("Audio description")).toBeNull();
    expect(page.queryByText("Sign language")).toBeNull();
  });
});
